"use client";

import { useEffect } from "react";
import { preference, type Tier } from "../scene/quality";

/**
 * The 2.5D world behind the page. Every chapter that carries `data-scene` is a diorama: generated layers stacked at
 * different depths (`--z` on each layer). This component owns the only loop and writes a few CSS variables; CSS turns
 * them into transforms, so every move is composited and nothing is laid out while drawing.
 *
 *   on each scene   --p   -1 entering from below, 0 centred, 1 leaving above (where the page is, never how fast)
 *                   --q    0..1 through the scene's own height, for pinned scenes
 *                   --e    0..1 how much of the chapter's text has risen over its window (phones dim the scene)
 *   on <html>       --dx, --dy   pointer or device tilt from -1 to 1, eased
 *
 * The loop sleeps. Scrolling asks for one frame; a pointer move asks for frames until the easing settles; then the
 * page draws nothing (`data-idle` on <html>). With reduced motion or the "Off" setting (`data-depth="static"`) CSS
 * ignores the scroll and pointer variables, and the scenes keep their composed pose.
 */
type Hints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };

export function pickDepthTier(): Tier {
  const wish = preference();
  if (wish === "static" || matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  const nav = navigator as Hints;
  const slow = nav.connection?.saveData || /2g/.test(nav.connection?.effectiveType ?? "") || (nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2;
  if (wish === "lite" || slow) return "lite";
  // A fine pointer is what makes the cursor parallax and the depth shader worth their cost.
  return matchMedia("(pointer: fine)").matches ? "high" : "balanced";
}

export default function World() {
  useEffect(() => {
    const root = document.documentElement;
    const scenes = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
    const chapters = [...document.querySelectorAll<HTMLElement>("main .chapter[data-caption]")];
    const visible = new Set<HTMLElement>();
    const padding = new Map<HTMLElement, number>();
    let tier: Tier = "static", raf = 0, tilting = false, leading = -1, caption = "";
    let pointer = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };

    // Where CSS can tie an animation to the scroll position (view timelines), the layers' scroll parallax runs there,
    // off the main thread, and this loop no longer writes --p: an inherited variable on the scene root made the browser
    // restyle the whole scene on every frame. Elsewhere (Firefox today) the loop writes it as before.
    const scrollInCss = CSS.supports("animation-timeline: view()");
    const last = new Map<string, string>();
    const write = (el: HTMLElement, name: string, value: string, key: string) => {
      if (last.get(key) === value) return;
      last.set(key, value); el.style.setProperty(name, value);
    };
    const pads = () => { for (const el of scenes) padding.set(el, parseFloat(getComputedStyle(el).paddingTop) || 0); };
    const measure = () => {
      const h = innerHeight;
      // Read every box first, then write: interleaving would force a style recalculation per scene.
      const boxes = [...visible].map(el => [el, el.getBoundingClientRect()] as const);
      const tops = chapters.map(c => c.getBoundingClientRect().top);
      boxes.forEach(([el, box]) => {
        const p = (h / 2 - (box.top + box.height / 2)) / (box.height / 2 + h / 2);
        const q = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - h)));
        const e = Math.min(1, Math.max(0, (h * 0.62 - (box.top + (padding.get(el) ?? 0))) / (h * 0.3)));
        const id = String(scenes.indexOf(el));
        if (!scrollInCss) write(el, "--p", p.toFixed(4), id + "p");
        write(el, "--q", q.toFixed(4), id + "q");
        write(el, "--e", e.toFixed(3), id + "e");
      });
      // The chapter under the middle of the screen names the figure in the legend.
      let index = 0;
      for (let i = 0; i < tops.length; i++) if (tops[i] <= h * 0.5) index = i;
      const now = chapters[index]?.dataset.caption ?? "";
      if (index !== leading || now !== caption) {
        leading = index; caption = now;
        dispatchEvent(new CustomEvent("scene:chapter", { detail: { index, total: chapters.length, caption } }));
      }
    };

    const frame = () => {
      raf = 0;
      measure();
      if (tier === "high" || tilting) {
        eased.x += (pointer.x - eased.x) * 0.09;
        eased.y += (pointer.y - eased.y) * 0.09;
        root.style.setProperty("--dx", eased.x.toFixed(4));
        root.style.setProperty("--dy", eased.y.toFixed(4));
        if (Math.abs(pointer.x - eased.x) + Math.abs(pointer.y - eased.y) > 0.0008) { raf = requestAnimationFrame(frame); return; }
      }
      root.dataset.idle = "1";
    };
    const queue = () => { if (!raf) { delete root.dataset.idle; raf = requestAnimationFrame(frame); } };

    const observer = new IntersectionObserver(entries => {
      // data-near also scopes will-change, so layers are promoted only around the screen.
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) { visible.add(el); el.dataset.near = ""; } else { visible.delete(el); delete el.dataset.near; }
      }
      queue();
    }, { rootMargin: "25% 0px 25% 0px" });

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || tier !== "high") return;
      pointer = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 };
      queue();
    };
    const onLeave = () => { pointer = { x: 0, y: 0 }; queue(); };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (!tilting || tier === "static") return;
      pointer = { x: Math.max(-1, Math.min(1, (e.gamma ?? 0) / 25)), y: Math.max(-1, Math.min(1, ((e.beta ?? 45) - 45) / 25)) };
      queue();
    };
    const onTiltSwitch = (e: Event) => { tilting = Boolean((e as CustomEvent<boolean>).detail); if (!tilting) onLeave(); };
    const onResize = () => { pads(); queue(); };
    const onVisibility = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; root.dataset.idle = "1"; } };

    const start = () => {
      tier = pickDepthTier();
      root.dataset.quality = tier;
      root.dataset.depth = tier;
      if (tier !== "high") { pointer = { x: 0, y: 0 }; eased.x = eased.y = 0; root.style.removeProperty("--dx"); root.style.removeProperty("--dy"); }
      dispatchEvent(new CustomEvent("scene:quality", { detail: { tier } }));
      queue();
    };

    // A chapter can change its caption without any scroll (a pillar chosen on a sideways track): re-read it.
    const captions = new MutationObserver(queue);
    chapters.forEach(el => captions.observe(el, { attributes: true, attributeFilter: ["data-caption"] }));

    pads();
    scenes.forEach(el => observer.observe(el));
    start();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", onResize);
    addEventListener("pointermove", onPointer, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    addEventListener("deviceorientation", onTilt);
    addEventListener("scene:tilt", onTiltSwitch);
    addEventListener("scene:preference", start);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      captions.disconnect();
      removeEventListener("scroll", queue);
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onPointer);
      root.removeEventListener("pointerleave", onLeave);
      removeEventListener("deviceorientation", onTilt);
      removeEventListener("scene:tilt", onTiltSwitch);
      removeEventListener("scene:preference", start);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  return null;
}
