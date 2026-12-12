"use client";

import { useEffect, useRef } from "react";

/**
 * A generated plate and its depth map. The <picture> is the content: it is what loads first and what touch, reduced
 * motion, the "Light"/"Off" settings and browsers without WebGL see. On a fine pointer a canvas draws over it and
 * displaces each pixel by its depth, so the floor and the far slabs answer the cursor at different rates.
 *
 * The canvas is created only when the plate comes near the viewport, reuses the picture's own decoded image, and stops
 * drawing as soon as the lean settles (`data-idle`). It is released when the plate leaves for good (unmount).
 */
const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `precision mediump float;
varying vec2 v;
uniform sampler2D uPlate, uDepth;
uniform vec2 uScale, uOffset, uLean;
uniform float uFocus;
void main(){
  vec2 t = v * uScale + uOffset, s = t;
  for (int i = 0; i < 6; i++) s = t - uLean * (texture2D(uDepth, s).r - uFocus);
  gl_FragColor = texture2D(uPlate, clamp(s, 0., 1.));
}`;
const OVERSCAN = 0.975;

export type PlateSource = { base: string; width: number; height: number; widths: number[] };

export default function DepthPlate({ plate, depth, focus, lean = [0.014, 0.008], position = [0.5, 0.5], className, priority = false, flip = false }: {
  plate: PlateSource; depth: string; focus: number; lean?: [number, number]; position?: [number, number]; className?: string; priority?: boolean; flip?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, pic = img.current, canvas = cvs.current;
    if (!el || !pic || !canvas) return;
    const allowed = () => document.documentElement.dataset.depth === "high";
    let gl: WebGLRenderingContext | null = null, disposed = false, raf = 0, started = false, inView = false;
    const goal = { x: 0, y: 0 }, now = { x: 0, y: 0 };
    let uLean: WebGLUniformLocation | null = null;
    const aspect = plate.width / plate.height;

    const fit = () => {
      if (!gl) return;
      const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      const a = w / h, sx = (a > aspect ? 1 : a / aspect) * OVERSCAN, sy = (a > aspect ? aspect / a : 1) * OVERSCAN;
      const prog = gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram;
      gl.uniform2f(gl.getUniformLocation(prog, "uScale"), sx, sy);
      gl.uniform2f(gl.getUniformLocation(prog, "uOffset"), (1 - sx) * position[0], (1 - sy) * position[1]);
    };
    const tick = () => {
      raf = 0;
      if (!gl) return;
      now.x += (goal.x - now.x) * 0.08; now.y += (goal.y - now.y) * 0.08;
      gl.uniform2f(uLean, now.x, now.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > 1e-4) wake(); else el.dataset.idle = "1";
    };
    // An off-screen plate keeps its last pose: the pointer only wakes the one the reader can see.
    const wake = () => { if (raf || disposed || document.hidden || !gl || !inView) return; delete el.dataset.idle; raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      goal.x = (e.clientX / innerWidth - 0.5) * 2 * lean[0] * (flip ? -1 : 1);
      goal.y = (e.clientY / innerHeight - 0.5) * 2 * lean[1];
      wake();
    };
    const leave = () => { goal.x = goal.y = 0; wake(); };
    const resize = () => { fit(); wake(); };

    const start = async () => {
      if (started || !allowed()) return;
      started = true;
      const ctx = canvas.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false });
      if (!ctx) { el.dataset.gl = "off"; return; }
      gl = ctx;
      const sh = (type: number, src: string) => { const s = ctx.createShader(type)!; ctx.shaderSource(s, src); ctx.compileShader(s); return s; };
      const prog = ctx.createProgram()!;
      ctx.attachShader(prog, sh(ctx.VERTEX_SHADER, VERT)); ctx.attachShader(prog, sh(ctx.FRAGMENT_SHADER, FRAG)); ctx.linkProgram(prog);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) { el.dataset.gl = "off"; gl = null; return; }
      ctx.useProgram(prog);
      ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer());
      ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
      const loc = ctx.getAttribLocation(prog, "p"); ctx.enableVertexAttribArray(loc); ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
      const texture = (unit: number) => {
        ctx.activeTexture(ctx.TEXTURE0 + unit); ctx.bindTexture(ctx.TEXTURE_2D, ctx.createTexture());
        for (const [k, v] of [[ctx.TEXTURE_MIN_FILTER, ctx.LINEAR], [ctx.TEXTURE_MAG_FILTER, ctx.LINEAR], [ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE], [ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE]]) ctx.texParameteri(ctx.TEXTURE_2D, k, v);
      };
      texture(1); texture(0);
      ctx.uniform1i(ctx.getUniformLocation(prog, "uPlate"), 0); ctx.uniform1i(ctx.getUniformLocation(prog, "uDepth"), 1);
      ctx.uniform1f(ctx.getUniformLocation(prog, "uFocus"), focus);
      uLean = ctx.getUniformLocation(prog, "uLean");
      try {
        await pic.decode();
        const map = await createImageBitmap(await (await fetch(depth)).blob());
        if (disposed) { map.close(); return; }
        ctx.activeTexture(ctx.TEXTURE1); ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.LUMINANCE, ctx.LUMINANCE, ctx.UNSIGNED_BYTE, map); map.close();
        ctx.activeTexture(ctx.TEXTURE0); ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGB, ctx.RGB, ctx.UNSIGNED_BYTE, pic);
        fit(); tick();
        el.dataset.gl = "on";
        addEventListener("pointermove", move, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
        addEventListener("resize", resize);
        document.addEventListener("visibilitychange", wake);
      } catch { el.dataset.gl = "off"; }
    };

    const seen = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) { start(); wake(); } }, { rootMargin: "50% 0px" });
    seen.observe(el);
    // The visitor can switch motion off or back on; the canvas follows on the next visit to the plate.
    const onQuality = () => { if (!allowed()) { el.dataset.gl = "off"; leave(); } else if (started && gl) el.dataset.gl = "on"; else { seen.disconnect(); seen.observe(el); } };
    addEventListener("scene:quality", onQuality);

    return () => {
      disposed = true; cancelAnimationFrame(raf); seen.disconnect();
      removeEventListener("scene:quality", onQuality);
      removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave);
      removeEventListener("resize", resize); document.removeEventListener("visibilitychange", wake);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [plate, depth, focus, lean, position, flip]);

  const { base, width, height, widths } = plate;
  const set = (ext: string) => widths.map(w => `${base}-${w}.${ext} ${w}w`).join(", ");
  return (
    <div ref={root} className={"depth-plate" + (className ? " " + className : "")} data-flip={flip || undefined} style={{ "--ox": position[0] * 100 + "%", "--oy": position[1] * 100 + "%" } as React.CSSProperties}>
      <picture>
        <source type="image/avif" srcSet={set("avif")} sizes="100vw" />
        <source type="image/webp" srcSet={set("webp")} sizes="100vw" />
        <img ref={img} src={`${base}-${widths[widths.length - 1]}.webp`} alt="" width={width} height={height}
          loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" />
      </picture>
      <canvas ref={cvs} />
    </div>
  );
}
