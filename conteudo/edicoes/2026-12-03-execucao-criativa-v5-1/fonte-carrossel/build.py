"""Technical carousel, 7 slides at 1080x1350. Paper = external study (AgentsORG), charcoal = my lab.
Every number below is copied from bench/results/2026-11-07-opus-ablation/REPORT.md (commit f3b5ada, v4.1.0)."""
import pathlib, sys

ROOT = pathlib.Path(__file__).parent
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600;14..32,700;14..32,800'
         '&family=Instrument+Serif:ital@1&display=swap" rel="stylesheet">')
LOGO = ('<svg viewBox="0 0 100 95" class="logo"><polygon points="48.5,10 88.5,87.5 67.5,87.5 38.5,29" fill="currentColor"/>'
        '<polygon points="35,36 42.5,51 27.5,51" fill="#ff5a1f"/><polygon points="23.3,56.7 45.8,56.7 51.7,69 18,69" fill="#ff5a1f"/>'
        '<polygon points="14.2,75 35.8,75 29.2,87.5 8.3,87.5" fill="#ff5a1f"/></svg>')
CSS = """
:root{--paper:#f3eee6;--ink:#0e0e0e;--hot:#ff5a1f;--hotTxt:#b93a0a;--line:#d8cfc2}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1350px;overflow:hidden}
body{font-family:Inter,system-ui,sans-serif;font-feature-settings:"cv11","ss01";-webkit-font-smoothing:antialiased}
.s{position:relative;width:1080px;height:1350px;padding:60px 72px 56px;display:flex;flex-direction:column}
.paper{background:var(--paper);color:var(--ink);--mute:#6a645c;--faint:#e3dbcf}
.dark{background:var(--ink);color:var(--paper);--mute:#a8a29a;--faint:#1f1f1f}
.head{display:flex;justify-content:space-between;align-items:center;font-size:33px;font-weight:600;letter-spacing:-.01em;height:44px}
.ctx{display:flex;align-items:center;gap:14px}
.ctx b{display:inline-block;width:18px;height:18px;background:var(--hot)}
.dark .ctx b{border-radius:50%}
.pg{font-weight:500;color:var(--mute);font-variant-numeric:tabular-nums}
h1{font-size:86px;line-height:.99;letter-spacing:-.047em;font-weight:800;margin-top:40px}
h1 .m{color:var(--mute)}
.lead{font-size:41px;line-height:1.24;letter-spacing:-.02em;margin-top:22px;font-weight:500}
.lead .m{color:var(--mute)}
.num{font-variant-numeric:tabular-nums}
.logo{width:46px;height:44px;color:inherit}
.src{font-size:33px;line-height:1.3;color:var(--mute);letter-spacing:-.012em}
.src b{color:inherit;font-weight:600}
.dark .src b{color:var(--paper)}
.paper .src b{color:var(--ink)}
.note{border-left:6px solid var(--hot);padding:4px 0 4px 24px;font-size:38px;line-height:1.26;letter-spacing:-.018em;font-weight:500}
"""


def page(cls, body, extra_css=""):
    return f'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">{FONTS}<style>{CSS}{extra_css}</style></head><body><div class="s {cls}">{body}</div></body></html>'


def head(ctx, n):
    return f'<div class="head"><div class="ctx"><b></b>{ctx}</div><div class="pg">{n} / 7</div></div>'


