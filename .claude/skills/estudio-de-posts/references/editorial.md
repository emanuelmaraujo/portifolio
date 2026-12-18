# Método editorial

## Sumário
1. Tom de voz
2. Estrutura do roteiro e formatos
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
- Fechar com uma pergunta simples, que alguém consiga responder em uma linha.

**Não funciona**
- Frases de efeito em sequência ("A IA copia a voz. Não copia o combinado."). Uma pode; três seguidas viram pôster.
- Tom de quem ensina de cima para baixo ("Skills dizem como fazer. RAG traz o que saber.").
- Generalizar o público quando o post é sobre uma ameaça específica (falar "para empresas" quando o foco era o perigo para todos).
- Final carregado. O começo pode ter gancho forte; o final deve ser leve.
- Promessa absoluta ("nunca mais", "100% seguro").

**Sem pose de especialista**: em notícia, relate o fato e quem disse ("segundo o aviso do Drupal", "o relatório da Serasa mostra"), sem instruções em tom de autoridade. Em tema de experiência própria, conte como relato ("fiz assim, funcionou aqui", "não é guia definitivo"). O Emanuel prefere ser visto como quem compartilha, não como dono do assunto.

**Teste rápido**: leia a frase em voz alta. Se parece slogan ou slide de palestra motivacional, reescreva como você diria numa conversa de corredor.

**Ajuste pelo peso**: no leve, todo termo técnico é explicado na mesma frase. No aprofundado, use o vocabulário técnico sem explicar o básico — a profundidade é o valor do post.

## 2. Escolha de formato e estrutura

Escolha o formato que comunica melhor a ideia — **não force tudo em vídeo de 5–10 slides**:
- **Peça estática / comparação antes-depois:** 1 imagem forte com tese imediata ou prova lado a lado + contexto objetivo na legenda.
- **Carrossel técnico (4–7 telas, 4:5):** uma ideia por tela, na ordem que o material pede: palpite e resposta, linha do tempo, investigação, teste, objeto que muda a cada tela. No LinkedIn vai como vídeo com os slides em sequência; no Instagram, como carrossel de MP4. Nunca PDF.
- **Diagrama / infográfico editorial:** conclusão no topo + fluxo limpo e legível em celular.
- **Demo real de projeto / motion autoral:** abra já no movimento ou resultado real (sem introdução longa) e termine com o link/repositório verificável.
- **Vídeo rápido (`estudio.py`):** 5–7 cenas (~30–40 s) no leve ou 8–10 cenas (~50–70 s) no aprofundado, com abertura `capa_reel` legível no grid quando publicado via Buffer.

Entregue o roteiro/esboço como uma tabela curta antes de produzir quando o pedido for aberto:

| # | Papel | Manchete / Texto | Visual / Prova |
|---|---|---|---|

**Espinhas narrativas** (modelos em `assets/modelos/`). São pontos de partida para os dias de cadência, não a forma padrão; não use a mesma em dois posts seguidos:
- **novidade** — o que aconteceu → por que importa → como funciona → o que o dado não diz → o que fazer.
- **explicador** — problema → conceito com analogia → como funciona → o que fazer.
- **comparativo / antes-depois** — dilema ou baseline real → mudança concreta → prova lado a lado → critério prático.
- **estudo de caso / bastidores** — objetivo real → o que falhou na 1ª tentativa → ajuste técnico → resultado verificável e limite.
- **lançamento open source** — problema real → demonstração visual imediata → quickstart/como testar → convite aberto a feedback.

## 3. Legenda e adaptação por canal

Adapte sempre que elevar o resultado (evite copiar e colar texto idêntico sem ajustar contexto):
- **LinkedIn:** pode carregar 1–2 parágrafos mais densos de bastidor técnico, link completo (`https://…`) clicável e uma pergunta final direta para colegas da área.
- **Instagram:** texto mais enxuto e escaneável (até `tom.legenda_linhas_max` linhas quando possível), referência de link sem URL longa (`Acesse: emanuelaraujo.com.br/…` ou `github.com/emanuelmaraujo/skills`) e foco no impacto visual da peça/carrossel.
- **Limite de linhas:** a regra geral é `tom.legenda_linhas_max` (7). Exceção só no LinkedIn, para **relato técnico com evidência própria** (algo que o Emanuel fez, testou, documentou ou decidiu): marque `<!-- excecao: relato-tecnico -->` na primeira linha da legenda e mantenha em `apuracao.md` uma tabela que liga cada número ou afirmação à evidência. Com isso, vale até 20 linhas e 1.900 caracteres, com o gancho na primeira linha em até 210 caracteres. Notícia, alerta e post leve não usam a exceção. O `checar_legenda.py` confere a marca e a tabela.

Um esqueleto possível, quando não houver forma melhor. A legenda não repete o slide: ela conta o que não coube (o bastidor, a dúvida, a fonte). Varie a abertura e nem sempre termine em pergunta:
```
<situação, prova ou pergunta reconhecível>
<o que o post mostra — 1 a 2 frases concretas, com dado ou aprendizado real>
<convite proporcional (ver o carrossel, testar o repo ou comentar)>
<pergunta final leve>
<Fontes / Repo: …>
#Hashtag1 #Hashtag2 #Hashtag3
```
- **Sem @ e sem # no meio do texto** (evita menções/hashtags acidentais no Instagram); hashtags apenas na última linha (`≤ tom.hashtags_max`).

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

Para o aprofundado, mantenha o mesmo esqueleto e troque a situação do dia a dia por uma situação técnica ("Seu agente lê um PDF e, de repente, manda um e-mail que ninguém pediu."), com uma pergunta final técnica ("Vocês exigem confirmação humana para ações de escrita dos agentes?").

## 5. Revisão antes de mostrar

- [ ] Peso declarado e coerente (vocabulário e profundidade batem com leve/aprofundado).
- [ ] Fatos e números conferidos em fontes confiáveis e relevantes, com link em `apuracao.md`; nada inventado; exemplos ilustrativos parecem exemplos.
- [ ] Termina em algo útil: uma ação, um critério técnico ou um entendimento claro.
- [ ] Folha de revisão sem texto sobreposto, cortado ou vão vazio; capa legível em miniatura; sem avisos do `capture.cjs`.
- [ ] `checar_legenda.py` sem erros e legenda lida em voz alta sem frase de pôster.
