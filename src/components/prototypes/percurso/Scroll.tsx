"use client";

import { useEffect, useRef } from "react";
import { ARM, ARM_AT, ARM_STEP, BASE, DEPTH, FRAMES, REST_ID, SEQ, SHARED, TIMELINE } from "./take";

/**
 * Plays the rendered take of the drafting table against the page's own scroll. The scroll position picks the frame
 * through a small timeline with rests: while the camera travels the scene changes, and at each rest the copy for
 * that act is on screen.
 *
 * One box follows the picture exactly, through its crop, its slow push in and the drift of the pointer: the keys
 * drawn on the table are real buttons inside it (see Table.tsx). When the camera stands still on a rest, the root
 * says which frame it is on, and the table comes alive.
 *
 * At the rests where the render also gave its depth (take.ts, DEPTH), the picture turns 2.5D: scrolling through the
 * rest dollies the camera a little and the mouse leans it, each point moving by its own distance from the lens. The
 * plane the keys are drawn on stays put, so the buttons over the picture stay on their keys.
 *
 * The loop sleeps when nothing moves and wakes on scroll, pointer, resize and arriving frames. Frames load coarse to
 * fine; past the first pass they load nearest to where the visitor is, and with Save-Data or a slow link only every
 * other frame is fetched.
 *
 * Text lives in the DOM. Without WebGL or scripts the first frame and all the text remain.
 */
const pad = (n: number) => String(n).padStart(3, "0");
const frameAt = (s: number) => {
  for (let i = 1; i < TIMELINE.length; i++) {
    const [s0, f0] = TIMELINE[i - 1], [s1, f1] = TIMELINE[i];
    if (s <= s1) return f0 + ((f1 - f0) * (s - s0)) / (s1 - s0 || 1);
  }
  return FRAMES;
};

