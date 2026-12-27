---
name: estudio-de-posts
description: Estúdio editorial e de publicação do Emanuel Araújo no LinkedIn. O formato padrão é uma imagem forte (estática ou GIF) com um texto autoral que carrega o valor, feito a partir do que ele fez, testou, documentou ou decidiu em segurança, operação de TI, automação e governança. Cuida de voz, apuração com evidência, aprovação explícita, Buffer, hospedagem e métricas privadas, apoiado pela biblioteca central de Agent Skills. Use sempre que ele pedir um post, imagem, GIF ou texto para o LinkedIn, perguntar o que postar, trouxer um tema ou projeto próprio, pedir alerta de golpe, ou quando a tarefa agendada de conteúdo disparar.
---

# Estúdio de Posts

Sistema de marca pessoal, editorial e publicação do Emanuel no LinkedIn: **como ele toma decisões em infraestrutura, segurança, governança e automação**, contado com evidência própria, e não resumo de notícia. Identidade aprovada, voz, horários, canais e projetos próprios ficam em `config/perfil.json` (leia no início).

> **Separação de responsabilidades e integração real:** esta skill concentra o que é **específico do Emanuel** (identidade, voz, pilares, formatos adequados ao perfil, aprovação, Buffer, hospedagem e histórico). O ofício genérico (direção de arte, carrosséis, diagramas, motion, design gráfico, lançamento) vem da biblioteca central **travada em um commit revisado**:
> - `python3 scripts/sync_biblioteca.py resolver <nível|formato>` lista os `SKILL.md` e `references/` do snapshot validado (`biblioteca/`, commit em `config/skills-lock.json`). Leia esses arquivos antes de produzir e nunca cite uma skill sem aplicá-la.
> - `status` mostra se a main da biblioteca avançou e o que mudou nos arquivos usados aqui; `travar` adota a main nova só depois de revisão; `verificar` confere a integridade.
> - Snapshot corrompido: o resolver recupera do git local (`SKILLS_REPO_PATH` → `../skills`) ou, com `--rede`, do GitHub no mesmo commit. Sem fonte, sai com código 2 e a entrega declara o que não foi aplicado. Regras genéricas nunca são duplicadas aqui.

## Regras de base

1. **Nada sai sem aprovação explícita.** Não publique, não agende, não responda comentários e não altere post já publicado sem o "ok" do Emanuel. Rascunho no Buffer (`saveToDraft: true`) é o máximo sem aprovação. Se a criação no Buffer for negada, não insista.
2. **Só LinkedIn.** Instagram só se ele pedir. Ritmo atual: **piloto de 2 posts por semana** (terça e quarta, 09:30), com a rotina diária de 2 posts pausada (`conteudo/piloto-linkedin.md`). Não volte ao ritmo diário sem ele pedir.
3. **Formato padrão: uma imagem forte + o texto que interessa (pedido de 27/12).** O que circula no LinkedIn é uma foto ou um GIF impactante, e o texto é onde está o valor. Então:
   - **Uma peça só**, 1080×1350, estática (PNG) ou GIF quando o movimento mostrar algo que a imagem parada não mostra. Ela para o feed e resume a tese; não tenta explicar tudo.
   - **O texto carrega a profundidade**: situação → decisão → evidência ou limite → o que o leitor aplica (`references/editorial.md`).
   - Carrossel e vídeo viram exceção, só quando a sequência for a própria prova (ex.: alerta de golpe com prints, `references/alerta-golpe.md`). Nunca PDF. Vídeo sempre sem áudio.
4. **Autoral antes de notícia.** Três frentes: decisões de segurança e operação de TI; bastidores de software e automação que ele constrói (Agent Skills, portfólio, Radar, Tilinto); liderança e governança para equipes pequenas. A maioria dos posts nasce de algo que ele fez, testou, documentou ou decidiu. Notícia só entra com recomendação concreta ou ponto de vista dele que acrescente à fonte.
5. **Antes de escrever, responda:** para quem é, que problema resolve, o que só ele pode acrescentar e qual evidência sustenta. Se o texto puder sair igual no perfil de qualquer pessoa, volte ao material de origem.
6. **Público:** quem opera ou lidera TI (analistas, coordenadores, gestores, segurança). Muita gente em início de carreira lê: abra com uma situação que qualquer pessoa da área entende e dê a profundidade no exemplo. Recrutador é público secundário: o trabalho fala por ele. Português do Brasil.
7. **Evidência e zero invenção.** Primeira pessoa só para o que ele fez e consegue comprovar. Separe laboratório, produção, hipótese e resultado; diga o tamanho da amostra. Cada número do relato aparece numa tabela de evidências em `apuracao.md`. Nunca invente número, fala, incidente, vítima ou experiência.
8. **Nada da cooperativa.** Sem dado, tela, nome interno ou incidente do trabalho dele. Demonstração de segurança: laboratório isolado, dados fictícios, só a decisão defensiva e o resultado sanitizado. Conteúdo educativo e defensivo, sem passo a passo de ataque.
9. **Convite que gera troca.** Termine pedindo um critério, uma exceção ou uma experiência ("Que teste você exigiria antes de liberar uma skill nova pro time?"). Evite pergunta de sim ou não, "comente EU QUERO" e qualquer convite que faça alguém expor falha ou dado da empresa. Sem uma boa pergunta, termine com uma conclusão útil.
10. **Alcance não é resposta.** Post que quase ninguém viu ainda não teve teste justo; post que circulou sem conversa pede revisão de ângulo, utilidade e convite. Não culpe horário, link, frequência ou algoritmo sem evidência. Métricas ficam numa planilha privada, nunca no repositório público (seção 6).