# ---------- 1 · cover: slope chart, normalized to "sem skill" ----------
def s1():
    X0, X1, YB, YT, VT = 96, 392, 520, 40, 3.2
    y = lambda v: YB - (v - 1) * (YB - YT) / (VT - 1)
    series = [  # (name, ratio, from, to, colour, width)
        ("custo por execução", 3.114, "US$ 0,11", "US$ 0,34", "var(--hot)", 9),
        ("tempo médio", 2.154, "29 s", "63 s", "var(--ink)", 6),
        ("nota nas regras de código", 1.053, "86,8%", "91,4%", "var(--ink)", 6),
    ]
    grid = "".join(f'<line x1="{X0}" x2="{X1}" y1="{y(v)}" y2="{y(v)}" stroke="var(--line)" stroke-width="2"/>'
                   f'<text x="{X0-26}" y="{y(v)+10}" text-anchor="end" class="gl">{str(v).replace(".", ",")}×</text>' for v in (1, 2, 3))
    lines = "".join(f'<line x1="{X0}" y1="{y(1)}" x2="{X1}" y2="{y(r)}" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/>'
                    f'<circle cx="{X1}" cy="{y(r)}" r="{w+5}" fill="{c}"/>' for _, r, _, _, c, w in series)
    labels = "".join(
        f'<div class="lab" style="top:{y(r)-38}px"><div class="r{" hot" if i == 0 else ""}">{str(round(r, 2 if i else 1)).replace(".", ",")}×</div>'
        f'<div class="n">{n}</div><div class="v num">{a} → {b}</div></div>' for i, (n, r, a, b, c, w) in enumerate(series))
    chart = (f'<div class="chart"><div class="colh c" style="left:{X0-90}px;width:180px">sem skill</div><div class="colh c" style="left:{X1-130}px;width:260px">skill completa</div>'
             f'<svg width="936" height="620" viewBox="0 0 936 620">{grid}<circle cx="{X0}" cy="{y(1)}" r="13" fill="var(--ink)"/>{lines}</svg>{labels}</div>')
    css = """.chart{position:relative;margin-top:54px;height:572px}
    .chart svg{position:absolute;left:0;top:0;overflow:visible}.gl{font:500 33px Inter;fill:var(--mute)}
    .colh{position:absolute;top:-36px;font-size:33px;font-weight:600;letter-spacing:-.012em}.colh.c{text-align:center}
    .lab{position:absolute;left:428px;width:508px}.lab .r{font-size:62px;font-weight:800;letter-spacing:-.04em;line-height:1}
    .lab .r.hot{color:var(--hotTxt)}.lab .n{font-size:34px;font-weight:600;margin-top:6px;letter-spacing:-.015em}
    .lab .v{font-size:33px;color:var(--mute);margin-top:2px}
    .bottom{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:40px}
    .next{font-size:34px;font-weight:600;white-space:nowrap;letter-spacing:-.015em;display:flex;align-items:center;gap:12px}
    .next i{font-style:normal;color:var(--hotTxt);font-size:40px;line-height:1}"""
    body = (head("Estudo externo", 1) +
            '<h1>A skill completa<br>custou 3× mais.</h1>'
            '<p class="lead m" style="color:var(--mute)">O ganho na nota ficou dentro do ruído estatístico.</p>' + chart +
            '<div class="bottom"><p class="src">Fonte: <b>AgentsORG/<br>design-engineering</b> v4.1.0,<br>Claude Opus 5.5, 07/11/2026.</p>'
            '<div class="next">+ 3 observações do<br>meu laboratório <i>→</i></div></div>')
    return page("paper", body, css)


# ---------- 2 · 219 = runs (waffle, column-major: 55 | 55 | 109) ----------
def s2():
    P, S, R = 42, 36, 11
    cells = []
    for k in range(219):
        c, r = divmod(k, R)
        col = "var(--hot)" if k < 55 else ("var(--ink)" if k < 110 else "#b9b0a3")
        cells.append(f'<rect x="{c*P}" y="{r*P}" width="{S}" height="{S}" rx="3" fill="{col}"/>')
    W, H = 20 * P - (P - S), R * P - (P - S)
    css = f""".waf{{margin-top:44px}}.leg{{margin-top:30px;display:grid;gap:10px;font-size:38px;letter-spacing:-.015em;font-weight:500}}
    .leg div{{display:flex;align-items:center;gap:18px}}.leg i{{width:30px;height:30px;border-radius:3px;flex:none}}
    .leg span{{font-weight:800;min-width:92px;font-variant-numeric:tabular-nums}}.how{{margin-top:auto}}"""
    body = (head("Estudo externo", 2) + '<h1>219 não é<br>multiplicador.<br><span class="m">São execuções.</span></h1>'
            f'<svg class="waf" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{"".join(cells)}</svg>'
            '<div class="leg"><div><i style="background:var(--hot)"></i><span>55</span>com a skill completa</div>'
            '<div><i style="background:var(--ink)"></i><span>55</span>sem skill</div>'
            '<div><i style="background:#b9b0a3"></i><span>109</span>em 11 variações, cada uma sem um bloco</div></div>'
            '<div class="how note">23 tarefas de código, até 3 tentativas cada. A nota é a parcela de regras de texto (regex) que o código cumpre.'
            ' <b>Não avaliou a interface renderizada.</b></div>')
    return page("paper", body, css)


