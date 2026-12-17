---
name: estudio-de-posts
description: Estúdio editorial e de publicação do Emanuel Araújo para LinkedIn e Instagram — preservando sua identidade, voz, pilares técnicos, aprovação explícita, Buffer e histórico, enquanto combina múltiplos formatos (carrosséis editoriais, peças estáticas, comparações antes/depois, diagramas técnicos, demos reais de software/motion e vídeos rápidos) apoiado pela biblioteca central de Agent Skills. Use sempre que ele pedir um post, carrossel, imagem editorial, vídeo, animação ou GIF, perguntar o que postar hoje, trouxer um tema ou projeto próprio para divulgar, ou quando a tarefa agendada de conteúdo disparar.
---

# Estúdio de Posts

Sistema local de marca pessoal, editorial e publicação do Emanuel: **conhecimento técnico de verdade e resultados reais de projetos**, sem foco em gestão. Identidade aprovada, voz, horários, canais e projetos próprios ficam em `config/perfil.json` (leia no início).

> **Separação de responsabilidades e integração real:** esta skill concentra o que é **específico do Emanuel** (identidade, voz, pilares, formatos adequados ao perfil, aprovação, Buffer, hospedagem e histórico). O ofício genérico (direção de arte, carrosséis, diagramas, motion, design gráfico, lançamento) vem da biblioteca central **travada em um commit revisado**:
> - `python3 scripts/sync_biblioteca.py resolver <nível|formato>` lista os `SKILL.md` e `references/` do snapshot validado (`biblioteca/`, commit em `config/skills-lock.json`). Leia esses arquivos antes de produzir e nunca cite uma skill sem aplicá-la.
> - `status` mostra se a main da biblioteca avançou e o que mudou nos arquivos usados aqui; `travar` adota a main nova só depois de revisão; `verificar` confere a integridade.
> - Snapshot corrompido: o resolver recupera do git local (`SKILLS_REPO_PATH` → `../skills`) ou, com `--rede`, do GitHub no mesmo commit. Sem fonte, sai com código 2 e a entrega declara o que não foi aplicado. Regras genéricas nunca são duplicadas aqui.

## Regras de base

1. **Nunca publicar sem aprovação explícita** nem alterar horários/frequência aprovados sem autorização.
2. **Dois posts por dia, só no LinkedIn e voltados a engajamento (pedido de 12/12)**: **09:30 leve** e **14:30 aprofundado** (`ritmo` no perfil). Instagram só se ele pedir. Temas de serviços que o público usa todo dia (WhatsApp, Pix, Correios, ChatGPT, Microsoft 365), com texto mínimo e direto: a peça tem de ser forte, não "fraquinha" (pedido de 15/12). Post avulso: peso oposto ao último do `historico.md` (ou o peso pedido por ele).
3. **Experiência real primeiro no aprofundado**: projetos próprios (`Radar`, `emanuelmaraujo/skills`, portfólio, frontend, design engineering, agentes, segurança) relatados com evidência real; em notícia, relatar com fonte sem pose de especialista (`references/editorial.md`).
4. **Sempre dentro dos pilares** (IA, cibersegurança, infra, dev/design, projetos), inclusive no leve, **com foco em segurança**: IA e agentes entram pelo ângulo de segurança. Variar é mudar ângulo e formato, não sair do tema. **Nada raso (pedido de 04/12):** toda peça precisa de (a) uma demonstração concreta — o ataque acontecendo, a tela, o comando, o número — e (b) o que fazer hoje com nome de ferramenta ou serviço real (ex.: Registrato do BC, regra de menor privilégio). Só "não clique" e "desconfie" não bastam. **Padrão de qualidade visual:** peça objetiva, clara numa olhada e marcante no feed; a complexidade vai para a legenda (`references/identidade.md`, seção 0).
5. **Atualidade ou fundamento forte**: prefira o que está em pauta agora ou aprendizados reais dos projetos recentes (`references/pautas.md`).
6. **Fontes confiáveis e zero invenção**: confira origem e números em `apuracao.md`. Jamais invente métricas, experiências, depoimentos ou resultados.
7. **Formato nasce da ideia e do canal, intercalando carrossel animado e página única** (pedido de 04/12), com **modelo visual novo a cada post** e página única de preferência em **GIF** no LinkedIn. Escolha entre **página única objetiva**, **peça estática editorial**, **comparação visual antes/depois**, **carrossel técnico animado (MP4 em sequência no LinkedIn / MP4 por slide no Instagram; nunca PDF)**, **diagrama/infográfico**, **demo real de projeto/motion autoral** ou **vídeo rápido via `estudio.py`**. Peças saem **animadas e sem áudio** (MP4 mudo do `animar.cjs`, pedido de 09/12; regras em `references/identidade.md`), com movimento autoral e não slideshow.
8. **Adaptação LinkedIn vs. Instagram**: preserve fatos e identidade, mas adapte profundidade, legenda, ritmo e formato ao canal sempre que isso elevar o resultado (LinkedIn: profundidade técnica, discussão e link clicável; Instagram: impacto visual, leitura rápida no grid e link adaptado).

