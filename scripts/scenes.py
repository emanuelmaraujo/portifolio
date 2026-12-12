"""Prepare the generated 2.5D scene layers of /portifolio for the web.

Masters live in docs/portfolio-next/assets-src/generated/ (kept out of git, see docs/provenance/portifolio-2-5d.md).
Each entry below names a master, how to treat it and the widths to publish. Output goes to public/portifolio/scenes/
as AVIF (first choice) and WebP (fallback), alpha preserved for objects. Depth maps are dilated so a near edge never
samples the far background (that is what shows as a double edge when the plate leans).

    python scripts/scenes.py            # writes the files and prints a size table
    python scripts/scenes.py --check    # fails if a published file is missing

Requires Pillow with AVIF support (Pillow >= 11.2) and numpy.
"""
from __future__ import annotations

import json
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "docs/portfolio-next/assets-src/generated"
OUT = ROOT / "public/portifolio/scenes"
TS = ROOT / "src/components/site/depth/assets.ts"

# name: (master file stem, kind, widths)   kinds: plate | depth | object | frame (full-frame layer with alpha)
PLATES = {
    "hero-floor": ("hero-clean", "plate", [960, 1344]),
    "hero-depth": ("hero-depth", "depth", [672]),
    "hero-slabs": ("hero-slabs", "frame", [960, 1344]),
    "hero-monolith": ("monolith", "object", [480, 820]),
    "pillar-aegis": ("pillar-aegis", "plate", [960, 1344]),
    "pillar-lattice": ("pillar-lattice", "plate", [960, 1344]),
    "pillar-keystone": ("pillar-keystone", "plate", [960, 1344]),
    "orch-core": ("orch-core", "object", [360, 640]),
    "prumo-plumb": ("prumo-object", "object", [480, 820]),
    "torvya-counter": ("torvya-counter", "plate", [960, 1344]),
    "kreps-printer": ("kreps-object", "object", [480, 820]),
    "horizon": ("horizon-plate", "plate", [960, 1344]),
    "contact": ("contact-plate", "plate", [960, 1344]),
    "contact-depth": ("contact-depth", "depth", [672]),
    **{f"strata-{i}": (f"traj-{i}", "object", [480, 900]) for i in range(1, 6)},
}
# One master holds the six agents of the orchestration, in reading order (two rows of three).
SHEETS = {"orch-agents": ("orch-agents", ["orch-brief", "orch-context", "orch-implement", "orch-verify", "orch-review", "orch-approve"], [200, 380])}


def master(stem: str) -> Path:
    found = sorted(p for p in SRC.glob(stem + ".*") if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
    if not found:
        raise SystemExit(f"missing master: {SRC / stem}.*")
    return found[0]


def clean_alpha(im: Image.Image) -> Image.Image:
    """Pull the alpha in by one pixel and soften it, then clear the colour where nothing is visible.
    The generator leaves its working background in the RGB of transparent pixels; on a dark page that shows as a halo."""
    r, g, b, a = im.split()
    a = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.6))
    arr = np.dstack([np.asarray(r), np.asarray(g), np.asarray(b), np.asarray(a)]).copy()
    arr[arr[..., 3] < 3, :3] = 0
    return Image.fromarray(arr, "RGBA")


def trim(im: Image.Image, margin: float = 0.03) -> Image.Image:
    a = np.asarray(im.split()[3])
    ys, xs = np.nonzero(a > 8)
    if not len(xs):
        return im
    pad = int(max(im.size) * margin)
    box = (max(0, xs.min() - pad), max(0, ys.min() - pad), min(im.width, xs.max() + pad + 1), min(im.height, ys.max() + pad + 1))
    return im.crop(box)


