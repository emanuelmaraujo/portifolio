"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { paintFace } from "../scene/plaque-faces";
import Pic from "./Pic";
import { assets } from "./assets";

/**
 * The two Torvya plaques on a generated counter. Each plaque is a CSS 3D block whose printed face is drawn in code
 * from the product layout (the same drawing the WebGL version used), so it stays sharp at any pixel ratio.
 * The chosen plaque steps forward; a drag turns it (vertical drags stay with the page) and the turn buttons in the
 * chapter do the same from the keyboard. A tap sends rings out of the chip while the flow beside it runs.
 */
export default function TorvyaScene({ plaque, turn, phase, drag }: { plaque: string; turn: number; phase: number; drag: string }) {
  const review = useRef<HTMLCanvasElement>(null);
  const connect = useRef<HTMLCanvasElement>(null);
  const [yaw, setYaw] = useState(0);
  const [held, setHeld] = useState(false);
  const grab = useRef<{ id: number; x: number; start: number } | null>(null);

  useEffect(() => {
    if (review.current) paintFace(review.current, "review", 640);
    if (connect.current) paintFace(connect.current, "connect", 640);
  }, []);

  const angle = Math.max(-70, Math.min(70, turn * 57 + yaw));
  const face = (kind: "review" | "connect") => (
    <div className={"plaque plaque--" + kind + (plaque === kind ? " is-on" : "")}>
      <div className="plaque-body">
        <canvas className="plaque-face" ref={kind === "review" ? review : connect} />
        <span className="plaque-back" />
        <span className="plaque-edge" />
        <span className="plaque-glass" />
      </div>
      <span className="plaque-shadow" />
    </div>
  );

  return (
    <div className="scene scene--torvya" aria-hidden="true">
      <div className="frame" data-phase={phase}>
        <Pic asset={assets["torvya-counter"]} z={0.12} className="ply--plate torvya-counter" sizes="100vw" />
        <div className="plaques ply" style={{ "--z": 0.7, "--yaw": angle + "deg" } as CSSProperties} data-held={held || undefined}
          onPointerDown={e => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            grab.current = { id: e.pointerId, x: e.clientX, start: yaw };
            // A mouse is captured at once, so a release outside the plaques still ends the drag. Touch waits for a
            // sideways move, so a vertical swipe stays with the page.
            if (e.pointerType === "mouse") e.currentTarget.setPointerCapture(e.pointerId);
            setHeld(true);
            document.documentElement.dataset.touched = "1";
          }}
          onPointerMove={e => {
            const g = grab.current;
            if (!g || g.id !== e.pointerId) return;
            if (e.pointerType === "mouse" && e.buttons === 0) { grab.current = null; setHeld(false); return; }
            const dx = e.clientX - g.x;
            if (Math.abs(dx) > 4 && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
            setYaw(Math.max(-70, Math.min(70, g.start + dx * 0.45)));
          }}
          onPointerUp={() => { grab.current = null; setHeld(false); }}
          onPointerCancel={() => { grab.current = null; setHeld(false); }}
          onLostPointerCapture={() => { grab.current = null; setHeld(false); }}>
          {face("review")}
          {face("connect")}
          <span className="rings"><i /><i /><i /></span>
          <span className="grab-hint">{drag}</span>
        </div>
      </div>
    </div>
  );
}
