# Edição 2026-12-03 — Execução criativa V5.1

> **Status:** produzido e revisado no repositório. **Não publicado e não agendado.** Nada sai sem aprovação explícita.
> Substitui, como proposta, as peças de `2026-12-02-laboratorio-skills-v5/`. As peças aprovadas antes continuam intactas em `public/midia/2026-12-02-*`.

## Peças

| # | Peça | Formato | Mídia versionada | Nível de produção |
| --- | --- | --- | --- | --- |
| 1 | Três protótipos rodando de verdade | vídeo 38,4 s, 1080×1350 | `public/midia/2026-12-03-demo-prototipos-ao-vivo.mp4` | 3 · `motion_avancado_ao_vivo` |
| 2 | A skill completa custou 3× mais | carrossel 7 slides (PDF LinkedIn) | `public/midia/2026-12-03-carrossel-custo-e-ruido.pdf` | 2 · `editorial_autoral` |
| 3 | No celular, "pressione x" não é instrução | imagem estática antes/depois | `public/midia/2026-12-03-antes-depois-toque-pulso.png` | 2 · `editorial_autoral` |

A partir desta edição, o estúdio lê a biblioteca central pelo snapshot travado em `e686ffb` (main aprovada), via `sync_biblioteca.py`.

Legendas validadas com `checar_legenda.py` (todas OK): `legenda-01-filme.md`, `legenda-02-carrossel-linkedin.md`, `legenda-03-antes-depois.md`.

## Nota de direção

**1 · Filme.** Pensado como vídeo desde o início, não como sequência de cartões.
- Uma câmera contínua percorre um quadro com os três protótipos **rodando de verdade**, gravados no Chromium com relógio virtual e eventos reais de ponteiro e toque.
- Uma linha guia os saltos entre os protótipos e muda de natureza no caminho: onda, maré, dado ortogonal e, por fim, a marca A.
- Uma lupa tira a forma de onda ao vivo do painel da SONDA.
- O número de ganho na tela vem da sonda real a cada quadro. Na legenda da MARÉ, espaçamento e inclinação seguem o valor real de tensão.
- O som é sintetizado do zero e sincronizado aos eventos registrados na captura. O filme se entende sem som, porque cada ação também aparece na tela.

**2 · Carrossel.**
- Papel = estudo externo; carvão = meu laboratório. A troca de cor marca a fronteira entre dado do estudo e observação própria.
- Cada slide tem uma visualização própria: slope chart normalizado, waffle de 219 execuções, forest plot com faixa de ruído, tiras de filme, grade de 67 skills e recortes ampliados de pixel.
- A capa promete 3 observações do laboratório, e cada uma tem seu slide (4, 5 e 6).

**3 · Antes/depois.**
- A comparação é pela mesma tarefa (marcar uma linha), na mesma viewport 390×844, com toque emulado e DPR 3, usando builds reais da V3 e da V4.
- A evidência é a protagonista: recortes ampliados e uma tabela medida no DOM (`fonte-antes-depois/probe.json`). A explicação longa ficou na legenda.

## Fatos conferidos

- **Estudo:** `AgentsORG/design-engineering`, commit `f3b5ada` ("4.1.0 … Opus 5.5 benchmark"), `bench/results/2026-11-07-opus-ablation/REPORT.md`.
  - 219 = execuções: 55 `full` + 55 `none` + 109 em 11 braços `minus-*`.
  - `full` 91,4% · US$ 0,34 · 63,1 s; `none` 86,8% · US$ 0,11 · 29,3 s.
  - Δ +4,6 pp, IC 95% −1,9…+11,1, MDD 9,2 pp, rotulado "noise". Nota por regras regex em 23 fixtures; não avaliou a interface renderizada.
- **Skills instaladas:** 56 de 67 skills da biblioteca estavam vinculadas em `~/.claude/skills` em 03/12/2026. As 11 fora: 3d-asset-preflight, brand-identity-system, commercial-image-production, editorial-diagram-design, graphic-design-production, security-audit, social-campaign-planning, social-content-production, vector-asset-production, video-delivery-qa, visual-delivery-qa.
- **Defeito de pixel:** o canvas da SONDA usava backing store 1× em telas de alta densidade. Está corrigido no repositório de skills (`docs/examples/creative-excellence-v4/challenge-b-frontend/index.html`). Os recortes do slide 6 são renderizações reais antes e depois em DPR 3.
- **Protótipos:** SONDA, MARÉ e Pulso são exemplos de laboratório com marcas fictícias, públicos em `docs/examples/` do repositório de skills.

## Especificações verificadas

- **Filme:**
  - H.264 High `yuv420p` 1080×1350, 30 fps, 38,4 s, 8,6 MB (CRF 20, SSIM 0,9968 contra os quadros-fonte).
  - AAC 48 kHz estéreo 160 kbps; −14,0 LUFS integrado, pico −2,0 dBFS.
  - `ffmpeg -xerror` sem erros.
  - Capa segura no quadro 0: o título já está visível.
- **Carrossel:** 7 páginas 1080×1350. Inter e IBM Plex Mono; Instrument Serif só na pergunta final. Nenhum elemento fora da área segura (checado no DOM). Corpo ≥ 30 px; fontes, eixos e notas ≥ 22 px em 1080.
- **Antes/depois:** 1080×1350 PNG, mesmas regras de tamanho.

## Revisão

- **Automática:** decodificação, loudness, SSIM, overflow de DOM, checador de legendas.
- **Visual do modelo:**
  - Quadros intermediários e de transição do filme em 360 px de largura e em zoom 1:1. A sobreposição do subtítulo na abertura foi corrigida.
  - Espectrograma da trilha conferido contra os eventos; um silêncio digital de cerca de 0,5 s foi corrigido.
  - Slides e peça estática conferidos um a um.
- **Pendente (humano):** audição da trilha sintetizada e aprovação final de cada peça.

## Reprodução

- `fonte-filme/`:
  - `capture_all.py` grava os protótipos. Espera cópias em `src/` (`sonda/`, `mare/`, `pulso/` buildado com esbuild).
  - `render.py` renderiza `film.html` em quadros.
  - `synth.py` gera a trilha.
  - Quadros e capturas não são versionados.
- `fonte-carrossel/`: `build.py` gera os slides e `shoot.py` renderiza PNG e PDF. Os HTML `02-carrossel-*.html` desta pasta já trazem as imagens embutidas.
- `fonte-antes-depois/`: `cap.py` captura V3 e V4 e mede o DOM.
