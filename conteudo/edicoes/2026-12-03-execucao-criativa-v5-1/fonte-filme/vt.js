// Deterministic capture shim: virtual clock + HiDPI canvas backing + visible cursor.
// Injected before any page script. The page's own drawing/animation code is untouched;
// only the clock it reads and the canvas backing resolution change.
(() => {
  if (window.__vt) return;
  let now = 0;
  const epoch = 1764720000000;
  const raf = new Map(); let rafSeq = 0;
  const timers = new Map(); let timerSeq = 0;
  const seen = new WeakMap();
  const _perfNow = performance.now.bind(performance);
  performance.now = () => now;
  Date.now = () => epoch + now;
  window.requestAnimationFrame = (cb) => { const id = ++rafSeq; raf.set(id, cb); return id; };
  window.cancelAnimationFrame = (id) => { raf.delete(id); };
  window.setTimeout = (cb, ms = 0, ...a) => { const id = ++timerSeq; timers.set(id, { at: now + (+ms || 0), cb, a, every: 0 }); return id; };
  window.setInterval = (cb, ms = 0, ...a) => { const id = ++timerSeq; const every = Math.max(1, +ms || 0); timers.set(id, { at: now + every, cb, a, every }); return id; };
  window.clearTimeout = window.clearInterval = (id) => { timers.delete(id); };

  function syncAnimations() {
    for (const anim of document.getAnimations()) {
      let start = seen.get(anim);
      if (start === undefined) { start = now; seen.set(anim, start); try { anim.pause(); } catch (e) {} }
      try { anim.currentTime = now - start; } catch (e) {}
    }
  }
  function fireTimers() {
    let guard = 0;
    while (guard++ < 500) {
      let next = null;
      for (const [id, t] of timers) if (t.at <= now && (!next || t.at < next[1].at)) next = [id, t];
      if (!next) break;
      const [id, t] = next;
      if (t.every) t.at += t.every; else timers.delete(id);
      try { typeof t.cb === 'function' ? t.cb(...t.a) : eval(t.cb); } catch (e) { console.error(e); }
    }
  }
  window.__vt = {
    get now() { return now; },
    // advance by ms, ticking rAF at hz (60 = a 60 Hz display)
    advance(ms, hz = 60) {
      const step = 1000 / hz; const end = now + ms;
      while (now + 1e-6 < end) {
        now = Math.min(end, now + step);
        fireTimers();
        const cbs = [...raf.values()]; raf.clear();
        for (const cb of cbs) { try { cb(now); } catch (e) { console.error(e); } }
      }
      syncAnimations();
      return now;
    },
    sync: syncAnimations,
  };

  // HiDPI canvas: keep the script-visible size, raise the backing store to CSS size × DPR.
  const getCtx = HTMLCanvasElement.prototype.getContext;
  const wD = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width');
  const hD = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'height');
  HTMLCanvasElement.prototype.getContext = function (type, ...a) {
    const ctx = getCtx.call(this, type, ...a);
    if (type === '2d' && ctx && !this.__hi) {
      this.__hi = true;
      const lw = wD.get.call(this), lh = hD.get.call(this);
      const r = this.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const bw = Math.round((r.width || lw) * dpr), bh = Math.round((r.height || lh) * dpr);
      if (bw > lw || bh > lh) {
        wD.set.call(this, bw); hD.set.call(this, bh);
        Object.defineProperty(this, 'width', { get: () => lw, set: () => {}, configurable: true });
        Object.defineProperty(this, 'height', { get: () => lh, set: () => {}, configurable: true });
        ctx.setTransform(bw / lw, 0, 0, bh / lh, 0, 0);
      }
    }
    return ctx;
  };

  // Visible cursor + press ring, driven by the real pointer events Playwright dispatches.
  function mountCursor() {
    if (!document.body || document.getElementById('__cur')) return;
    const c = document.createElement('div');
    c.id = '__cur';
    c.innerHTML = '<svg width="30" height="34" viewBox="0 0 30 34"><path d="M3 2 L3 26 L9.5 20.2 L14 31 L18.6 29 L14.2 18.6 L23 18.2 Z" fill="#fff" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/></svg><i></i>';
    c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(-200px,-200px);will-change:transform;filter:drop-shadow(0 3px 6px rgba(0,0,0,.35))';
    const ring = c.querySelector('i');
    ring.style.cssText = 'position:absolute;left:-17px;top:-17px;width:34px;height:34px;border-radius:50%;border:2.5px solid #ff5a1f;opacity:0;transform:scale(.4)';
    document.body.appendChild(c);
    const coarse = matchMedia('(pointer: coarse)').matches;
    if (coarse) { c.querySelector('svg').style.display = 'none'; ring.style.background = 'rgba(255,90,31,.28)'; }
    addEventListener('mousemove', (e) => { c.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 2}px)`; }, true);
    addEventListener('mousedown', () => { window.__press = now; }, true);
    addEventListener('touchstart', (e) => { const p = e.touches[0]; c.style.transform = `translate(${p.clientX}px,${p.clientY}px)`; window.__press = now; }, true);
    window.__cursorRing = () => {
      const p = window.__press == null ? 1e9 : now - window.__press;
      const k = Math.min(1, p / 420);
      ring.style.opacity = p < 420 ? String(0.95 * (1 - k)) : '0';
      ring.style.transform = `scale(${0.4 + 1.1 * (1 - Math.pow(1 - k, 3))})`;
    };
  }
  document.addEventListener('DOMContentLoaded', mountCursor);
})();
