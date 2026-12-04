"""Render film.html frame by frame (deterministic seek) to PNG/JPEG frames."""
import sys, pathlib, time
from playwright.sync_api import sync_playwright
from capkit import EXE
ROOT = pathlib.Path(__file__).parent
frames = sys.argv[1] if len(sys.argv) > 1 else "all"
out = ROOT / ("frames" if frames == "all" or frames.startswith("range:") else "stills"); out.mkdir(exist_ok=True)
DUR = 38.4; FPS = 30
idx = range(round(DUR * FPS)) if frames == "all" else range(int(frames.split(":")[1]), int(frames.split(":")[2])) if frames.startswith("range:") else [round(float(x) * FPS) for x in frames.split(",")]
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=EXE, args=["--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=1)
    pg.goto((ROOT / "film.html").as_uri(), wait_until="networkidle")
    pg.evaluate("window.__ready")
    t0 = time.time()
    for f in idx:
        pg.evaluate(f"renderFrame({f})")
        name = f"{f:04d}.png" if frames == "all" or frames.startswith("range:") else f"t{f/FPS:05.2f}.png"
        pg.screenshot(path=str(out / name), type="png")
    print("rendered", len(list(idx)), "in", round(time.time() - t0, 1), "s")
    b.close()
