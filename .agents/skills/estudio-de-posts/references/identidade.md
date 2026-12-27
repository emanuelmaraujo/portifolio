# Identidade visual e sistema editorial flexível (Emanuel Araújo)

A identidade aprovada (cores, fontes, marca `A` escalonada e assinatura) vem de `config/perfil.json` → `marca`. **Três camadas, para não confundir consistência com repetição:** (1) *fixo*: a logo, a voz e o compromisso com fato e fonte; (2) *preferido*: a paleta e as fontes abaixo, ponto de partida que a ideia pode abandonar com motivo; (3) *sempre novo*: composição, objeto, meio e sequência. O repertório preferido é o contraste entre carvão (`#0e0e0e`) e papel quente (`#ece6dc` / `#f3eee6`), acento laranja racionado (`#ff5a1f` / `#c93e0c` em fundo claro), repertório tipográfico com `Inter` (limpa/editorial/dados), `IBM Plex Mono` (código/métricas) e `Instrument Serif` (pausa editorial pontual) e o símbolo geométrico em degraus — **sem aprisionar toda publicação ou todo slide na fórmula repetitiva de manchete em `Instrument Serif` itálico + palavra laranja**. Deixe a peça respirar com gráficos de dados limpos, grandes provas visuais reais e composições variadas conforme a ideia.

## 0. Padrão de qualidade: objetivo, claro e marcante (vale sobre o resto deste arquivo)

Isto descreve o resultado esperado, não uma receita. Decida composição, tipografia, cor e ritmo pela ideia de cada peça.

**Formato padrão (27/12): uma peça só.** Uma imagem 1080×1350, estática ou GIF, que para o feed e diz a tese em uma olhada. O texto do post faz o resto. Carrossel e vídeo só quando a sequência for a prova.

**O que se espera de uma boa peça**
- **Entendida numa olhada.** Quem rola o feed capta a mensagem antes de decidir ler. A peça sustenta uma ideia, e o visual ajuda a explicá-la em vez de enfeitar.
- **Para no feed.** Tem contraste, hierarquia evidente e um elemento visual protagonista. Não parece template e não repete a cara do post anterior.
- **Impacto com prova.** O protagonista é a evidência (print sanitizado, antes/depois, número com forma própria, checklist), não uma ilustração genérica. Se for carrossel, cada tela leva à próxima e a última entrega algo que a pessoa pode fazer.
- **Útil de verdade.** A ação final é concreta (serviço, caminho, regra real), não um conselho genérico.
- **Cor com significado.** A cor serve ao assunto e à emoção da peça (perigo, proteção, alerta, tecnologia), sem obrigação de usar a paleta da marca. A logo do perfil é a única constante.
- **Imagem que carrega a ideia.** Antes de desenhar, procure matéria: tela real, foto própria, objeto do caso, acervo de museu em CC0 com licença registrada. O vetor chapado é uma opção entre outras, não o padrão. Evite o atalho do assunto (hacker de capuz, cadeado, robô). Imagem gerada por IA só quando elevar o resultado, e identificada se puder passar por real.

**Onde fica a profundidade**
A imagem comunica; o texto explica. Contexto, mecanismo, decisão, limite e fontes vão para o texto do post, que é a parte interessante.

**Sinais de que ainda não está bom**
Slide que precisa ser lido duas vezes, parede de texto, várias ideias disputando atenção, ilustração decorativa que não explica nada, visual igual ao último post, ação final vaga.

## 1. Famílias Editoriais (Variação com Coerência)

Escolha a família visual que amplifica o assunto, alternando polaridade (escuro vs. papel claro), escala e densidade para que o feed nunca vire repetição mecânica:

| Família editorial | Polaridade / Composição | Melhor uso |
| --- | --- | --- |
| **Impacto objetivo** | Fundo sólido, cor do tema, título dominante por slide, ilustração grande, pouco texto de apoio | Golpes, incidentes, ataques, alertas e qualquer assunto para público amplo |
| **Editorial tipográfico** | Papel claro `#ece6dc` ou carvão `#0e0e0e`, manchete monumental em `Instrument Serif` + contraste seco em `Inter`, espaço negativo generoso | Teses fortes, aprendizados de engenharia, provocações técnicas, lançamentos |
| **Antes & Depois / Estudo de caso** | Split assimétrico ou comparativo lado a lado com provas visuais reais (UI, logo, código, render), rótulos enxutos e diferença concreta | Evolução das Agent Skills, redesigns, refatorações, otimizações reais |
| **Diagrama & Arquitetura** | Fundo calmo (`#0e0e0e` ou `#f3eee6`), diagrama HTML+SVG ortogonal limpo (`editorial-diagram-design`) com 1 acento `#ff5a1f` no gargalo/caminho crítico | Fluxos de agentes, infraestrutura, segurança, arquitetura de sistemas |
| **Demo de software / projeto real** | Captura real de tela, navegador ou interação gravada em alta nitidez ocupando o protagonismo, com tipografia econômica em espaço planejado | Projetos próprios (`Radar`, `skills`, portfólio), demos de frontend e motion |
| **Carrossel narrativo (4:5)** | Alterna slides densos (código/prova) e slides de respiro (frase/virada), variando fundo escuro e claro — sem numeração gigante nem moldura fixa | Guias práticos, bastidores de projeto, comparativos técnicos |
| **Motion / Reel autoral** | Movimento nascido da ideia (morphing, demo viva, ritmo editorial) ou motor rápido `estudio.py` quando a prioridade for cadência diária | Explicadores animados, demos de interação, anúncios curtos |