## Os dois pesos

| | Leve (09:30) | Aprofundado (14:30) |
|---|---|---|
| Para quem | Qualquer pessoa interessada em tecnologia | Quem constrói ou opera tecnologia |
| Pergunta | "O que é, o que mudou e o que isso muda para mim?" | "Como funciona por dentro, onde falha e o que aprendi na prática?" |
| Conteúdo | Exemplo concreto, analogia clara, 1–3 ações | Mecanismo, trade-offs, provas visuais reais, limitações |
| Vocabulário | Termos explicados na hora | Técnico direto, sem explicar o básico |

## Fluxo

### 0. O que os últimos posts repetiram
Leia as últimas 8 linhas de `conteudo/pecas.jsonl` antes de pensar no post. Rode `python3 biblioteca/skills/social-content-production/scripts/creative_memory.py habits <repo>/conteudo/pecas.jsonl` antes da ideia e `check` (com o rascunho da peça em JSON) antes de produzir. Se três peças seguidas usaram a mesma sequência (isca → armadilha → estrago → como se proteger), o mesmo personagem ou o mesmo meio (vetor chapado), a próxima muda pelo menos dois desses três. Repetição só vale quando é uma série com nome.

### 1. Tema & formato
- **Tema indicado por ele** → defina peso, canal e o formato que melhor prova a ideia → siga para apuração.
- **"O que posto hoje?"** → proponha **3 opções por horário** (`references/pautas.md`), de pilares diferentes e sem repetir assunto no mesmo dia:
  `Título · peso · pilar · formato sugerido · gancho (1 frase) · por que agora · fonte principal`. Recomende uma e espere escolha.

### 2. Apuração, copy e roteiro
```bash
SK=<caminho desta skill>
python3 $SK/scripts/novo_post.py <pasta-de-edicoes> "<título>" --peso aprofundado --formato novidade
```
Registre dados e links reais em `apuracao.md`. Escreva `roteiro.md` e `legenda.md` (adaptando versão LinkedIn e Instagram quando útil) seguindo `references/editorial.md`, e valide com `python3 $SK/scripts/checar_legenda.py <edicao>/legenda.md`.

### 3. Produção visual (3 níveis conforme a ambição da peça)
Consulte `references/identidade.md` para as **famílias editoriais** e `config/skills-ref.json` para os **3 níveis de produção** e o mapeamento de skills centrais (o `resolver` aceita o nome do nível ou do formato):
- **Nível 1 — Rápido diário (`cenas.py` / `estudio.py`):** use apenas quando a prioridade for cadência diária padronizada em vídeo curto:
  ```bash
  cd <edicao> && python3 cenas.py
  bash $SK/scripts/render.sh post.html . <slug> --revisao
  bash $SK/scripts/render.sh post.html . <slug>
  ```
