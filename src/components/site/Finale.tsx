"use client";

import { useEffect, useRef } from "react";

/**
 * The closing gesture: while the last chapter is on screen, light climbs the three strata of the mark and reaches the
 * beam, then rests. It repeats the idea of the whole page in one figure.
 */
export default function Finale() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const chapter = ref.current?.closest<HTMLElement>("[data-form]");
    if (!chapter || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sequence = ["3", "2", "1", "0"]; // strata from the base up, then the beam, which stays lit
    let step = 0, timer = 0;
    const tick = () => {
      chapter.dataset.active = sequence[step++];
      if (step >= sequence.length) clearInterval(timer);
    };
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) { step = 0; timer = window.setInterval(tick, 620); }
      else delete chapter.dataset.active;
    }, { threshold: 0.35 });
    observer.observe(chapter);
    return () => { clearInterval(timer); observer.disconnect(); delete chapter.dataset.active; };
  }, []);
  return <span ref={ref} hidden />;
}
