import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { drawConnect, drawReview } from "./plaque-faces";

/**
 * Torvya plaques as real geometry: a 100 x 100 mm acrylic block with rounded corners and a printed face.
 * The faces are drawn in code from the product layout. The QR pattern is decorative and does not resolve,
 * and the Review face uses a neutral star badge in place of the third-party logo printed on the real product.
 */

function canvasFace(draw: (c: CanvasRenderingContext2D, s: number) => void) {
  const size = 768, canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, size, size);
  draw(c, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function roundedSquare(size: number, radius: number) {
  const h = size / 2, shape = new THREE.Shape();
  shape.moveTo(-h + radius, -h);
  shape.lineTo(h - radius, -h); shape.quadraticCurveTo(h, -h, h, -h + radius);
  shape.lineTo(h, h - radius); shape.quadraticCurveTo(h, h, h - radius, h);
  shape.lineTo(-h + radius, h); shape.quadraticCurveTo(-h, h, -h, h - radius);
  shape.lineTo(-h, -h + radius); shape.quadraticCurveTo(-h, -h, -h + radius, -h);
  return shape;
}

/** With a renderer, the acrylic picks up soft studio reflections. Without one (lower tiers) it is lit by the scene lights only. */
export function createPlaques(renderer: THREE.WebGLRenderer | null = null) {
  const group = new THREE.Group();
  group.visible = false;
  const size = 1.12, depth = 0.11;
  const shape = roundedSquare(size, 0.09);
  const block = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 10 });
  block.translate(0, 0, -depth / 2);
  const acrylic = new THREE.MeshPhysicalMaterial({ color: 0xcfe0ff, roughness: 0.06, metalness: 0, transparent: true, opacity: 0.2, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.1 });
  let environment: THREE.Texture | null = null;
  const faceShape = new THREE.ShapeGeometry(roundedSquare(size - 0.035, 0.08), 10);
  // ShapeGeometry UVs are in shape units; remap them to 0..1 for the printed face.
  const uv = faceShape.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (size - 0.035) + 0.5, uv.getY(i) / (size - 0.035) + 0.5);
  const back = new THREE.MeshStandardMaterial({ color: 0xf4f6fb, roughness: 0.6 });

  const textures: THREE.Texture[] = [];
  const make = (name: string, texture: THREE.Texture) => {
    textures.push(texture);
    const plaque = new THREE.Group();
    plaque.name = name;
    const print = new THREE.Mesh(faceShape, new THREE.MeshStandardMaterial({ map: texture, roughness: 0.35, envMapIntensity: 0.35 }));
    print.position.z = depth / 2 + 0.014;
    const rear = new THREE.Mesh(faceShape, back);
    rear.rotation.y = Math.PI;
    rear.position.z = depth / 2 + 0.008;
    const body = new THREE.Mesh(block, acrylic);
    body.renderOrder = 2;
    plaque.add(rear, print, body);
    group.add(plaque);
    return plaque;
  };
  const review = make("review", canvasFace(drawReview)), connect = make("connect", canvasFace(drawConnect));
  const state = { review: { x: -1, focus: 0 }, connect: { x: 1, focus: 0 } };

  return {
    group,
    update(presence: number, time: number, selected: string, still: boolean) {
      group.visible = presence > 0.01;
      if (!group.visible) return;
      // The reflection map is built the first time the plaques come into view, so it costs nothing at start-up.
      if (renderer && !environment) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        pmrem.dispose();
        acrylic.envMap = environment;
        acrylic.needsUpdate = true;
        for (const p of [review, connect]) { const m = (p.children[1] as THREE.Mesh).material as THREE.MeshStandardMaterial; m.envMap = environment; m.needsUpdate = true; }
      }
      const ease = presence * presence * (3 - 2 * presence);
      for (const [plaque, key] of [[review, "review"], [connect, "connect"]] as const) {
        const s = state[key], on = selected === key ? 1 : 0;
        s.focus += (on - s.focus) * (still ? 1 : 0.08);
        const side = Math.sign(s.x);
        const bob = still ? 0 : Math.sin(time * 0.9 + s.x) * 0.018;
        plaque.position.set(side * (0.98 - s.focus * 0.62), -0.28 + s.focus * 0.08 + bob, s.focus * 0.6 - (1 - s.focus) * 0.35);
        plaque.rotation.set(-0.05, -side * (0.62 - s.focus * 0.48) + (still ? 0 : Math.sin(time * 0.5 + s.x * 2) * 0.06), 0);
        plaque.scale.setScalar(ease * (1.05 + s.focus * 0.3));
      }
    },
    dispose() {
      block.dispose(); faceShape.dispose(); acrylic.dispose(); back.dispose(); environment?.dispose();
      for (const t of textures) t.dispose();
      for (const p of [review, connect]) ((p.children[1] as THREE.Mesh).material as THREE.Material).dispose();
    },
  };
}