- **Nível 2 — Editorial autoral (carrosséis, peças estáticas, antes/depois visual-first e diagramas):** produza em HTML/CSS/SVG de alta direção artística (1080×1350, renderizado animado com `scripts/animar.cjs`, que já aplica a logo) variando composição, hierarquia tipográfica, gráficos de dados e polaridade — **nunca** aprisione todos os slides no mesmo molde (`Instrument Serif` itálico + palavra laranja em card escuro/bege).
- **Nível 3 — Demo ao vivo & motion autoral:** descubra primeiro o ambiente real (`tool-intelligence.md`), grave interações reais no navegador ou use motor de motion dedicado + áudio sincronizado medido via `ebur128` (`code-driven-motion-storytelling` + `video-delivery-qa`). **Jamais entregue slideshow silencioso de PNGs estáticos com fade linear como se fosse demo de motion.** Em vídeo/Reel publicado via Buffer, garanta quadro de capa limpo para `thumbnailOffset: 1000`.
- **Inspeção visual obrigatória:** revise cada imagem/slide e — em vídeo — **múltiplos quadros intermediários e de transição** (não apenas folha de contato) em largura de celular (~360 px) antes de submeter para aprovação, distinguindo verificação automática, revisão visual do modelo e revisão humana.

- **Meça antes de mostrar:** escreva o `gate.json` e rode `python3 biblioteca/skills/visual-delivery-qa/scripts/visual_gate.py inspect gate.json` nas telas exportadas. Saída 2 significa *não medido*, nunca aprovado; um P0 aberto impede a prévia. Post leve do dia: uma revisão basta.
- **O que o verificador não vê:** logo de terceiro é mesmo da empresa citada? Texto encosta no desenho ou cruza a borda de um cartão? Alguma imagem foi esticada? O conselho está na ordem em que uma pessoa assustada precisa? Peça a outro agente que não fez a peça para responder olhando só as imagens.
- **Golpe acontecendo agora, com prints do Emanuel:** siga `references/alerta-golpe.md` (oficial e golpe rotulados, apuração sem tocar no malware, tarjas, endereço malicioso desarmado na legenda).
- **Recompensa só depois de pronta:** "comente X que eu te mando" só entra se o arquivo existe, foi aberto no celular e há quem ou o que entregue a DM. Sem isso, feche com uma pergunta ou um convite para enviar a alguém.

### 4. Aprovação
Envie a prévia visual (imagens/carrossel/GIF), as legendas (LinkedIn e Instagram), o peso, as fontes e a data/hora sugerida. Nada sai sem aprovação explícita.

### 5. Publicação
Siga `references/publicacao.md`: mídia permanente em `public/midia/` (`emanuelaraujo.com.br/midia/…`), Buffer respeitando o tipo real da peça (vídeo/Reel, GIF, carrossel de MP4/JPG ou imagem estática; sem PDF), checagem de status e duplicatas após agendar.

### 6. Histórico e aprendizado contínuo
Registre cada post em `historico.md` e uma linha em `conteudo/pecas.jsonl` (gancho, tema, estrutura, objetos, meio e convite, com `metrics` vazio). **O repositório é público:** números de alcance ficam só em `conteudo/pecas.local.jsonl`, fora do Git, e saem do Buffer quando preciso. Com menos de 8 posts e 1.000 contas alcançadas por grupo, a comparação é impressão, não aprendizado:

| Data | Título | Peso | Pilar | Formato | Canais | Alcance | Reações | Comentários |
|---|---|---|---|---|---|---|---|---|

Quando autorizado (cerca de 3–7 dias depois), colete métricas reais via Buffer (`list_posts` com `includeMetrics` / `get_aggregated_post_metrics`) e sinais de tráfego/GitHub quando disponíveis. Compare janelas equivalentes, diferencie alcance de impacto real (cliques, visitas, feedback, adoção) e priorize **aprendizado qualitativo e tendências acumuladas** em vez de conclusões estatísticas artificiais ou métricas inventadas.

## Tarefa agendada (diária)
Se os horários do dia já estiverem aprovados e agendados, não produza duplicatas: confira os agendados e ofereça o dia seguinte. Senão, escolha os dois temas do dia (leve + aprofundado, assuntos diferentes e formatos adequados) → produza as peças → hospede mídias em `public/midia/` → crie no Buffer como **rascunho** (`saveToDraft: true`), só no LinkedIn, nos horários 09:30 e 14:30 → apresente prévias, legendas e fontes para aprovação.

## Onde guardar
No repositório do portfólio: `conteudo/pauta.md`, `conteudo/historico.md`, `conteudo/edicoes/AAAA-MM-DD-slug/`.
Git: **um commit por dia direto na `main`, sem abrir PR** (mídia, edições e histórico juntos); PR só se o push na `main` for recusado, e com merge na hora. Detalhes em `references/publicacao.md`.
