# Identidade visual e sistema editorial flexível (Emanuel Araújo)

A identidade aprovada (cores, fontes, marca `A` escalonada e assinatura) vem de `config/perfil.json` → `marca`. **Preserve os pilares de reconhecimento** — contraste entre carvão (`#0e0e0e`) e papel quente (`#ece6dc` / `#f3eee6`), acento laranja racionado (`#ff5a1f` / `#c93e0c` em fundo claro), repertório tipográfico com `Inter` (limpa/editorial/dados), `IBM Plex Mono` (código/métricas) e `Instrument Serif` (pausa editorial pontual) e o símbolo geométrico em degraus — **sem aprisionar toda publicação ou todo slide na fórmula repetitiva de manchete em `Instrument Serif` itálico + palavra laranja**. Deixe a peça respirar com gráficos de dados limpos, grandes provas visuais reais e composições variadas conforme a ideia.

## 0. Objetividade e cor por significado (pedido de 09/12, vale sobre o resto deste arquivo)

O princípio é **objetividade e fácil compreensão**, não um estilo fixo. O carrossel de referência (isca → armadilha → estrago → como se proteger) é exemplo do resultado esperado, não molde: o visual continua variando de peça para peça (famílias abaixo, ilustração, foto de tela, diagrama, tipografia).

- **Teste dos 3 segundos:** cada slide é entendido numa olhada. Uma ideia por slide, título curto e grande, poucas linhas de apoio, um elemento visual que explica a ideia. Nada de listas longas, tabelas ou logs densos no slide.
- **A complexidade fica na legenda.** Mecanismo, contexto, fontes e detalhes técnicos vão no texto do post; o slide só leva o essencial. O último slide pode trazer o "o que fazer" com nomes reais de serviço ou regra, de forma enxuta.
- **Paleta livre por assunto.** As cores da marca não são obrigatórias; só a **logo** é fixa (o `animar.cjs` injeta). Escolha a cor pelo significado quando ajudar: vermelho para ataque/golpe, azul ou verde para proteção, âmbar para alerta, roxo para IA. Uma cor dominante por peça.
- **Sequência que conta uma história** quando for carrossel (ex.: o que aconteceu → como funciona → o impacto → o que fazer), com transição clara entre slides.
- **Ilustração em vetor primeiro.** Desenhe em SVG (figuras chapadas, ícones, cenas simples) sempre que possível. Quando o vetor não der conta, pode gerar ilustração com IA mesmo gastando créditos (autorizado em 09/12), mantendo o estilo coerente na peça.

## 1. Famílias Editoriais (Variação com Coerência)

Escolha a família visual que amplifica o assunto, alternando polaridade (escuro vs. papel claro), escala e densidade para que o feed nunca vire repetição mecânica:

| Família editorial | Polaridade / Composição | Melhor uso |
| --- | --- | --- |
| **Impacto objetivo** | Fundo escuro ou sólido, cor do tema, título gigante por slide, ilustração chapada grande, 2–3 linhas de apoio | Golpes, incidentes, ataques, alertas e qualquer assunto para público amplo |
| **Editorial tipográfico** | Papel claro `#ece6dc` ou carvão `#0e0e0e`, manchete monumental em `Instrument Serif` + contraste seco em `Inter`, espaço negativo generoso | Teses fortes, aprendizados de engenharia, provocações técnicas, lançamentos |
| **Antes & Depois / Estudo de caso** | Split assimétrico ou comparativo lado a lado com provas visuais reais (UI, logo, código, render), rótulos enxutos e diferença concreta | Evolução das Agent Skills, redesigns, refatorações, otimizações reais |
| **Diagrama & Arquitetura** | Fundo calmo (`#0e0e0e` ou `#f3eee6`), diagrama HTML+SVG ortogonal limpo (`editorial-diagram-design`) com 1 acento `#ff5a1f` no gargalo/caminho crítico | Fluxos de agentes, infraestrutura, segurança, arquitetura de sistemas |
| **Demo de software / projeto real** | Captura real de tela, navegador ou interação gravada em alta nitidez ocupando o protagonismo, com tipografia econômica em espaço planejado | Projetos próprios (`Radar`, `skills`, portfólio), demos de frontend e motion |
| **Carrossel narrativo (4:5)** | Alterna slides densos (código/prova) e slides de respiro (frase/virada), variando fundo escuro e claro — sem numeração gigante nem moldura fixa | Guias práticos, bastidores de projeto, comparativos técnicos |
| **Motion / Reel autoral** | Movimento nascido da ideia (morphing, demo viva, ritmo editorial) ou motor rápido `estudio.py` quando a prioridade for cadência diária | Explicadores animados, demos de interação, anúncios curtos |

## 2. Regras de Ouro de Leitura e Acabamento

