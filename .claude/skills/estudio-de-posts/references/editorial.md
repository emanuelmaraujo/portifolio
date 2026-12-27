# Método editorial

## Sumário
1. Tom de voz
2. Formato e estrutura do texto
3. Legenda
4. Exemplos de legendas aprovadas
5. Revisão antes de mostrar

## 1. Tom de voz

Soar como um profissional experiente conversando com um colega: direto, concreto e sem tom de palestra. Regras extras de tom ficam em `tom` no `config/perfil.json`.

**Funciona**
- Abrir com uma situação reconhecível ou uma pergunta real ("Quantos links você já mandou para você mesmo para ler depois?").
- Primeira pessoa e experiência própria quando houver ("Eu fazia isso o tempo todo.").
- Exemplo concreto antes do conceito ("Imagine que você pede: 'cria um post e agenda para amanhã'.").
- Número com fonte e com o que ele significa na prática.
- Fechar pedindo um critério, uma exceção ou uma experiência ("Que teste você exigiria antes de liberar uma skill nova pro time?"), não um sim ou não.

**Não funciona**
- Frases de efeito em sequência ("A IA copia a voz. Não copia o combinado."). Uma pode; três seguidas viram pôster.
- Tom de quem ensina de cima para baixo ("Skills dizem como fazer. RAG traz o que saber.").
- Generalizar o público quando o post é sobre uma ameaça específica (falar "para empresas" quando o foco era o perigo para todos).
- Final carregado. O começo pode ter gancho forte; o final deve ser leve.
- Promessa absoluta ("nunca mais", "100% seguro").

**Sem pose de especialista**: em notícia, relate o fato e quem disse ("segundo o aviso do Drupal", "o relatório da Serasa mostra"), sem instruções em tom de autoridade. Em tema de experiência própria, conte como relato ("fiz assim, funcionou aqui", "não é guia definitivo"). O Emanuel prefere ser visto como quem compartilha, não como dono do assunto.

**Teste rápido**: leia a frase em voz alta. Se parece slogan ou slide de palestra motivacional, reescreva como você diria numa conversa de corredor.

**Ajuste pelo peso**: no leve, todo termo técnico é explicado na mesma frase. No aprofundado, use o vocabulário técnico sem explicar o básico — a profundidade é o valor do post.

## 2. Formato e estrutura do texto

**Formato padrão: uma imagem forte + texto autoral.** A imagem para o feed e resume a tese; o texto é onde está o valor. Não force carrossel nem vídeo: use só quando a sequência ou o movimento forem a prova.

**Estrutura do texto (uma ideia por post):**
1. **Abertura** que se sustenta sozinha: uma situação, uma decisão ou um achado que qualquer pessoa da área entende. Nunca "continuando o último post". Cabe em 210 caracteres.
2. **Problema** em termos concretos.
3. **A opção que ele escolheu e por quê.**
4. **Evidência ou limite:** o número, o print, o teste, e onde ele não vale (laboratório ou produção, amostra pequena, versão do dia).
5. **O que o leitor pode aplicar** amanhã.
6. **Convite** a dividir um critério, uma exceção ou uma experiência. Sem pergunta boa, uma conclusão útil.
7. **Fonte ou registro** com link, quando houver.

Quando a pauta for notícia, a estrutura é a mesma, mas o ponto 3 vira a recomendação concreta ou o ponto de vista dele, e o post diz de onde veio o fato.

**Espinhas narrativas** (modelos em `assets/modelos/`), como ponto de partida, nunca a mesma em dois posts seguidos:
- **decisão** — situação → opções → o que escolhi e por quê → evidência → o que aplicar.
- **teste** — hipótese → como testei (laboratório, dados fictícios) → o que vi → limite → critério prático.
- **antes/depois** — baseline real → mudança concreta → prova lado a lado → critério prático.
- **bastidores** — objetivo real → o que falhou na 1ª tentativa → ajuste → resultado verificável e limite.
- **novidade com opinião** — o que aconteceu → o que muda para quem opera TI → o que eu faria → fonte.

## 3. Legenda