# ---------- 3 · forest plot ----------
def s3():
    LX, PW, LO, HI = 372, 564, -20, 25
    x = lambda v: LX + (v - LO) * PW / (HI - LO)
    rows = [("componentes", 1.3, -4.2, 8.3, 8.5), ("vídeo de lançamento", -5.6, -19.4, 6.9, 18.3), ("meta", -0.8, -4.0, 1.7, 4.1),
            ("motion", 0.0, -3.8, 3.8, 5.4), ("som", 0.0, -6.7, 4.4, 7.4), ("superfície", 5.8, -7.5, 25.0, 24.9)]
    g = []
    MY = 96  # main row
    g.append(f'<rect x="{x(-9.2)}" y="{MY-62}" width="{x(9.2)-x(-9.2)}" height="124" fill="var(--faint)"/>')
    g.append(f'<text x="{x(-9.2)+12}" y="{MY-30}" class="band">abaixo de 9,2 pp: ruído</text>')
    g.append(f'<line x1="{x(-1.9)}" x2="{x(11.1)}" y1="{MY+8}" y2="{MY+8}" stroke="var(--hot)" stroke-width="10" stroke-linecap="round"/>')
    g.append(f'<circle cx="{x(4.6)}" cy="{MY+8}" r="17" fill="var(--hot)" stroke="var(--paper)" stroke-width="5"/>')
    g.append(f'<text x="{x(4.6)}" y="{MY+66}" text-anchor="middle" class="big">+4,6</text>')
    g.append(f'<text x="{x(-1.9)-14}" y="{MY+18}" text-anchor="end" class="end">−1,9</text><text x="{x(11.1)+14}" y="{MY+18}" class="end">+11,1</text>')
    y0 = 272
    for i, (n, d, lo, hi, mdd) in enumerate(rows):
        yy = y0 + i * 50
        a, b = max(LO, -mdd), min(HI, mdd)
        g.append(f'<rect x="{x(a)}" y="{yy-19}" width="{x(b)-x(a)}" height="38" fill="var(--faint)"/>')
        g.append(f'<text x="0" y="{yy+10}" class="rl">{n}</text>')
        g.append(f'<line x1="{x(lo)}" x2="{x(hi)}" y1="{yy}" y2="{yy}" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/>')
        g.append(f'<circle cx="{x(d)}" cy="{yy}" r="9" fill="var(--ink)"/>')
    yb = y0 + len(rows) * 50 - 14
    for v in (-20, -10, 0, 10, 20):
        st, sw = ("var(--ink)", 3) if v == 0 else ("var(--line)", 2)
        for ya, yz in ((20, MY + 70), (y0 - 30, yb)):  # gridlines skip the row of the section label
            g.insert(0, f'<line x1="{x(v)}" x2="{x(v)}" y1="{ya}" y2="{yz}" stroke="{st}" stroke-width="{sw}"/>')
        g.append(f'<text x="{x(v)}" y="{yb+36}" text-anchor="middle" class="ax">{"+" if v > 0 else ("−" if v < 0 else "")}{abs(v)}{" pp" if v == 20 else ""}</text>')
    g.append(f'<text x="0" y="{MY+18}" class="ml">com vs. sem</text>')
    g.append(f'<text x="0" y="{y0-52}" class="sub">E tirando um bloco por vez:</text>')
    svg = f'<svg width="936" height="{yb+44}" viewBox="0 0 936 {yb+44}" class="fp">{"".join(g)}</svg>'
    css = """.fp{margin-top:30px;overflow:visible}.band{font:600 33px Inter;fill:var(--mute);letter-spacing:-.4px}.big{font:800 48px Inter;fill:var(--hotTxt);letter-spacing:-1px}
    .end{font:600 33px Inter;fill:var(--ink)}.rl{font:500 33px Inter;fill:var(--ink);letter-spacing:-.4px}.ml{font:800 34px Inter;fill:var(--ink)}
    .ax{font:500 33px Inter;fill:var(--mute)}.sub{font:600 34px Inter;fill:var(--ink)}.how{margin-top:auto}"""
    body = (head("Estudo externo", 3) + '<h1>A diferença<br>cabe no ruído.</h1>'
            '<p class="lead"><span class="num">+4,6</span> pontos na nota, com intervalo de 95% de <span class="num">−1,9</span> a <span class="num">+11,1</span>: inclui o zero.</p>'
            + svg +
            '<div class="how note">Vale para 23 tarefas, Claude Opus 5.5 e skill v4.1.0. Também não prova que a skill não tem efeito: o estudo só detectaria, com 80% de chance, diferenças a partir de 9,2 pp.</div>')
    return page("paper", body, css)


