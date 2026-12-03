import json, os, pathlib
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).parent
EXE = os.path.expanduser("~/AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe")
V3 = (R / "v3/dist/index.html").as_uri(); V4 = (R.parent / "film/src/pulso/index.html").as_uri()
PROBE = """() => {
  const vis = e => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  const kb = [...document.querySelectorAll('body *')].filter(e => e.children.length === 0 && /Pressione|⌘|Ctrl\b/.test(e.textContent) && vis(e));
  const rows = [...document.querySelectorAll('.mobile-row, .settle-card, .order-card, [class*="card"]')].filter(vis);
  const tg = [...document.querySelectorAll('button[aria-label^="Selecionar"], .check-btn, .row-check, input[type=checkbox]')].filter(vis)
     .map(e => { const r = e.getBoundingClientRect(); return {cls: e.className, label: e.getAttribute('aria-label'), w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), y: Math.round(r.y)}; });
  return {kbd: kb.map(e => ({t: e.textContent.trim(), r: e.getBoundingClientRect().toJSON()})), targets: tg, scrollW: document.documentElement.scrollWidth};
}"""
out = {}
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=EXE)
    for name, url in [("v3", V3), ("v4", V4)]:
        c = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=3, is_mobile=True, has_touch=True)
        p = c.new_page(); p.goto(url, wait_until="networkidle"); p.evaluate("document.fonts.ready"); p.wait_for_timeout(900)
        out[name] = p.evaluate(PROBE)
        p.screenshot(path=str(R / f"{name}-390.png"))
        if name == "v4" and out[name]["targets"]:
            t = out[name]["targets"][0]; p.touchscreen.tap(t["x"] + t["w"] / 2, t["y"] + t["h"] / 2); p.wait_for_timeout(700)
            p.screenshot(path=str(R / "v4-390-tap.png")); out["v4_after_tap"] = p.evaluate("() => [...document.querySelectorAll('[aria-checked=true],[aria-pressed=true]')].length")
        c.close()
    b.close()
(R / "probe.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print(json.dumps(out, ensure_ascii=False)[:2500])
