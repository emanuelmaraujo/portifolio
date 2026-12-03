"""Capture the three lab projects running for real: static board sheets + live interaction clips."""
import json, sys
from playwright.sync_api import sync_playwright
from capkit import Session, ROOT

U = lambda p: (ROOT / "src" / p).as_uri()
OUT = ROOT / "cap"
only = set(sys.argv[1:])
want = lambda k: not only or k in only
layout = {}


def sheet(pw, name, url, w, h, dpr, mobile=False, full=True):
    s = Session(pw, url, w, h, dpr, mobile)
    s.page.evaluate("() => window.__vt.advance(400)")
    s.page.evaluate("document.getElementById('__cur') && (document.getElementById('__cur').style.display='none')")
    path = OUT / f"sheet-{name}.jpg"
    s.page.screenshot(path=str(path), full_page=full, type="jpeg", quality=90)
    H = s.page.evaluate("document.documentElement.scrollHeight") if full else h
    s.close()
    layout[name] = {"w": w, "h": H}


with sync_playwright() as pw:
    OUT.mkdir(exist_ok=True)
    if want("sheets"):
        sheet(pw, "sonda", U("sonda/index.html"), 1280, 800, 2)
        sheet(pw, "mare", U("mare/index.html"), 1280, 800, 2)
        sheet(pw, "pulso", U("pulso/index.html"), 1280, 800, 2, full=False)
        sheet(pw, "pulsom", U("pulso/index.html"), 390, 844, 3, mobile=True, full=False)
        (OUT / "sheets.json").write_text(json.dumps(layout, indent=1), encoding="utf-8")

    if want("sonda"):  # studio: scene -> polar pattern -> gain drag
        s = Session(pw, U("sonda/index.html"), 1280, 800, 3)
        s.page.evaluate("window.scrollTo(0, 1560)"); s.page.evaluate("() => window.__vt.advance(200)")
        g = s.rect("#gainRange")
        gx = lambda v: g["x"] + 9 + (g["w"] - 18) * v / 60
        track = [  # long idle first: the wave lives under the opening title
            {"t0": 4.6, "t1": 5.4, "frm": (1270, 760), "to": "[data-env=chuva]", "dx": -30},
            {"t": 5.55, "ev": "down", "label": "chuva"}, {"t": 5.65, "ev": "up"},
            {"t0": 6.2, "t1": 6.85, "frm": "cur", "to": (gx(24), g["cy"])},
            {"t": 7.0, "ev": "down", "label": "gain-grab"},
            {"t0": 7.1, "t1": 8.7, "frm": (gx(24), g["cy"]), "to": (gx(56), g["cy"])},
            {"t": 8.85, "ev": "up", "label": "gain-release"},
            {"t0": 9.2, "t1": 9.9, "frm": "cur", "to": (gx(56) + 40, g["cy"] + 70)},
        ]
        clip = {"x": 18, "y": 1800 - 1560, "width": 1244, "height": 412}
        probe = "({gain:+document.getElementById('gainRange').value, env:document.querySelector('[data-env][aria-pressed=true]').dataset.env})"
        m = s.run(OUT / "sonda", 10.6, track, clip=clip, probe=probe)
        m["page_origin"] = {"x": clip["x"], "y": 1800}
        (OUT / "sonda" / "meta.json").write_text(json.dumps(m, indent=1), encoding="utf-8")
        s.close()

    if want("mare"):  # tide tension scrub, then the original resolve animation
        s = Session(pw, U("mare/index.html"), 1280, 800, 3)
        s.page.evaluate("window.scrollTo(0, 281)"); s.page.evaluate("() => window.__vt.advance(200)")
        r = s.rect("#tideScrub")
        sx = lambda v: r["x"] + 7 + (r["w"] - 14) * v / 100
        track = [
            {"t0": 0.35, "t1": 1.05, "frm": (1150, 690), "to": (sx(100), r["cy"])},
            {"t": 1.2, "ev": "down", "label": "tension-grab"},
            {"t0": 1.3, "t1": 2.5, "frm": (sx(100), r["cy"]), "to": (r["x"] - 6, r["cy"])},
            {"t": 2.6, "ev": "up", "label": "tension-release"},
            {"t0": 2.75, "t1": 3.35, "frm": "cur", "to": "#playBtn", "dx": -20},
            {"t": 3.5, "ev": "down", "label": "play"}, {"t": 3.58, "ev": "up"},
            {"t0": 5.3, "t1": 6.1, "frm": "cur", "to": (900, 700)},
        ]
        clip = {"x": 18, "y": 341 - 281, "width": 1244, "height": 694}
        probe = "(+document.getElementById('tideScrub').value)"
        m = s.run(OUT / "mare", 6.6, track, clip=clip, probe=probe)
        m["page_origin"] = {"x": clip["x"], "y": 341}
        (OUT / "mare" / "meta.json").write_text(json.dumps(m, indent=1), encoding="utf-8")
        s.close()

    if want("pulso"):  # batch select -> approve -> dark theme -> flow diagram
        s = Session(pw, U("pulso/index.html"), 1280, 800, 2.5)
        rows = s.page.evaluate("[...document.querySelectorAll('.check-btn')].map(e=>{const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})")
        track = [
            {"t0": 0.3, "t1": 0.95, "frm": (700, 830), "to": tuple(rows[0])},
            {"t": 1.05, "ev": "down", "label": "sel1"}, {"t": 1.12, "ev": "up"},
            {"t0": 1.3, "t1": 1.95, "frm": tuple(rows[0]), "to": tuple(rows[4])},
            {"t": 2.1, "ev": "down", "label": "sel2"}, {"t": 2.17, "ev": "up"},
            {"t0": 2.5, "t1": 3.2, "frm": "cur", "to": ".bulk-btn.solid"},
            {"t": 3.35, "ev": "down", "label": "approve"}, {"t": 3.43, "ev": "up"},
            {"t0": 4.1, "t1": 4.8, "frm": "cur", "to": (110, 764)},
            {"t": 4.95, "ev": "down", "label": "dark"}, {"t": 5.03, "ev": "up"},
            {"t0": 5.6, "t1": 6.2, "frm": "cur", "to": (110, 246)},
            {"t": 6.35, "ev": "down", "label": "flow"}, {"t": 6.43, "ev": "up"},
            {"t0": 7.0, "t1": 7.8, "frm": "cur", "to": (1240, 760)},
        ]
        m = s.run(OUT / "pulso", 8.6, track, probe="document.documentElement.getAttribute('data-theme')")
        s.close()

    if want("pulsom"):  # touch: select two, open the bottom sheet
        s = Session(pw, U("pulso/index.html"), 390, 844, 3, mobile=True)
        track = [
            {"t": 0.9, "ev": "tap", "at": [53, 460], "label": "tap-sel1"},
            {"t": 1.9, "ev": "tap", "at": [221, 460], "label": "tap-inspect"},
            {"t": 3.5, "ev": "tap", "at": [104, 801], "label": "tap-approve"},
        ]
        m = s.run(OUT / "pulsom", 5.4, track)
        s.close()
print("ok")