## 2. Regras de Ouro de Leitura e Acabamento

- **Proporção:** **1080 × 1350 (4:5)**, que ocupa mais espaço no feed do LinkedIn.
- **Legibilidade real em celular (~360 px):** em canvas de 1080 px, corpo de 32 px no mínimo (34–38 px é mais confortável); manchetes funcionam bem entre 84–140 px conforme a largura da linha. Se não couber, corte texto ou divida o slide — nunca encolha até virar nota de rodapé.
- **Racionamento do `#ff5a1f`:** use o laranja para o ponto focal (palavra-chave, dado decisivo, acento gráfico ou marca). Em texto pequeno sobre papel claro (`#ece6dc`), lembre-se de que `#ff5a1f` tem contraste insuficiente para corpo miúdo — use `#c93e0c` (ou `#0e0e0e`) para texto funcional pequeno e reserve `#ff5a1f` para display grande, fundos escuros ou detalhes gráficos.
- **Miniatura no feed:** o elemento principal e a manchete precisam ser lidos na prévia reduzida do LinkedIn, sem depender de texto miúdo.

## 3. Referência do Motor Rápido (`estudio.py`, quando escolhido)

Quando o formato escolhido for o vídeo rápido padronizado em `cenas.py`:
- Use sempre as constantes geradas a partir de `config/perfil.json` (`FUNDO`, `TEXTO`, `DESTAQUE`, `CARD`, `BORDA`, `APOIO`, `CLARO`).
- Em vídeo/Reel publicado via Buffer (que não aceita capa externa), mantenha um quadro inicial legível (`capa_reel` ou abertura limpa) compatível com `thumbnailOffset: 1000`.
- Evite as armadilhas clássicas do motor (`class` duplicado com `kf`, título de 3 linhas invadindo o bloco seguinte, chips apertados com menos de 46 px de passo).
- **Variar o modelo:** a cada peça, composição, polaridade e tipo de prova novos (fluxo, número grande, lista, comparação, tela recriada, terminal), sem repetir o layout do post anterior.
- **Estática ou GIF (27/12):** a peça padrão é uma imagem só. Estática por padrão; GIF (720 px, `animar.cjs --gif`) quando o movimento mostrar algo. O quadro final é o que fica na tela e precisa funcionar sozinho. Movimento autoral, nunca fade de slideshow.
- **Áudio: sem som (09/12).** Vídeo, quando houver, sai mudo. `--com-som` (trilha CC0 de `assets/sons/`) só se ele pedir.
- **Carrossel (exceção):** quando a sequência for a prova, LinkedIn recebe um MP4 4:5 com os slides em sequência (`--sequencia`) ou imagens estáticas. **Nunca PDF.**
- **Logo obrigatória:** toda peça leva a logo do perfil no canto superior direito. O `animar.cjs` injeta sozinho a partir de `config/perfil.json`; use `data-sem-logo` só se ele pedir.
- **Mestre em HTML:** `data-in` (segundo de entrada) e `data-fx` (`up`, `left`, `fade`, `scale`, `grow`) nos elementos, `data-dur` em cada `section.slide`; `node scripts/animar.cjs <mestre> <saida> <prefixo> [--gif|--sequencia]` gera o PNG final, o GIF e o MP4. Para estática pura, use o PNG final. Inspecione quadros intermediários a 360 px quando houver movimento.

## 3.1 Armadilhas de produção que já custaram retrabalho

- **Gate não medido:** em container novo, o `visual_gate.py` sai com código 2 ("no browser could open the master") até rodar `pip install playwright`. O navegador já está em `/opt/pw-browsers`. Saída 2 nunca é aprovação.
- **Animação que depende de `t` precisa congelar** antes do fim (ex.: `tt=t<8.5?t:8.5`), senão o gate acusa P0 "exported file does not match master".
- **Símbolos fora da fonte** (✓ ✔ ✖ ·, hífen não separável `&#8209;`) caem em fonte de reserva e o gate marca P0/P1. Desenhe o ícone em SVG ou use texto simples.
- **Flex com texto solto:** num container `display:flex` com `gap`, texto e `<span>` viram itens separados e ganham espaço duplo. Envolva a frase inteira num único `<span>`.
- **Contraste em celular:** rótulo pequeno precisa de ao menos 4,5:1. Branco sobre `#e5322d` ou `#ff4d42` não passa; use `#c42620`. Cinza de apoio em fundo claro: no mínimo `#625d4c`.
- **Texto mínimo de 32 px** no canvas de 1080 px. Com 28 px o gate acusa letra pequena demais no celular.
- **`e-mail` quebrando no hífen:** use `white-space:nowrap` no termo.

## 4. Evolução da Marca (Governança)

A logo e a assinatura em `config/perfil.json` continuam fixas; mudar a logo exige aprovação. A paleta das peças é livre por assunto (seção 0); as cores do perfil são só um ponto de partida.