- **Proporções principais:** **1080 × 1350 (4:5)** atende LinkedIn (imagem/documento/vídeo) e feed do Instagram; **1080 × 1920 (9:16)** para Stories/Reels verticais quando o conteúdo pedir tela cheia.
- **Legibilidade real em celular (~360 px):** em canvas de 1080 px, evite corpo abaixo de ~34–38 px; manchetes funcionam bem entre 84–140 px conforme a largura da linha. Se não couber, corte texto ou divida o slide — nunca encolha até virar nota de rodapé.
- **Racionamento do `#ff5a1f`:** use o laranja para o ponto focal (palavra-chave, dado decisivo, acento gráfico ou marca). Em texto pequeno sobre papel claro (`#ece6dc`), lembre-se de que `#ff5a1f` tem contraste insuficiente para corpo miúdo — use `#c93e0c` (ou `#0e0e0e`) para texto funcional pequeno e reserve `#ff5a1f` para display grande, fundos escuros ou detalhes gráficos.
- **Grade do perfil (Instagram):** garanta que o elemento principal da capa sobreviva ao recorte central (~80–1000 px na horizontal) sem mutilar a manchete.

## 3. Referência do Motor Rápido (`estudio.py`, quando escolhido)

Quando o formato escolhido for o vídeo rápido padronizado em `cenas.py`:
- Use sempre as constantes geradas a partir de `config/perfil.json` (`FUNDO`, `TEXTO`, `DESTAQUE`, `CARD`, `BORDA`, `APOIO`, `CLARO`).
- Em vídeo/Reel publicado via Buffer (que não aceita capa externa), mantenha um quadro inicial legível (`capa_reel` ou abertura limpa) compatível com `thumbnailOffset: 1000`.
- Evite as armadilhas clássicas do motor (`class` duplicado com `kf`, título de 3 linhas invadindo o bloco seguinte, chips apertados com menos de 46 px de passo).
- **Intercalar formatos e variar o modelo (pedido do Emanuel, 04/12):** alterne carrossel animado e página única de um post para o outro (veja o formato do último no `historico.md`), e a cada peça use um **modelo visual novo** (composição, polaridade, tipo de prova: fluxo, números grandes, lista, comparação, tela recriada, terminal), sem repetir o layout do post anterior. Página única sai **de preferência em GIF** no LinkedIn (o carrossel do falso protesto, 04/12, foi aprovado como referência de carrossel).
- **Áudio (pedido do Emanuel, 04/12; sons trocados em 09/12):** todo MP4 sai com som. Nada de bip ou zumbido sintético, que soa como áudio de IA. O `animar.cjs` usa trilhas e efeitos livres (CC0) de `assets/sons/` (créditos em `assets/sons/CREDITOS.md`): trilha contínua entre os slides e só uma transição suave na entrada de cada slide. Outros efeitos (`clique`, `toque-suave`, `alerta`) só quando fizerem sentido, marcando `data-som` no elemento. `--trilha <nome>` escolhe a trilha, `--sem-efeitos` deixa só a música e `--mudo` desliga. Para novos sons, baixe apenas de fonte com licença livre (CC0 de preferência), registre em `CREDITOS.md` e normalize a trilha em -20 LUFS. Confira o resultado com `ffmpeg -af ebur128` (-16 LUFS). GIF não tem som; no LinkedIn a página única vai em GIF (preferência dele) e o som fica no Reel do Instagram e nos MP4 dos carrosséis.
- **Peças animadas (pedido do Emanuel, 03/12):** carrosséis e peças de uma página saem **animados**, com entrada própria de cada elemento (título, prova, carimbo, lista), nunca slideshow com fade.
  - **Uma página:** LinkedIn em **GIF** (720 px, `--gif`); Instagram em **MP4 4:5 como Reel**, porque o Instagram não aceita GIF. Capa limpa (título legível) já em 1 s para `thumbnailOffset: 1000`.
  - **Carrossel:** cada slide animado. Instagram: carrossel com um MP4 curto por slide (se o Buffer recusar vídeo no carrossel, use os JPG do quadro final). LinkedIn: um MP4 4:5 com os slides animados em sequência. **Não usar PDF** (pedido do Emanuel, 03/12).
  - **Logo obrigatória:** toda peça leva a logo do perfil no canto superior direito. O `animar.cjs` injeta sozinho a partir de `config/perfil.json` (cor clara em fundo escuro, escura em fundo claro); use `data-sem-logo` no slide só se ele pedir.
  - Mestre em HTML com `data-in` (segundo de entrada) e `data-fx` (`up`, `left`, `fade`, `scale`, `grow`) nos elementos e `data-dur` em cada `section.slide`; renderize com `node scripts/animar.cjs <mestre> <saida> <prefixo> [--sequencia] [--gif]`, que gera PNG final, MP4 por slide, GIF opcional e o MP4 em sequência para o LinkedIn. Na capa do carrossel, deixe o título já visível no primeiro quadro (é a miniatura do Instagram). Alternativa manual: função `setT(t)` que define o estado de cada elemento no tempo t; renderize quadro a quadro com Playwright (15 qps) e monte MP4 (libx264, CRF 24) e GIF (ffmpeg palettegen) a partir dos mesmos quadros. Inspecione vários quadros intermediários a 360 px.

## 4. Evolução da Marca (Governança)

A logo e a assinatura em `config/perfil.json` continuam fixas; mudar a logo exige aprovação. A paleta das peças é livre por assunto (seção 0); as cores do perfil são só um ponto de partida.
