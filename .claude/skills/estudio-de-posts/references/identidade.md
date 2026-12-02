# Identidade visual e sistema editorial flexível (Emanuel Araújo)

A identidade aprovada (cores, fontes, marca `A` escalonada e assinatura) vem de `config/perfil.json` → `marca`. **Preserve os pilares de reconhecimento** — contraste entre carvão (`#0e0e0e`) e papel quente (`#ece6dc` / `#f3eee6`), acento laranja racionado (`#ff5a1f` / `#c93e0c` em fundo claro), repertório tipográfico com `Inter` (limpa/editorial/dados), `IBM Plex Mono` (código/métricas) e `Instrument Serif` (pausa editorial pontual) e o símbolo geométrico em degraus — **sem aprisionar toda publicação ou todo slide na fórmula repetitiva de manchete em `Instrument Serif` itálico + palavra laranja**. Deixe a peça respirar com gráficos de dados limpos, grandes provas visuais reais e composições variadas conforme a ideia.

## 1. Famílias Editoriais (Variação com Coerência)

Escolha a família visual que amplifica o assunto, alternando polaridade (escuro vs. papel claro), escala e densidade para que o feed nunca vire repetição mecânica:

| Família editorial | Polaridade / Composição | Melhor uso |
| --- | --- | --- |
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
- **GIF x MP4:** use GIF apenas para prévia rápida de aprovação; publique sempre em MP4 (ou PDF/JPG para carrosséis e peças estáticas).

## 4. Evolução da Marca (Governança)

A identidade atual em `config/perfil.json` permanece ativa até aprovação explícita de qualquer alteração. Mudanças de paleta, logo ou fontes devem ser propostas com comparação visual lado a lado antes de editar `config/perfil.json`.
