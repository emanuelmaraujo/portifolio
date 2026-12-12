import type { CSSProperties } from "react";
import DepthPlate, { type PlateSource } from "./DepthPlate";
import Pic from "./Pic";
import { SCENE_ROOT, assets } from "./assets";

/**
 * The dioramas, one per chapter. Every layer was generated for this page (docs/provenance/portifolio-2-5d.md) and is
 * placed at a depth: plates far, objects near. All of them are decorative (`aria-hidden`); the chapter's text carries
 * the meaning, and each scene only restates it in matter and light.
 *
 * The frame inside each scene is sticky, so a tall chapter keeps its diorama on screen while the text scrolls past.
 * Positions, choreography and the static pose live in depth.css.
 */
const plate = (name: keyof typeof assets): PlateSource => {
  const a = assets[name];
  return { base: `${SCENE_ROOT}/${a.name}`, width: a.width, height: a.height, widths: a.widths };
};
const HERO = plate("hero-floor"), CONTACT = plate("contact");
const HERO_DEPTH = `${SCENE_ROOT}/hero-depth-672.webp`, CONTACT_DEPTH = `${SCENE_ROOT}/contact-depth-672.webp`;
const HERO_LEAN: [number, number] = [0.016, 0.008], HERO_POS: [number, number] = [0.62, 0.5];
const CONTACT_LEAN: [number, number] = [0.014, 0.008], CONTACT_POS: [number, number] = [0.7, 0.5];
const z = (value: number) => ({ "--z": value }) as CSSProperties;

export function HeroScene() {
  return (
    <div className="scene scene--hero" aria-hidden="true">
      <div className="frame">
        <div className="ply ply--plate" style={z(0.1)}>
          {/* Focus is the depth of the far slabs: they hold still while the floor and the monolith lean. */}
          <DepthPlate plate={HERO} depth={HERO_DEPTH} focus={0.42} lean={HERO_LEAN} position={HERO_POS} priority />
        </div>
        <Pic asset={assets["hero-slabs"]} z={0.35} className="ply--frame hero-slabs" sizes="100vw" eager />
        <Pic asset={assets["hero-monolith"]} z={1} className="hero-monolith" sizes="(max-width: 899px) 56vw, 30vw" eager />
        <span className="ply hero-shaft" style={z(0.6)} />
      </div>
    </div>
  );
}

/** Five slabs, one per stage of the career. The stage being read is laid on the stage before it. */
export function StrataScene({ active, years }: { active: number; years: string[] }) {
  return (
    <div className="scene scene--strata" aria-hidden="true">
      <div className="frame" data-built={active}>
        <Pic asset={assets["hero-floor"]} z={0.08} className="ply--plate strata-floor" sizes="100vw" />
        <div className="strata">
          {[1, 2, 3, 4, 5].map((n, i) => (
            <div className={"stratum" + (i < active ? " is-laid" : i === active ? " is-laid is-on" : "")} style={{ "--i": i } as CSSProperties} key={n}>
              <Pic asset={assets[`strata-${n}` as keyof typeof assets]} z={0.4 + i * 0.14} sizes="(max-width: 899px) 60vw, 30vw" />
              <span className="stratum-year">{years[i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PILLARS = ["aegis", "lattice", "keystone"] as const;

/** Each pillar is its own room. Choosing one moves the camera into it while the others fall back into the haze. */
export function PillarScene({ selected }: { selected: number }) {
  return (
    <div className="scene scene--pillars" aria-hidden="true">
      <div className="frame">
        {PILLARS.map((name, i) => (
          <Pic asset={assets[`pillar-${name}`]} z={0.25} className={"ply--plate pillar-room" + (i === selected ? " is-on" : "")} sizes="100vw" key={name} />
        ))}
      </div>
    </div>
  );
}

const AGENTS = ["orch-brief", "orch-context", "orch-implement", "orch-verify", "orch-review", "orch-approve"] as const;

/**
 * The orchestration as a ring of six objects around one core, drawn in real perspective (CSS 3D). The ring turns
 * with the scroll; the step being run lifts, its wire lights and a packet travels from the core to it.
 */
export function OrchestraScene({ active, state, names }: { active: number; state: string; names: string[] }) {
  return (
    <div className="scene scene--orchestra" aria-hidden="true">
      <div className="frame" data-state={state}>
        <Pic asset={assets["horizon"]} z={0.08} className="ply--plate orchestra-floor" sizes="100vw" />
        <div className="ring-stage ply" style={z(0.5)}>
          <div className="ring">
            {AGENTS.map((name, i) => (
              <div className={"node" + (i === active ? " is-on" : i < active ? " is-past" : "")} style={{ "--a": `${i * 60 - 90}deg` } as CSSProperties} key={name}>
                <i className="wire" />
                <div className="node-body">
                  <Pic asset={assets[name]} sizes="140px" />
                  <span><b>{String(i + 1).padStart(2, "0")}</b> {names[i]}</span>
                </div>
              </div>
            ))}
          </div>
          <Pic asset={assets["orch-core"]} className="core" sizes="(max-width: 899px) 30vw, 14vw" />
        </div>
      </div>
    </div>
  );
}

export function PrumoScene() {
  return (
    <div className="scene scene--prumo" aria-hidden="true">
      <div className="frame">
        <Pic asset={assets["horizon"]} z={0.06} className="ply--plate prumo-floor" sizes="100vw" />
        <Pic asset={assets["prumo-plumb"]} z={0.9} className="prumo-plumb" sizes="(max-width: 899px) 56vw, 30vw" />
      </div>
    </div>
  );
}

export function KrepsScene() {
  return (
    <div className="scene scene--kreps" aria-hidden="true">
      <div className="frame">
        <Pic asset={assets["hero-floor"]} z={0.06} className="ply--plate kreps-floor" sizes="100vw" />
        <Pic asset={assets["kreps-printer"]} z={0.9} className="kreps-printer" sizes="(max-width: 899px) 56vw, 30vw" />
      </div>
    </div>
  );
}

export function HorizonScene() {
  return (
    <div className="scene scene--horizon" aria-hidden="true">
      <div className="frame frame--band">
        <Pic asset={assets["horizon"]} z={0.3} className="ply--plate" sizes="100vw" />
      </div>
    </div>
  );
}

export function ContactScene() {
  return (
    <div className="scene scene--contact" aria-hidden="true">
      <div className="frame">
        <div className="ply ply--plate" style={z(0.1)}>
          <DepthPlate plate={CONTACT} depth={CONTACT_DEPTH} focus={0.5} lean={CONTACT_LEAN} position={CONTACT_POS} />
        </div>
        <span className="ply contact-glow" style={z(0.3)} />
      </div>
    </div>
  );
}