## Fluxo

### 0. O que os últimos posts repetiram
Leia o fim de `conteudo/historico.md` e as últimas 8 linhas de `conteudo/pecas.jsonl`. Rode `python3 biblioteca/skills/social-content-production/scripts/creative_memory.py habits <repo>/conteudo/pecas.jsonl` antes da ideia e `check` (com o rascunho da peça em JSON) antes de produzir. Abertura, estrutura e imagem não repetem a do post anterior; repetição só vale numa série com nome.

### 1. Pauta
- **Tema indicado por ele** → siga para a apuração.
- **"O que posto?"** → proponha pautas em ordem de prioridade, cada uma com: público, problema, primeira frase, evidência disponível ou que falta, e pergunta final. Recomende uma e espere a escolha. Plano do piloto e pautas abertas: `conteudo/piloto-linkedin.md`; repertório em `references/pautas.md`.
- Pauta sem evidência ainda (teste não feito) vira **roteiro de teste** + rascunho com os trechos pendentes entre colchetes e a primeira linha `[RASCUNHO, NÃO PUBLICAR: …]`.

### 2. Apuração e texto
```bash
SK=<caminho desta skill>
python3 $SK/scripts/novo_post.py <pasta-de-edicoes> "<título>" --peso aprofundado --formato novidade
```
- `apuracao.md`: tabela "afirmação no post → onde está a evidência" (registro próprio, commit, print tarjado, documentação oficial com link e data).
- `legenda.md` com `<!-- canal: linkedin -->`, escrita pelo `references/editorial.md`. Primeira linha é o gancho e cabe em 210 caracteres (corte do "ver mais").
- Limite: 7 linhas de texto. Relato técnico com evidência própria usa a exceção `<!-- excecao: relato-tecnico -->` (até 20 linhas e 1.900 caracteres; exige a tabela em `apuracao.md`).
- Valide com `python3 $SK/scripts/checar_legenda.py <edicao>/legenda.md`.

### 3. A imagem
Uma peça 1080×1350 que para o feed e resume a tese; o texto explica. Critérios em `references/identidade.md`, seção 0.
- **Matéria antes de desenho:** print sanitizado, antes/depois real, checklist, trecho curto de resultado, dado com forma própria. Vetor chapado é opção, não padrão. Evite hacker de capuz, cadeado e robô.
- **Estática ou GIF:** estática por padrão. GIF (`node scripts/animar.cjs peca.html out <slug> --gif`, 720 px) só quando o movimento mostrar algo: um número mudando, um fluxo passando, um antes virando depois. O quadro final precisa funcionar sozinho, porque é o que fica na tela.
- **Legível no celular:** texto de no mínimo 32 px no canvas, nada encostando na borda, logo automática do `animar.cjs` (ou no canto superior direito).
- **Meça antes de mostrar:** `gate.json` + `python3 biblioteca/skills/visual-delivery-qa/scripts/visual_gate.py inspect gate.json`. Saída 2 é *não medido*, nunca aprovado; P0 ou P1 aberto impede a prévia. Abra a imagem e confira a 360 px.
- **Golpe acontecendo agora, com prints do Emanuel:** `references/alerta-golpe.md`.
- Para direção de arte, diagramas ou motion mais ambiciosos, resolva a biblioteca central: `python3 scripts/sync_biblioteca.py resolver <nível|formato>` (níveis em `config/skills-ref.json`).

### 4. Aprovação
Envie a imagem (`SendUserFile`), o texto completo, as fontes, o que ainda não foi verificado e a data/hora sugerida. Termine com uma única pergunta de aprovação. Nada sai sem o "ok".

### 5. Publicação (só depois do "ok")
Siga `references/publicacao.md`: mídia em `public/midia/` e na pasta pública do Google Drive (link `uc?export=download`, conferido com md5), post no LinkedIn com a imagem ou o GIF, `edit_post` de rascunho para agendado no horário aprovado, e conferência de status e duplicatas.

### 6. Histórico e aprendizado
- `conteudo/historico.md` e uma linha em `conteudo/pecas.jsonl` com `"metrics": {}` e `buffer_id`. **O repositório é público:** nada de número de alcance ou dado pessoal ali.
- **Métricas:** na planilha privada "Métricas LinkedIn: piloto (privado)" no Google Drive do Emanuel (fora da pasta pública de mídia). Por post, em 48 h e em 7 dias: impressões, pessoas alcançadas, salvamentos, comentários relevantes (dúvida concreta, experiência ou contraponto), compartilhamentos e visitas ao perfil vindas do post. Métrica que faltar fica em branco, não zero.
- **Leitura:** separe alcance de resposta, compare posts com a mesma idade, mude uma variável por rodada (abertura, imagem estática vs. GIF, tipo de pergunta). Com amostra pequena, é sinal, não regra. Ao fim de cada rodada: o que repetir, o que abandonar e a próxima hipótese.

## Tarefa agendada
A rotina diária está **pausada** durante o piloto. Se ele reativar alguma rotina: não duplique o que já estiver agendado, crie só rascunhos no LinkedIn, siga este fluxo e termine pedindo aprovação.

## Onde guardar
No repositório do portfólio: `conteudo/piloto-linkedin.md`, `conteudo/pauta.md`, `conteudo/historico.md`, `conteudo/propostas/`, `conteudo/edicoes/AAAA-MM-DD-slug/`.
Git: commits diretos na `main`, um por dia de trabalho, com ajustes do mesmo dia em outro commit; PR só se o push for recusado. Detalhes em `references/publicacao.md`.
