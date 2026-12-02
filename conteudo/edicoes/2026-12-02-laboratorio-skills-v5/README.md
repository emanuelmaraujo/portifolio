# Edição 2026-12-02 — Laboratório de Agent Skills (V5.1 · Rascunho de Aprovação)

> **Status:** rascunho local para revisão do Emanuel — **NÃO publicado**, **NÃO agendado no Buffer** e **sem deploy automático**.

Peças reformuladas na V5.1 com integração real à biblioteca central (`config/skills-ref.json`), rigor factual nos dados do `AgentsORG/design-engineering` e captura real ao vivo no navegador com áudio sincronizado:

1. **Antes/Depois visual-first (`01-antes-depois-mobile-pulso.html` → `01-antes-depois-mobile-pulso.png`):**
   - Comparação visual direta entre capturas reais equivalentes de 390 px do Pulso V3 (com lupa destacando `"Pressione x para selecionar linha"` numa tela de toque) e do Pulso V4 (cards táteis sem atalhos de teclado).
   - Legendas adaptadas e validadas (`checar_legenda.py`): `legenda-01-antes-depois-linkedin.md` e `legenda-01-antes-depois-instagram.md`.

2. **Carrossel técnico de 5 slides (`02-carrossel-01..05.html` → `02-carrossel-linkedin.pdf`):**
   - Dados exatos do `REPORT.md` do `AgentsORG/design-engineering`: 219 execuções totais (13 braços); `full` **91,4% (55 runs, ~US$ 0,34, 63,1 s)** vs. `none` **86,8% (55 runs, ~US$ 0,11, 29,3 s)** → custo ~3,1×, tempo ~2,15× e diferença de nota (+4,6 pp, IC 95% `-1,9..+11,1 pp`, MDD `9,2 pp`) dentro da faixa de ruído.
   - Separa claramente fonte externa dos 4 aprendizados do nosso laboratório, alternando gráfico de dados, arquitetura, provas reais (Bienal + SERRANA) e fechamento limpo.
   - Legenda validada (`checar_legenda.py`): `legenda-02-carrossel-linkedin.md`.

3. **Filme de lançamento open source ao vivo (`03-demo-skills-open-source.mp4` + `03-demo-capa.png` + `03-demo-sheet.png`):**
   - **Especificação verificada (`ffprobe` + `ffmpeg -xerror` + `ebur128`):** `1080×1350`, `30 fps`, `15,0 s`, H.264 High `yuv420p` + AAC estéreo `48 kHz` `192 kbps`, loudness integrado **`-14,1 LUFS`** e true peak **`-2,9 dBFS`**.
   - **Conteúdo real ao vivo no Chromium:** abertura cinética com quadro de capa seguro para `thumbnailOffset: 1000`, `SONDA M1` trocando cena/polar e arrastando ganho ao vivo, `MARÉ` comprimindo ao vivo + split vetorial `SERRANA` (0 `<text>`), `Pulso V4` em React alternando dark mode, seleção em lote, diagrama de fluxo e morph espacial para mobile 390 px, seguido de encerramento calmo em `github.com/emanuelmaraujo/skills`.
   - Legenda validada (`checar_legenda.py`): `legenda-03-demo-open-source.md`.
   - *Nota honesta de verificação:* fluxos, decodificação e loudness foram medidos por ferramenta (`ffprobe`/`ffmpeg`/`ebur128`) e 11 quadros intermediários foram inspecionados visualmente pelo modelo; a audição subjetiva final da trilha sintetizada deve ser validada pelo Emanuel antes de publicar.