def components(mask: np.ndarray, min_area: int) -> list[tuple[int, int, int, int, int]]:
    """Connected regions of a boolean mask on a 4x reduced grid: (x0, y0, x1, y1, area) in full resolution."""
    k = 4
    small = mask[::k, ::k]
    h, w = small.shape
    seen = np.zeros_like(small, bool)
    out = []
    for y in range(h):
        for x in range(w):
            if not small[y, x] or seen[y, x]:
                continue
            q, seen[y, x] = deque([(y, x)]), True
            x0 = x1 = x; y0 = y1 = y; area = 0
            while q:
                cy, cx = q.popleft(); area += 1
                x0, x1, y0, y1 = min(x0, cx), max(x1, cx), min(y0, cy), max(y1, cy)
                for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                    if 0 <= ny < h and 0 <= nx < w and small[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True; q.append((ny, nx))
            if area * k * k >= min_area:
                out.append((x0 * k, y0 * k, (x1 + 1) * k, (y1 + 1) * k, area * k * k))
    return out


def save(im: Image.Image, name: str, widths: list[int], kind: str) -> list[dict]:
    rows = []
    # Never upscale a generated image: a width above the master collapses to the master's own width, once.
    for w in sorted({w if kind == "depth" else min(w, im.width) for w in widths}):
        h = round(im.height * w / im.width)
        out = im.resize((w, h), Image.LANCZOS)
        for ext, opts in (("avif", {"quality": 58 if kind != "depth" else 70}), ("webp", {"quality": 82 if kind != "depth" else 90, "method": 6})):
            path = OUT / f"{name}-{w}.{ext}"
            out.save(path, **opts)
            rows.append({"file": path.name, "w": w, "h": h, "kb": round(path.stat().st_size / 1024, 1)})
    return rows


def prepare(name: str, im: Image.Image, kind: str, widths: list[int]) -> tuple[list[dict], tuple[int, int]]:
    if kind == "plate":
        im = im.convert("RGB")
    elif kind == "depth":
        g = im.convert("L")
        g = g.resize((672, round(672 * g.height / g.width)), Image.LANCZOS)
        im = g.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(1.6))
    elif kind == "frame":
        im = clean_alpha(im.convert("RGBA"))
    else:
        im = trim(clean_alpha(im.convert("RGBA")))
    return save(im, name, widths, kind), im.size


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    if "--check" in sys.argv:
        manifest = json.loads((OUT / "manifest.json").read_text())
        missing = [r["file"] for e in manifest.values() for r in e["files"] if not (OUT / r["file"]).exists()]
        if missing:
            raise SystemExit("missing: " + ", ".join(missing))
        print("ok", len(manifest), "assets")
        return
    manifest: dict[str, dict] = {}
    for name, (stem, kind, widths) in PLATES.items():
        rows, size = prepare(name, Image.open(master(stem)), kind, widths)
        manifest[name] = {"kind": kind, "width": size[0], "height": size[1], "widths": [r["w"] for r in rows[::2]], "files": rows}
    for stem, (src, names, widths) in SHEETS.items():
        sheet = Image.open(master(src)).convert("RGBA")
        boxes = components(np.asarray(sheet.split()[3]) > 24, min_area=int(sheet.width * sheet.height * 0.01))
        if len(boxes) != len(names):
            raise SystemExit(f"{stem}: found {len(boxes)} objects, expected {len(names)}")
        # Reading order: rows by their centre line, then left to right.
        boxes.sort(key=lambda b: ((b[1] + b[3]) / 2 > sheet.height / 2, b[0]))
        for name, (x0, y0, x1, y1, _) in zip(names, boxes):
            pad = 12
            piece = sheet.crop((max(0, x0 - pad), max(0, y0 - pad), min(sheet.width, x1 + pad), min(sheet.height, y1 + pad)))
            rows, size = prepare(name, piece, "object", widths)
            manifest[name] = {"kind": "object", "width": size[0], "height": size[1], "widths": [r["w"] for r in rows[::2]], "files": rows}
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=1) + "\n")
    # The page reads a typed copy of what it needs: names, intrinsic sizes and published widths.
    lines = [f'  "{n}": {{ name: "{n}", width: {e["width"]}, height: {e["height"]}, widths: [{", ".join(map(str, e["widths"]))}] }},' for n, e in manifest.items()]
    TS.write_text(
        "// Generated by scripts/scenes.py from public/portifolio/scenes/manifest.json. Do not edit by hand.\n"
        'export const SCENE_ROOT = "/portifolio/scenes";\n'
        "export type Asset = { name: string; width: number; height: number; widths: number[] };\n"
        "export const assets = {\n" + "\n".join(lines) + "\n} satisfies Record<string, Asset>;\n",
        encoding="utf-8", newline="\n")
    total = sum(r["kb"] for e in manifest.values() for r in e["files"])
    for name, e in manifest.items():
        print(f"{name:16} {e['kind']:7} {e['width']}x{e['height']:<5} " + "  ".join(f"{r['file'].split('-')[-1]}:{r['kb']}KB" for r in e["files"]))
    print(f"total {total:.0f} KB in {sum(len(e['files']) for e in manifest.values())} files")


if __name__ == "__main__":
    main()