# ---------- 4 · lab 1/3: film strips ----------
def s4():
    old = ["0.5", "3", "6", "9", "12"]
    new = ["0.8", "4.4", "8.2", "13.0", "20.2"]
    strip = lambda p, ts: "".join(f'<img src="img/strip/{p}-{t}.png">' for t in ts)
    css = """.row{margin-top:34px}.rh{display:flex;align-items:baseline;gap:18px;font-size:35px;letter-spacing:-.015em;margin-bottom:14px}
    .rh b{font-weight:800}.rh span{color:var(--mute);font-weight:500}.fr{display:flex;gap:13px}
    .fr img{width:177px;height:221px;object-fit:cover;border-radius:8px;display:block;background:#1a1a1a}
    .row.new .fr{gap:0}.row.new .fr img{border-radius:0;width:187.2px}.row.new .fr img:first-child{border-radius:8px 0 0 8px}.row.new .fr img:last-child{border-radius:0 8px 8px 0}.tl{display:flex;gap:13px;margin-top:12px}.tl i{height:6px;flex:1;background:#4a4640;border-radius:3px}.row.new .tl i{background:var(--hot)}.how{margin-top:auto}"""
    body = (head("Meu laboratório · 1 de 3", 4) + '<h1>Ter a instrução<br>não garante usá-la.</h1>'
            '<p class="lead">A biblioteca já descrevia câmera contínua e tipografia cinética. <span class="m">A versão anterior do filme virou cartões em sequência.</span></p>'
            f'<div class="row"><div class="rh"><b>Antes</b><span>15 s · cartões com cortes</span></div><div class="fr">{strip("old", old)}</div><div class="tl">{"<i></i>"*5}</div></div>'
            f'<div class="row new"><div class="rh"><b>Agora</b><span>38 s · plano contínuo, ao vivo</span></div><div class="fr">{strip("new", new)}</div><div class="tl"><i></i></div></div>'
            '<div class="how note">O que mudou foi a execução e a revisão quadro a quadro. Não o tamanho das instruções.</div>')
    return page("dark", body, css)


# ---------- 5 · lab 2/3: 67 dots, 11 not installed ----------
# grouped for reading: production skills | brand, vector, QA and security
OFF_A = ["graphic-design-production", "social-campaign-planning", "social-content-production", "commercial-image-production", "editorial-diagram-design"]
OFF_B = ["brand-identity-system", "vector-asset-production", "3d-asset-preflight", "visual-delivery-qa", "video-delivery-qa", "security-audit"]
OFF = OFF_A + OFF_B


def s5(names):
    P, D, C = 54, 42, 17
    dots = []
    for k, n in enumerate(names):
        r, c = divmod(k, C)
        cx, cy = c * P + D / 2, r * P + D / 2
        dots.append(f'<circle cx="{cx}" cy="{cy}" r="{D/2-3}" fill="none" stroke="var(--hot)" stroke-width="5"/>' if n in OFF
                    else f'<circle cx="{cx}" cy="{cy}" r="{D/2}" fill="#d9d3ca"/>')
    W, H = C * P - (P - D), 4 * P - (P - D)
    lst = "".join(f"<ul>{''.join(f'<li>{n}</li>' for n in grp)}</ul>" for grp in (OFF_A, OFF_B))
    css = """.dots{margin-top:36px}.key{display:flex;gap:36px;font-size:33px;color:var(--mute);margin-top:18px;font-weight:500}
    .key i{display:inline-block;width:24px;height:24px;border-radius:50%;margin-right:10px;vertical-align:-3px}
    .lst{display:flex;gap:30px;margin-top:26px}ul{list-style:none;font-size:33px;font-weight:500;line-height:1.36;letter-spacing:-.02em;color:var(--paper);white-space:nowrap}
    li::before{content:"";display:inline-block;width:14px;height:14px;border:3px solid var(--hot);border-radius:50%;margin-right:10px;vertical-align:2px}
    .how{margin-top:auto}"""
    body = (head("Meu laboratório · 2 de 3", 5) + '<h1>Skill que não está<br>instalada não dispara.</h1>'
            '<p class="lead"><span class="num">56</span> de <span class="num">67</span> estavam ao alcance do agente. <span class="m">As 11 de fora eram justamente as de post social, design gráfico, diagrama e QA de vídeo.</span></p>'
            f'<svg class="dots" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{"".join(dots)}</svg>'
            '<div class="key"><span><i style="background:#d9d3ca"></i>instalada</span><span><i style="border:4px solid var(--hot)"></i>fora do agente</span></div>'
            f'<div class="lst">{lst}</div>'
            '<div class="how note">Antes de escrever mais regra, confira se a skill certa está ao alcance.</div>')
    return page("dark", body, css)


