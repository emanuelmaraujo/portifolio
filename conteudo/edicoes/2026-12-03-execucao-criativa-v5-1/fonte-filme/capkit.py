"""Deterministic live-capture kit: drives real pages under a virtual clock with real pointer events."""
import json, math, os, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).parent
VT = (ROOT / "vt.js").read_text(encoding="utf-8")
FPS = 30
EXE = os.path.expanduser("~/AppData/Local/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe")


def ease_io(k):  # cubic in-out: hand-like pointer travel
    return 4 * k ** 3 if k < 0.5 else 1 - (-2 * k + 2) ** 3 / 2


class Session:
    def __init__(self, pw, url, w, h, dpr, mobile=False):
        self.browser = pw.chromium.launch(executable_path=EXE)
        self.ctx = self.browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=dpr,
                                            is_mobile=mobile, has_touch=mobile, reduced_motion="no-preference")
        self.ctx.add_init_script(VT)
        self.page = self.ctx.new_page()
        self.page.goto(url, wait_until="networkidle")
        self.page.evaluate("document.fonts.ready")
        self.page.evaluate("() => window.__vt.advance(50)")
        self.cur = (-100, -100)
        self.down = False
        self.events = []

    def rect(self, sel):
        return self.page.evaluate("""s => { const r = document.querySelector(s).getBoundingClientRect();
            return {x:r.x, y:r.y, w:r.width, h:r.height, cx:r.x+r.width/2, cy:r.y+r.height/2}; }""", sel)

    def run(self, outdir, seconds, track, clip=None, probe=None, quality=92, hz=60):
        """track: list of dicts {t0,t1,frm,to} (pointer moves) and {t,ev:'down'|'up'|'tap'} events."""
        out = pathlib.Path(outdir); out.mkdir(parents=True, exist_ok=True)
        n = round(seconds * FPS)
        moves = [s for s in track if "frm" in s]
        evs = sorted([s for s in track if "ev" in s], key=lambda s: s["t"])
        ei = 0
        log = []
        for f in range(n):
            t = f / FPS
            pos = None
            for m in moves:
                if m["t0"] <= t <= m["t1"] + 1e-9:
                    if m["frm"] == "cur":
                        m["frm"] = self.cur
                    if isinstance(m["to"], str):  # selector resolved when the move starts
                        r = self.rect(m["to"]); m["to"] = (r["cx"] + m.get("dx", 0), r["cy"] + m.get("dy", 0))
                    k = ease_io(min(1, (t - m["t0"]) / max(1e-6, m["t1"] - m["t0"])))
                    pos = (m["frm"][0] + (m["to"][0] - m["frm"][0]) * k, m["frm"][1] + (m["to"][1] - m["frm"][1]) * k)
            while ei < len(evs) and evs[ei]["t"] <= t + 1e-9:
                e = evs[ei]; ei += 1
                if e["ev"] == "down":
                    self.page.mouse.move(*self.cur); self.page.mouse.down(); self.down = True
                elif e["ev"] == "up":
                    self.page.mouse.up(); self.down = False
                elif e["ev"] == "tap":
                    at = e["at"]
                    if isinstance(at, str):
                        r = self.rect(at); at = (r["cx"], r["cy"])
                    self.page.touchscreen.tap(*at)
                elif e["ev"] == "js":
                    self.page.evaluate(e["code"])
                self.events.append({"t": round(t, 4), "ev": e["ev"], "label": e.get("label", "")})
            if pos and (abs(pos[0] - self.cur[0]) > 0.01 or abs(pos[1] - self.cur[1]) > 0.01):
                self.cur = pos
                self.page.mouse.move(*pos)
            self.page.evaluate(f"() => {{ window.__vt.advance({1000 / FPS}, {hz}); window.__cursorRing && window.__cursorRing(); }}")
            if probe:
                log.append(self.page.evaluate(probe))
            kw = {"path": str(out / f"{f:04d}.jpg"), "type": "jpeg", "quality": quality}
            if clip:
                kw["clip"] = clip
            self.page.screenshot(**kw)
        meta = {"fps": FPS, "frames": n, "clip": clip, "events": self.events, "probe": log}
        (out / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")
        return meta

    def close(self):
        self.browser.close()
