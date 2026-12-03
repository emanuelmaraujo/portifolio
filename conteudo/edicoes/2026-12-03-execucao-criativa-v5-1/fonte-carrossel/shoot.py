import pathlib, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image
R = pathlib.Path(__file__).parent
EXE = os.path.expanduser("~/AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe")
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=EXE); p = b.new_page(viewport={"width": 1080, "height": 1350})
    for i in range(1, 8):
        p.goto((R / f"slide-{i}.html").as_uri(), wait_until="networkidle"); p.evaluate("document.fonts.ready")
        bad = p.evaluate("""() => [...document.querySelectorAll('.s *')].filter(e => { const r = e.getBoundingClientRect();
            return r.width && (r.right > 1080 - 60 || r.bottom > 1350 - 40) && !e.closest('svg'); }).map(e => e.tagName + '.' + e.className + ':' + Math.round(e.getBoundingClientRect().right) + ',' + Math.round(e.getBoundingClientRect().bottom)).slice(0, 4)""")
        fonts = p.evaluate("[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).filter((v,i,a)=>a.indexOf(v)===i)")
        print(i, "overflow:", bad, "fonts:", fonts)
        p.screenshot(path=str(R / f"slide-{i}.png"))
    b.close()
ims = [Image.open(R / f"slide-{i}.png").convert("RGB") for i in range(1, 8)]
ims[0].save(R / "carrossel.pdf", save_all=True, append_images=ims[1:], resolution=72)
sheet = Image.new("RGB", (7 * 360 + 6 * 12, 450), (128, 128, 128))
for k, im in enumerate(ims): sheet.paste(im.resize((360, 450)), (k * 372, 0))
sheet.save(R / "sheet.png")
