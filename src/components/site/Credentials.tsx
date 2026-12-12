"use client";

import { useRef, useState } from "react";
import { badges, type Copy } from "./content";
import OrbitScene from "./depth/OrbitScene";

/**
 * Badges ride an orbit in the diorama. Choosing a credential turns the orbit until its badge faces the reader.
 * A click or tap always chooses and stays chosen (a toggle would undo what hover had just chosen).
 * Hover chooses on mouse *move*, not enter: a click focuses the button, the page may scroll it clear of the dock, and
 * the list then slides under a still cursor; "enter" would pick whichever item arrived under it.
 */
export default function Credentials({ t, caption }: { t: Copy["credentials"]; caption: string }) {
  const [selected, setSelected] = useState(-1);
  // The credential last clicked or tapped stays chosen; hover only previews, and leaving the list returns to it.
  const pinned = useRef(-1);
  return (
    <section id="credentials" className="chapter credentials" data-form="orbit" data-caption={caption} data-side="1" data-scene="orbit" aria-labelledby="credentials-title">
      <OrbitScene files={badges.map(([, , file]) => file)} selected={selected} />
      <div className="col">
        <p className="label" data-reveal><span>06</span>{t.label}</p>
        <h2 id="credentials-title" data-reveal>{t.title}</h2>
        <p className="intro" data-reveal>{t.intro}</p>
        <ul className="credential-list" onMouseLeave={() => setSelected(pinned.current)}>
          {badges.map(([name, issuer, file, id], i) => (
            <li data-reveal key={file}>
              <button type="button" aria-pressed={i === selected} onClick={() => { pinned.current = i; setSelected(i); }} onMouseMove={() => { if (i !== selected) setSelected(i); }} onFocus={() => setSelected(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/badges/${file}.png`} alt="" width="40" height="40" loading="lazy" />
                <b>{name}</b><span>{issuer}</span>
              </button>
              {id && <a href={`https://www.credly.com/badges/${id}/public_url`} target="_blank" rel="noreferrer" aria-label={`${t.verify}: ${name}`} title={t.verify}>↗</a>}
            </li>
          ))}
        </ul>
        <h3 className="mini" data-reveal>{t.educationLabel}</h3>
        <ul className="education">
          {t.education.map(([name, detail]) => <li data-reveal key={name}><b>{name}</b><span>{detail}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