const VERTEX = `attribute vec2 p; varying vec2 v; void main() { v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAGMENT = `precision highp float;
uniform sampler2D uFrame, uDepth;
uniform vec2 uScale, uOffset, uPointer, uLean;
uniform float uZoom, uTime, uDepthOn, uFocus;
varying vec2 v;
float hash(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec2 uv = (v - 0.5) * uZoom + 0.5 + uPointer * 0.006;
  vec2 t = uv * uScale + uOffset;
  if (uDepthOn > 0.001) {
    // Each point moves by its distance from the plane of the keys; a few fixed-point steps find which surface is seen.
    vec2 shift = uLean * uDepthOn, s = t;
    for (int i = 0; i < 6; i++) s = t - shift * (texture2D(uDepth, s).r - uFocus);
    t = s;
  }
  vec3 c = texture2D(uFrame, t).rgb;
  c *= mix(1.0, 0.8, smoothstep(0.5, 1.05, length(v - 0.5) * 1.3));
  c += (hash(v * 917.0 + uTime) - 0.5) * 0.022;
  if (t.y < 0.0 || t.y > 1.0) c = vec3(0.035, 0.027, 0.02);  // below the picture: the foot of the page
  gl_FragColor = vec4(c, 1.0);
}`;

const RESTS = TIMELINE.filter(([, f], i) => i > 0 && TIMELINE[i - 1][1] === f).map(([, f]) => f);

export default function Scroll({ lang = "pt" }: { lang?: "pt" | "en" }) {
  const view = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".px-p"), stage = document.querySelector<HTMLElement>(".p-stage"), canvas = view.current;
    if (!root || !stage || !canvas) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const panels = [...root.querySelectorAll<HTMLElement>("[data-from]")].map(el => ({ el, from: Number(el.dataset.from), to: Number(el.dataset.to), state: "" }));
    const stops = [...root.querySelectorAll<HTMLElement>("[data-go]")];
    const counter = root.querySelector<HTMLElement>(".p-frame"), loading = root.querySelector<HTMLElement>(".p-loading");
    const table = root.querySelector<HTMLElement>(".p-table");
    const marks = (root.dataset.marks || "").split("|").map(Number);
    let disposed = false, raf = 0;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) { root.dataset.gl = "off"; }
    const uniform = (name: string) => gl!.getUniformLocation(program!, name);
    let program: WebGLProgram | null = null;
    if (gl) {
      const compile = (type: number, source: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, source); gl.compileShader(s); return s; };
      program = gl.createProgram()!;
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const at = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(at);
      gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
      // Unit 1 holds the depth of the current rest, unit 0 the frame. Unit 0 stays active for the frame uploads.
      for (const [unit, texel] of [[1, [128, 128, 128, 255]], [0, [214, 200, 180, 255]]] as const) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(texel));
      }
      gl.uniform1i(gl.getUniformLocation(program, "uFrame"), 0);
      gl.uniform1i(gl.getUniformLocation(program, "uDepth"), 1);
    }

    // Which set of frames: the portrait take when it exists and the screen is tall.
    const tall = innerWidth / innerHeight < 0.85 && root.dataset.portrait === "1";
    const dir = tall ? "p" : "l", imageAspect = tall ? 9 / 16 : 16 / 9;
    root.dataset.take = dir;
    // Notes pinned to the picture carry one point for each take.
    const pins = [...root.querySelectorAll<HTMLElement>("[data-at]")].map(el => {
      const [lx, ly, px, py] = (el.dataset.at || "").split(",").map(Number);
      const missing = tall && Number.isNaN(px);
      if (missing) el.hidden = true;
      return { el, x: tall ? px : lx, y: tall ? py : ly, missing };
    }).filter(pin => !pin.missing);

    // Frames arrive coarse to fine, so the whole take can be scrubbed early and sharpens as the rest lands.
    // The first pass (every 8th frame and every rest) is fetched at once. The rest waits for the first scroll, or for
    // a quiet moment, and then goes nearest to where the visitor is. Save-Data or a slow link never goes finer than
    // every other frame.
    const link = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const frugal = !!link?.saveData || /(^|-)(2g|3g)$/.test(link?.effectiveType || "") || matchMedia("(prefers-reduced-data: reduce)").matches;
    const finest = frugal ? 2 : 1;
    root.dataset.frugal = frugal ? "1" : "";
    const blobs: (Blob | null)[] = Array(FRAMES).fill(null), cache = new Map<number, ImageBitmap>();
    const restIndex = TIMELINE.filter(([, f], i) => i > 0 && TIMELINE[i - 1][1] === f).map(([, f]) => f - 1);
    const first = new Set<number>(restIndex);
    for (let i = 0; i < FRAMES; i += 8) first.add(i);
    const wanted = Array.from({ length: FRAMES }, (_, i) => first.has(i) || i % finest === 0);
    const total = wanted.filter(Boolean).length;
    const queue = [...first].sort((a, b) => a - b);
    let ready = 0, fine = false, here = 0;
    const next = () => {
      if (queue.length) return queue.shift()!;
      if (!fine) return -1;
      // Nearest missing frame to the current position, coarse steps first within reach.
      let best = -1, score = Infinity;
      for (let i = 0; i < FRAMES; i++) {
        if (!wanted[i] || blobs[i] || pending.has(i)) continue;
        const sc = Math.abs(i - here) + (i % 4 ? 6 : 0) + (i % 2 ? 6 : 0);
        if (sc < score) { score = sc; best = i; }
      }
      return best;
    };
    const pending = new Set<number>();
    let workers = 0;
    const work = async () => {
      workers++;
      for (let i = next(); i >= 0 && !disposed; i = next()) {
        pending.add(i);
        try { const r = await fetch(`${BASE}${lang === "en" && i >= SHARED ? "/en" : ""}/${dir}/${SEQ[i]}.webp`); if (r.ok) blobs[i] = await r.blob(); } catch { /* A frame that fails is skipped. */ }
        pending.delete(i);
        if (!blobs[i]) wanted[i] = false;
        ready++;
        if (loading) loading.textContent = pad(Math.round((ready / total) * 100));
        if (ready >= total) root.dataset.loaded = "1";
        wake();
      }
      workers--;
    };
    const load = () => { for (let k = workers; k < 4; k++) void work(); };
    const refine = () => { if (fine || disposed) return; fine = true; root.dataset.fine = "1"; load(); };
    const quiet = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const later = setTimeout(() => (quiet ? quiet(refine, { timeout: 4000 }) : refine()), 6000);

    // The depth of each rest, for the 2.5D lean. Fetched when the camera gets near that rest.
    const depths = new Map<number, ImageBitmap | null>();
    let depthShown = -1;
    const depthFor = (id: number) => {
      const meta = DEPTH[dir as "l" | "p"]?.[id];
      if (!gl || !meta || reduced || depths.has(id)) return;
      depths.set(id, null);
      fetch(`${BASE}/${dir}/d${id}.webp`).then(r => (r.ok ? r.blob() : Promise.reject()))
        .then(b => createImageBitmap(b, { imageOrientation: "flipY" }))
        .then(bitmap => { if (disposed) bitmap.close(); else { depths.set(id, bitmap); wake(); } })
        .catch(() => { /* No depth: the rest stays flat. */ });
    };
    const bindDepth = (id: number) => {
      const bitmap = depths.get(id);
      if (!gl || !bitmap || depthShown === id) return !!bitmap;
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
      gl.activeTexture(gl.TEXTURE0);
      gl.uniform1f(uniform("uFocus"), DEPTH[dir as "l" | "p"]![id].focus);
      depthShown = id;
      return true;
    };
    const nearest = (index: number) => {
      for (let d = 0; d < FRAMES; d++) {
        if (blobs[index + d]) return index + d;
        if (blobs[index - d]) return index - d;
      }
      return -1;
    };

    // The tone of the upper part of the picture decides whether the type over it is set light or dark.
    const probe = document.createElement("canvas"); probe.width = 16; probe.height = 16;
    const pctx = probe.getContext("2d", { willReadFrequently: true });
    let sx = 1, sy = 1, ox = 0, oy = 0;
    const tone = (bitmap: ImageBitmap) => {
      if (!pctx) return;
      pctx.drawImage(bitmap, 0, 0, 16, 16);
      // The bitmap is stored bottom-up, so the last rows are the top of the picture.
      const data = pctx.getImageData(0, 0, 16, 16).data;
      const zone = (name: "top" | "mid", y0: number, y1: number, width: number) => {
        const x0 = Math.floor(ox * 16), x1 = Math.max(x0 + 1, Math.ceil((ox + sx * width) * 16));
        let sum = 0, n = 0;
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y * 16 + x) * 4; sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]; n++; }
        const lum = sum / n / 255, now = root.dataset[name];
        if (lum > 0.5 && now !== "light") root.dataset[name] = "light";
        if (lum < 0.4 && now !== "dark") root.dataset[name] = "dark";
      };
      zone("top", 14, 16, 1);   // behind the header
      zone("mid", 9, 14, 0.62); // behind the verb
    };

    let shown = -1, decoding = false;
    const show = async (id: number) => {
      const blob = blobs[id];
      if (!gl || decoding || id < 0 || id === shown || !blob) return;
      decoding = true;
      try {
        let bitmap = cache.get(id);
        if (!bitmap) {
          bitmap = await createImageBitmap(blob, { imageOrientation: "flipY" });
          cache.set(id, bitmap);
          if (cache.size > 12) { const old = cache.keys().next().value!; cache.get(old)?.close(); cache.delete(old); }
        }
        if (!disposed) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap); shown = id; root.dataset.gl = "on"; tone(bitmap); }
      } catch { /* Keep the last frame that worked. */ }
      decoding = false;
      wake();
    };

    let W = 1, H = 1, zoom = 1;
    const fit = () => {
      W = stage.clientWidth; H = stage.clientHeight;
      const ca = W / H;
      // A wide take on a screen that is a little less wide keeps its whole width, so no key of the table is cut:
      // the picture hangs from the top and the foot of the page takes the rest. Otherwise the picture covers the screen.
      const whole = ca < imageAspect && (tall || ca > 1.15);
      sx = whole || ca > imageAspect ? 1 : ca / imageAspect; sy = whole || ca > imageAspect ? imageAspect / ca : 1;
      ox = (1 - sx) / 2; oy = whole ? 1 - sy : (1 - sy) / 2;
      root.dataset.foot = whole ? "1" : ""; root.style.setProperty("--foot", (whole ? H - H / sy : 0).toFixed(0) + "px");
      if (table) {
        // The table's box is the whole picture, cropped by the stage like the picture is.
        const w = W / sx, h = H / sy, left = (-ox / sx) * W, top = (1 - (1 - oy) / sy) * H;
        Object.assign(table.style, { left: left + "px", top: top + "px", width: w + "px", height: h + "px", transformOrigin: `${W / 2 - left}px ${H / 2 - top}px` });
      }
      if (!gl) return;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniform("uScale"), sx, sy);
      gl.uniform2f(uniform("uOffset"), ox, oy);
    };
    /** Puts each note on the point of the picture it names. */
    const place = () => {
      for (const pin of pins) {
        const x = (((pin.x - ox) / sx - 0.5) / zoom + 0.5) * W, y = (((pin.y - oy) / sy - 0.5) / zoom + 0.5) * H;
        pin.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    };

    const target = () => { const span = root.offsetHeight - innerHeight; return span > 0 ? Math.min(1, Math.max(0, (scrollY - root.offsetTop) / span)) : 0; };
    const top = (to: number) => root.offsetTop + to * (root.offsetHeight - innerHeight);
    const go = (to: number) => scrollTo({ top: top(to), behavior: reduced ? "auto" : "smooth" });
    // A glide plays a stretch of the film at its own pace, whatever the distance: the page is scrolled for the visitor.
    let gliding = 0;
    const glide = (to: number, ms: number) => {
      cancelAnimationFrame(gliding);
      const from = scrollY, goal = top(to), t0 = performance.now();
      if (reduced) return scrollTo({ top: goal, behavior: "auto" });
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / ms), e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        scrollTo({ top: from + (goal - from) * e, behavior: "instant" as ScrollBehavior });
        if (t < 1 && !disposed) gliding = requestAnimationFrame(step);
      };
      gliding = requestAnimationFrame(step);
    };
    const halt = () => cancelAnimationFrame(gliding);
    const click = (event: Event) => { const b = (event.target as Element).closest<HTMLElement>("[data-go]"); if (b) { event.preventDefault(); if (b.dataset.glide) glide(Number(b.dataset.go), 1700); else go(Number(b.dataset.go)); } };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const move = (event: PointerEvent) => { if (event.pointerType === "mouse") { pointer.tx = (event.clientX / W) * 2 - 1; pointer.ty = 1 - (event.clientY / H) * 2; wake(); } };

    let where = target(), time = 0, last = performance.now(), act = -1, zoomed = 1, resting = 0, arming = 0, lean = 0, leanX = 0, leanY = 0;
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now; time += dt;
      const goal = target();
      where = reduced || Math.abs(goal - where) < 0.0004 ? goal : where + (goal - where) * Math.min(1, dt * 6.5);
      const s = where, frame = frameAt(s);

      const index = Math.min(FRAMES - 1, Math.max(0, Math.round(frame) - 1));
      here = index;
      if (!fine && s > 0.004) refine();
      const wantFrame = nearest(index);
      show(wantFrame);
      const near = Math.round(frame), still = RESTS.includes(near) && Math.abs(frame - near) < 0.02 && Math.abs(goal - where) < 0.003 ? near : 0;
      if (still !== resting) { resting = still; root.dataset.rest = still ? String(REST_ID[still] ?? still) : ""; }
      // Between the bare table and the armed one, the film is switching one layer on: say which.
      const layer = frame > ARM_AT + 0.5 && frame < ARM_AT + ARM + 0.5 && !still ? Math.min(ARM / ARM_STEP, Math.ceil((frame - ARM_AT) / ARM_STEP)) : 0;
      if (layer !== arming) { arming = layer; root.dataset.arm = layer ? String(layer) : ""; }

      // At a rest the picture keeps breathing: a slow push in for as long as the camera stands still.
      let rest = 0, restFrame = 0;
      for (let i = 1; i < TIMELINE.length; i++) if (TIMELINE[i][1] === TIMELINE[i - 1][1] && s >= TIMELINE[i - 1][0] && s <= TIMELINE[i][0]) { rest = (s - TIMELINE[i - 1][0]) / (TIMELINE[i][0] - TIMELINE[i - 1][0]); restFrame = TIMELINE[i][1]; }
      // Fetch the depth of the rest ahead while the camera travels to it.
      for (const f of RESTS) if (Math.abs(frame - f) < 24) depthFor(REST_ID[f] ?? f);
      const zoomGoal = reduced ? 1 : 1 - rest * 0.012;
      zoomed += (zoomGoal - zoomed) * Math.min(1, dt * 5);
      if (Math.abs(zoomed - zoom) > 0.0002) { zoom = zoomed; place(); }
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4); pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);
      const px = reduced ? 0 : pointer.x, py = reduced ? 0 : pointer.y;
      if (table) table.style.transform = `scale(${(1 / zoom).toFixed(5)}) translate(${(-px * 0.006 * W).toFixed(2)}px, ${(py * 0.006 * H).toFixed(2)}px)`;

      // 2.5D: only on the exact rest frame its depth was rendered for, faded in away from the edges of the rest.
      const depthId = restFrame ? REST_ID[restFrame] ?? restFrame : 0;
      const onFrame = !!restFrame && shown === restFrame - 1 && rest > 0.04 && rest < 0.96 && bindDepth(depthId);
      const leanGoal = onFrame ? 1 : 0;
      lean = shown === restFrame - 1 ? lean + (leanGoal - lean) * Math.min(1, dt * 4) : 0;
      if (Math.abs(lean - leanGoal) < 0.002) lean = leanGoal;
      // Scrolling through the rest dollies the camera out and back; the mouse leans it.
      leanX = Math.sin(Math.PI * rest) * 0.022 + px * 0.012; leanY = py * 0.008;

      if (gl) {
        gl.uniform2f(uniform("uPointer"), px, py);
        gl.uniform1f(uniform("uZoom"), zoom);
        gl.uniform1f(uniform("uTime"), reduced ? 0 : time);
        gl.uniform1f(uniform("uDepthOn"), lean);
        gl.uniform2f(uniform("uLean"), leanX * (tall ? 1.6 : 1), -leanY);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      root.dataset.depth = lean > 0.5 ? "1" : "";

      for (const panel of panels) {
        const state = s < panel.from ? "" : s > panel.to ? "past" : "on";
        if (state !== panel.state) { panel.state = state; panel.el.dataset.on = state === "on" ? "1" : ""; panel.el.dataset.past = state === "past" ? "1" : ""; }
        if (state === "on") panel.el.style.setProperty("--k", ((s - panel.from) / (panel.to - panel.from)).toFixed(3));
      }
      let mark = 0;
      marks.forEach((m, i) => { if (s >= m) mark = i; });
      if (mark !== act) {
        act = mark; root.dataset.act = String(mark); root.style.setProperty("--act", String(mark));
        stops.forEach(b => { if (b.dataset.acts) b.setAttribute("aria-current", b.dataset.acts.split(",").includes(String(mark)) ? "true" : "false"); });
      }
      root.style.setProperty("--s", s.toFixed(4));
      if (counter) { const text = pad(Math.round(frame)); if (counter.textContent !== text) counter.textContent = text; }
      if (s > 0.004 && !root.dataset.moved) root.dataset.moved = "1";

      // Keep going only while something still moves; otherwise sleep until an event wakes the loop.
      const busy = Math.abs(goal - where) > 0 || Math.abs(pointer.tx - pointer.x) > 0.0005 || Math.abs(pointer.ty - pointer.y) > 0.0005
        || Math.abs(zoomGoal - zoomed) > 0.0002 || lean !== leanGoal || decoding || (wantFrame >= 0 && wantFrame !== shown);
      if (busy) wake();
      else root.dataset.idle = "1";
    };
    function wake() {
      if (raf || disposed || document.hidden) return;
      if (root!.dataset.idle) { delete root!.dataset.idle; last = performance.now(); }
      raf = requestAnimationFrame(tick);
    }

    const resize = () => { fit(); place(); wake(); };
    const visible = () => { if (!document.hidden) wake(); };
    addEventListener("scroll", wake, { passive: true });
    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("visibilitychange", visible);
    addEventListener("resize", resize);
    addEventListener("wheel", halt, { passive: true });
    addEventListener("touchstart", halt, { passive: true });
    root.addEventListener("click", click);
    resize();
    load();
    root.dataset.ready = "1";
    wake();
    return () => {
      disposed = true;
      clearTimeout(later);
      cancelAnimationFrame(raf);
      removeEventListener("scroll", wake);
      document.removeEventListener("visibilitychange", visible);
      for (const bitmap of depths.values()) bitmap?.close();
      removeEventListener("pointermove", move);
      removeEventListener("resize", resize);
      removeEventListener("wheel", halt);
      removeEventListener("touchstart", halt);
      cancelAnimationFrame(gliding);
      root.removeEventListener("click", click);
      for (const bitmap of cache.values()) bitmap.close();
    };
  }, [lang]);

  return <canvas className="p-view" ref={view} aria-hidden="true" />;
}