- **LinkedIn:** o texto pode ser denso quando há evidência; link completo (`https://…`) clicável; uma pergunta final para colegas da área.
- **Limite de linhas:** a regra geral é `tom.legenda_linhas_max` (7). Exceção só no LinkedIn, para **relato técnico com evidência própria** (algo que o Emanuel fez, testou, documentou ou decidiu): marque `<!-- excecao: relato-tecnico -->` na primeira linha da legenda e mantenha em `apuracao.md` uma tabela que liga cada número ou afirmação à evidência. Com isso, vale até 20 linhas e 1.900 caracteres, com o gancho na primeira linha em até 210 caracteres. Notícia, alerta e post leve não usam a exceção. O `checar_legenda.py` confere a marca e a tabela.
- **Linhas curtas e respiro:** parágrafos de 1 a 3 frases, com linha em branco entre eles; lista só quando o conteúdo for lista (três estados, três passos).
- **Sem @ e sem # no meio do texto**; hashtags, se houver, só na última linha (`≤ tom.hashtags_max`).
- **Instagram:** só se ele pedir; aí, texto mais enxuto e link como `Acesse: dominio/caminho`.

Rode `scripts/checar_legenda.py legenda.md` antes de mostrar.

## 4. Exemplos de legendas aprovadas

**Leve — explicador (agentes de IA)**
> Se você ainda não sabe como um agente de IA funciona na prática, essa animação mostra o passo a passo.
> Imagine que você pede: "cria um post sobre golpes e agenda para amanhã".
> O agente pega as instruções certas para aquela tarefa (é a skill). Se precisar de informação, consulta os seus arquivos antes de responder (RAG).
> Para executar, usa as ferramentas que você já tem (MCP). E segue as etapas até entregar (workflow).
> Foi assim que este próprio post foi feito.

**Leve — novidade (relatório de segurança)**
> Saiu o maior relatório de vazamentos de dados do mundo, e uma coisa me chamou atenção: pela primeira vez em 19 anos, a principal porta de entrada dos ataques não é mais a senha roubada. É o sistema desatualizado.
> E com a IA, o tempo entre uma falha aparecer e alguém explorar caiu de meses para horas.
> Separei no vídeo os pontos que mais mudam o nosso dia a dia.
> Quantas atualizações estão esperando aí no seu celular agora?

**Leve — golpes com IA (versão curta, só os novos perigos)**
> Por muito tempo, dava para reconhecer um golpe pelos erros de português. Isso ficou para trás.
> Com a IA, a mensagem chega sem erro nenhum. A voz no áudio é igual à do seu filho. O rosto na videochamada é o do seu chefe.
> E muitos golpistas nem pedem nada no começo. Primeiro ganham a sua confiança. O pedido vem depois.
> Você já recebeu alguma mensagem assim?

**Bastidores (divulgação de projeto próprio)**
> Quantas estrelas você já deu no GitHub para "ver depois"? Quantos links mandou para você mesmo?
> Eu fazia isso o tempo todo. E na hora que precisava, não achava nada.
> Por isso montei o Radar: um lugar só com os principais projetos, repositórios, skills e referências — de IA e segurança a design e motion.
> Sem precisar salvar nem controlar. É só entrar e localizar. Aberto e gratuito.

Esses exemplos são da fase de posts diários curtos: servem para tom de voz, não de tamanho. No formato atual, o texto segue a estrutura da seção 2. Para o técnico, troque a situação do dia a dia por uma situação técnica ("Seu agente lê um PDF e, de repente, manda um e-mail que ninguém pediu."), com uma pergunta final técnica ("Vocês exigem confirmação humana para ações de escrita dos agentes?").

## 5. Revisão antes de mostrar

- [ ] Responde: para quem é, que problema resolve, o que só ele acrescenta, qual evidência sustenta. Não sairia igual no perfil de qualquer pessoa.
- [ ] Primeira frase entendida por quem está começando na área; profundidade no exemplo.
- [ ] Cada número do texto e da imagem está na tabela de evidências de `apuracao.md`; laboratório, produção, hipótese e resultado separados; amostra declarada.
- [ ] Nada da cooperativa: dado, tela, nome interno ou incidente.
- [ ] Convite pede critério, exceção ou experiência; não é sim ou não e não faz ninguém expor a empresa.
- [ ] Imagem legível a 360 px, gate sem P0 nem P1, e diz a tese sem depender do texto.
- [ ] `checar_legenda.py` sem erros e texto lido em voz alta sem frase de pôster.
