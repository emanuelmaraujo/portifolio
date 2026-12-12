import type { CSSProperties } from "react";
import Pic from "./Pic";
import { assets } from "./assets";

/**
 * Credentials on an orbit around the orchestrator core, in real perspective. The ring turns with the scroll; choosing a
 * credential in the list turns the ring until its badge faces the reader and lifts it. The badges are the issuers'
 * own images, untouched.
 */
export default function OrbitScene({ files, selected }: { files: string[]; selected: number }) {
  const step = 360 / files.length;
  return (
    <div className="scene scene--orbit" aria-hidden="true">
      <div className="frame">
        <Pic asset={assets["contact"]} z={0.06} className="ply--plate orbit-floor" sizes="100vw" />
        <div className="orbit-stage ply" style={{ "--z": 0.45, "--turn": selected < 0 ? "0deg" : `${-selected * step}deg` } as CSSProperties} data-picked={selected >= 0 || undefined}>
          <Pic asset={assets["orch-core"]} className="orbit-core" sizes="(max-width: 899px) 24vw, 10vw" />
          <div className="orbit">
            {files.map((file, i) => (
              <span className={"badge-node" + (i === selected ? " is-on" : "")} style={{ "--a": `${i * step}deg` } as CSSProperties} key={file}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/badges/${file}.png`} alt="" width="120" height="120" loading="lazy" decoding="async" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
