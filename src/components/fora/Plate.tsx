"use client";

import { useEffect, useRef } from "react";

/**
 * The 404 plate: one generated still (Nano Banana, see docs/provenance/fora-da-planta.md) and its depth map,
 * leaned by the pointer through the same depth-displacement idea as the home take.
 * The <picture> is the page: it loads first, it is what reduced motion, touch and no-WebGL see.
 * The canvas only draws over it on a fine pointer, reuses the picture's own decoded file, and sleeps when the pointer rests.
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
const ASPECT = 1344 / 756;
const POS = { x: 0.72, y: 0.5 }; // matches the CSS object-position; tall screens use TALL_X so the band keeps the bob and the block
const TALL_X = 0.9;
const FOCUS = 0.545; // median depth of the calm paper behind the headline: it holds still, the bob and the floor lean
const LEAN = { x: 0.014, y: 0.008 }; // above ~0.02 the dilated depth halo shows as a second edge on the bob
const OVERSCAN = 0.975;

export default function Plate() {
  const root = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, pic = img.current, canvas = cvs.current;
    if (!el || !pic || !canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(pointer: fine)").matches) { el.dataset.gl = "off"; return; }
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false });
    if (!gl) { el.dataset.gl = "off"; return; }

    let disposed = false, raf = 0, w = 0, h = 0;
    const goal = { x: 0, y: 0 }, lean = { x: 0, y: 0 };
    const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { el.dataset.gl = "off"; return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const tex = (unit: number) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, val] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
      return t; };
    tex(1); tex(0);
    gl.uniform1i(u("uPlate"), 0); gl.uniform1i(u("uDepth"), 1); gl.uniform1f(u("uFocus"), FOCUS);

    const fit = () => {
      const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      w = Math.round(r.width * dpr); h = Math.round(r.height * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      const a = w / h, sx = a > ASPECT ? 1 : a / ASPECT, sy = a > ASPECT ? ASPECT / a : 1;
      const scx = sx * OVERSCAN, scy = sy * OVERSCAN;
      gl.uniform2f(u("uScale"), scx, scy); gl.uniform2f(u("uOffset"), (1 - scx) * (w / h <= 0.8 ? TALL_X : POS.x), (1 - scy) * POS.y);
    };
    const tick = () => {
      raf = 0;
      lean.x += (goal.x - lean.x) * 0.08; lean.y += (goal.y - lean.y) * 0.08;
      gl.uniform2f(u("uLean"), lean.x, lean.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (Math.abs(goal.x - lean.x) + Math.abs(goal.y - lean.y) > 1e-4) wake(); else el.dataset.idle = "1";
    };
    function wake() { if (raf || disposed || document.hidden) return; delete el!.dataset.idle; raf = requestAnimationFrame(tick); }
    const move = (e: PointerEvent) => { goal.x = (e.clientX / innerWidth - 0.5) * 2 * LEAN.x; goal.y = (e.clientY / innerHeight - 0.5) * 2 * LEAN.y; wake(); };
    const leave = () => { goal.x = goal.y = 0; wake(); };
    const resize = () => { fit(); wake(); };

    (async () => {
      try {
        await pic.decode();
        const depth = await createImageBitmap(await (await fetch("/fora-da-planta/depth.webp")).blob());
        if (disposed) { depth.close(); return; }
        gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, depth); depth.close();
        gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pic);
        fit(); tick();
        el.dataset.gl = "on";
        addEventListener("pointermove", move, { passive: true });
        document.documentElement.addEventListener("pointerleave", leave);
        addEventListener("resize", resize);
        document.addEventListener("visibilitychange", wake);
      } catch { el.dataset.gl = "off"; }
    })();

    return () => {
      disposed = true; cancelAnimationFrame(raf);
      removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave);
      removeEventListener("resize", resize); document.removeEventListener("visibilitychange", wake);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div ref={root} className="fp-plate" aria-hidden="true">
      <picture>
        <source type="image/avif" srcSet="/fora-da-planta/plate-960.avif 960w, /fora-da-planta/plate-1344.avif 1344w" sizes="100vw" />
        <source type="image/webp" srcSet="/fora-da-planta/plate-960.webp 960w, /fora-da-planta/plate-1344.webp 1344w" sizes="100vw" />
        <img ref={img} src="/fora-da-planta/plate-1344.webp" alt="" width={1344} height={756} fetchPriority="high" decoding="async" />
      </picture>
      <canvas ref={cvs} />
    </div>
  );
}
