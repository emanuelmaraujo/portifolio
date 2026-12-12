"use client";

import { useRef } from "react";
import type { Copy } from "./content";
import { useCentredChild } from "./hooks";
import { StrataScene } from "./depth/Scenes";

/** Career as strata. The step nearest the middle of the screen lays its slab on the ones before it. */
export default function Trajectory({ t, caption }: { t: Copy["trajectory"]; caption: string }) {
  const root = useRef<HTMLElement>(null);
  const active = useCentredChild(root, ".layer");
  return (
    <section ref={root} id="trajectory" className="chapter trajectory" data-form="strata" data-caption={caption} data-side="1" data-active={active} data-scene="strata" aria-labelledby="trajectory-title">
      <StrataScene active={active} years={t.layers.map(layer => layer.when)} />
      <div className="col">
        <p className="label" data-reveal><span>01</span>{t.label}</p>
        <h2 id="trajectory-title" data-reveal>{t.title}</h2>
        <p className="intro" data-reveal>{t.intro}</p>
        <ol className="layers">
          {t.layers.map((layer, i) => (
            <li className={"layer" + (i === active ? " is-active" : "")} key={layer.name}>
              <p className="layer-when">{layer.when}<span>{String(i + 1).padStart(2, "0")} / {String(t.layers.length).padStart(2, "0")}</span></p>
              <h3>{layer.name}</h3>
              <p className="layer-role">{layer.role}</p>
              <p>{layer.text}</p>
              <ul className="chips">{layer.gained.map(item => <li key={item}>{item}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
