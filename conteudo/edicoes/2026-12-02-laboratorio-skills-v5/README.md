# Edição 2026-12-02 — Laboratório de Agent Skills (V5.1 · Revisão Pré-Merge)

> **Status:** revisão integrada no repositório — **NÃO publicado nas redes sociais** e **NÃO agendado no Buffer**.

## Peças produzidas

1. **Antes/Depois visual-first (`01-antes-depois-mobile-pulso.html` → `public/midia/2026-12-02-antes-depois-mobile-pulso.png`):**
   - Comparação visual direta entre capturas reais equivalentes de 390 px do Pulso V3 (com lupa ampliando `"Pressione x para selecionar linha"` numa tela de toque) e do Pulso V4 (cards táteis sem atalhos de teclado), usando a marca oficial `A` escalonada de `config/perfil.json`.
   - Legendas validadas (`checar_legenda.py`): `legenda-01-antes-depois-linkedin.md` e `legenda-01-antes-depois-instagram.md`.

2. **Carrossel técnico de 5 slides (`02-carrossel-01..05.html` → `02-carrossel-linkedin.pdf` + `public/midia/2026-12-02-carrossel-skills-v5.pdf`):**
   - Dados exatos do `REPORT.md` do `AgentsORG/design-engineering`: 219 execuções totais (13 braços, Claude Opus); comparação principal `full` **91,4% (55 runs, ~US$ 0,34, 63,1 s)** vs. `none` **86,8% (55 runs, ~US$ 0,11, 29,3 s)** → custo ~3,1×, tempo ~2,15× e diferença nas regras determinísticas de código (`+4,6 pp`, IC 95% `-1,9..+11,1 pp`, MDD `9,2 pp`) dentro da faixa de ruído.
   - Deixa explícito que o benchmark avaliou regras determinísticas de código (`must_match`/`must_not_match` em 23 fixtures), **não avaliou diretamente a qualidade visual final renderizada**, e separa claramente a fonte externa dos 4 aprendizados próprios.
   - Legenda validada (`checar_legenda.py`): `legenda-02-carrossel-linkedin.md`.

3. **Filme de lançamento open source ao vivo (`public/midia/2026-12-02-demo-skills-open-source.mp4`):**
   - **Especificação verificada por ferramenta (`ffprobe` + `ffmpeg -v error -xerror` + `ebur128`):** `1080×1350`, `30 fps`, `15,0 s`, H.264 High `yuv420p` + AAC estéreo `48 kHz` `192 kbps`, loudness integrado **`-14,1 LUFS`** e true peak **`-2,9 dBFS`**.
   - **Conteúdo real ao vivo no Chromium:** abertura cinética com a marca oficial `A` de `config/perfil.json` (quadro de capa seguro para `thumbnailOffset: 1000`), `SONDA M1` trocando cena/polar e arrastando ganho ao vivo, `MARÉ` comprimindo ao vivo + split vetorial `SERRANA` (0 `<text>`), `Pulso V4` em React alternando dark mode, seleção em lote, diagrama de fluxo e morph espacial para mobile 390 px, e encerramento calmo em `github.com/emanuelmaraujo/skills`.
   - Legenda validada (`checar_legenda.py`): `legenda-03-demo-open-source.md`.

## Disponibilidade de mídia e `.gitignore`

- Por regra do `.gitignore` (`conteudo/edicoes/**/*.{mp4,gif,jpg,png}`), as cópias de trabalho dentro de `conteudo/edicoes/` **não são versionadas** e existem apenas localmente.
- Para garantir acesso e reprodutibilidade após um checkout limpo e merge (seguindo o padrão oficial do repositório em `config/perfil.json` → `hospedagem.pasta`), as entregas finais verificadas foram versionadas em `public/midia/`:
  - `public/midia/2026-12-02-demo-skills-open-source.mp4`
  - `public/midia/2026-12-02-antes-depois-mobile-pulso.png`
  - `public/midia/2026-12-02-carrossel-skills-v5.pdf`
- **Revisão humana pendente:** o arquivo MP4 foi decodificado (`ffmpeg -xerror`), medido (`ebur128`) e inspecionado visualmente em quadros intermediários pelo modelo; a **audição humana da trilha sintetizada** e a aprovação final para eventual publicação social continuam pendentes.