# ---------- 6 · lab 3/3: pixel evidence ----------
def s6():
    css = """.pair{display:flex;gap:16px;margin-top:40px}.pair figure{flex:1}.pair img{width:100%;display:block;border-radius:10px;image-rendering:pixelated}
    figcaption{font-size:34px;line-height:1.25;margin-top:14px;letter-spacing:-.01em;font-weight:500}figcaption b{display:block;font-weight:800}
    figcaption span{color:var(--mute)}.after img{outline:4px solid var(--hot);outline-offset:-4px}
    .ctx2{margin-top:30px}.ctx2 img{width:100%;border-radius:10px;display:block;opacity:.92}.ctx2 p{font-size:33px;color:var(--mute);margin-top:10px}
    .how{margin-top:auto}"""
    body = (head("Meu laboratório · 3 de 3", 6) + '<h1>Alguns defeitos só<br>aparecem no pixel.</h1>'
            '<p class="lead">Na SONDA, a onda era desenhada num canvas de 1× e esticada na tela de alta densidade. <span class="m">O código parecia certo. A captura em 3× mostrou o borrão.</span></p>'
            '<div class="pair"><figure><img src="img/zoom-antes.png"><figcaption><b>Antes</b><span>canvas em 1×, esticado</span></figcaption></figure>'
            '<figure class="after"><img src="img/zoom-depois.png"><figcaption><b>Depois</b><span>canvas na densidade da tela</span></figcaption></figure></div>'
            '<div class="how note">Uma checagem só de código dificilmente pega isso. A revisão final é no quadro renderizado.</div>')
    return page("dark", body, css)


# ---------- 7 · CTA ----------
def s7():
    css = """.big{width:150px;height:143px;margin-top:70px}.url{font-size:78px;font-weight:800;letter-spacing:-.045em;line-height:1.02;margin-top:44px}
    .url span{color:var(--mute)}.what{font-size:40px;font-weight:500;margin-top:24px;letter-spacing:-.015em}
    .q{font-family:'Instrument Serif',serif;font-style:italic;font-size:70px;line-height:1.06;letter-spacing:-.01em;margin-top:auto}
    .fine{margin-top:56px}"""
    body = (head("Para testar", 7) + LOGO.replace('class="logo"', 'class="logo big"') +
            '<div class="url"><span>github.com/</span><br>emanuelmaraujo/skills</div>'
            '<p class="what">As 67 skills, o código e os três protótipos estão abertos.</p>'
            '<p class="q">Você confere se as instruções do seu agente são usadas, ou só se elas existem?</p>'
            '<p class="src fine">Slides 1–3: estudo do <b>AgentsORG/design-engineering</b> (v4.1.0, 07/11/2026).<br>'
            'Slides 4–6: observações do meu laboratório, não do estudo.<br>SONDA, MARÉ e Pulso são protótipos com marcas fictícias.</p>')
    return page("paper", body, css)


if __name__ == "__main__":
    names = sorted(sys.argv[1].split(",")) if len(sys.argv) > 1 else []
    for i, html in enumerate([s1(), s2(), s3(), s4(), s5(names), s6(), s7()], 1):
        (ROOT / f"slide-{i}.html").write_text(html, encoding="utf-8")
    print("ok")
