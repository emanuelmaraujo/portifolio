---
name: estudio-de-posts
description: Posts do Emanuel Araújo no LinkedIn — uma imagem forte (estática ou GIF) e um texto na voz dele, que nasce do que ele viveu, testou, decidiu ou recebeu. Cuida de pauta, texto, imagem, aprovação, Buffer e aprendizado com métricas privadas, usando a biblioteca dele (social-content-production) para o ofício. Use quando ele pedir post, texto ou imagem para o LinkedIn, perguntar o que postar, trouxer um caso, projeto ou golpe, ou quando a tarefa agendada de conteúdo disparar. Não para Instagram (só se ele pedir), calendário de campanha nem site.
---

# Estúdio de posts

Um post no LinkedIn disputa com colegas, vagas e notícias. O que faz alguém parar e responder é **uma pessoa contando uma coisa que aconteceu com ela**, com um detalhe que só ela tem. Resumo de notícia, por melhor que seja, é o que todo perfil posta, e foi o que menos rendeu aqui (`references/o-que-funcionou.md`).

Perfil, voz e canais: `config/perfil.json`. Ofício de texto, gancho, convite e imagem vem da biblioteca dele, não daqui: `python3 scripts/sync_biblioteca.py resolver post_linkedin` lista os arquivos; leia o `SKILL.md` e as referências `editorial.md` e `engagement.md` de `social-content-production` antes de escrever.

## Inviolável

- **Aprovação.** Não publique, não agende, não responda comentário e não edite post publicado sem o "ok" dele. Sem "ok", o máximo é rascunho no Buffer (`saveToDraft: true`). Criação negada, não insista.
- **Verdade.** Primeira pessoa só para o que ele fez e pode mostrar. Nunca invente número, fala, teste, vítima ou experiência. Laboratório, produção, hipótese e resultado ficam separados no texto. Cada número tem linha em `apuracao.md`.
- **Nada da cooperativa.** Sem dado, tela, nome interno ou incidente do trabalho. Teste de segurança: laboratório isolado, dados fictícios, só a decisão defensiva e o resultado. Conteúdo defensivo, sem passo a passo de ataque.
- **Privacidade.** O repositório é público: nada de número de alcance ou dado pessoal nele. Métricas só na planilha privada. Print dele com nome, CPF ou telefone nunca vai para peça.
- **Infra.** Não crie projeto novo na Vercel nem em outro serviço. Mídia pela pasta pública do Drive (`references/publicacao.md`). Commits diretos na `main`.

## O trabalho

**1. Ache a história, não o tema.** Pergunte (ou procure em `conteudo/piloto-linkedin.md`): o que aconteceu com ele esta semana? Uma mensagem que recebeu, uma decisão que tomou, algo que testou, algo que quebrou, uma certificação, uma pergunta de alguém do time. Um bom ponto de partida responde a três perguntas: o que dá para mostrar, o que só esta história tem (hora, lugar, frase exata, número dele) e qual seria a versão que qualquer um escreveria — e o que ela deixa de fora. Sem nada para mostrar, ainda não há post. Notícia só entra presa a algo dele ("vi isso e mudei tal coisa aqui"). Ao propor pautas, dê no máximo três, cada uma com a primeira frase e o que ele precisaria mostrar.

**2. Escreva o texto primeiro.** É o que segura e o que gera resposta.
- Primeira linha vale sozinha (o feed corta perto de 210 caracteres): uma cena ou um fato estranho, nomeando o assunto e segurando uma coisa. Nunca "continuando o post de ontem".
- Escreva como ele falaria com um colega: frases de tamanhos diferentes, uma ideia por parágrafo, linha em branco entre parágrafos. Sem pose de especialista, sem trio de frases de efeito, sem "não é X, é Y" em série.
- Conte o que ele fez e por quê, o que deu errado ou o limite, e o que o leitor pode levar.
- Termine com o convite que cabe (tabela de `engagement.md`): pedir um critério, uma exceção ou o caso de quem leu, respondível em uma linha. Sem sim ou não, sem "comente EU QUERO", sem pedir que alguém exponha a empresa. Se não houver pergunta boa, termine bem e não peça nada.
- Link no fim, só se for a fonte ou o projeto. No máximo três hashtags, na última linha.
- `python3 scripts/checar_legenda.py <edicao>/legenda.md`. Limite geral de 7 linhas; relato com evidência própria usa `<!-- excecao: relato-tecnico -->` (até 20 linhas, regra em `references/editorial.md`).

**3. Uma imagem que pare o polegar.** 1080×1350. Ela não explica, ela faz querer ler: um objeto do caso (o print tarjado, a mensagem, a tela do teste), uma frase grande, um número com forma própria ou uma foto dele trabalhando. Uma coisa só, grande. Estática por padrão; GIF só quando o movimento é a notícia (algo mudando de estado). Evite hacker de capuz, cadeado, robô e cara de slide (título + subtítulo + ícones + caixas). Direção de arte em `social-art-direction.md` da biblioteca; regras de logo, legibilidade e GIF em `references/identidade.md`. Meça com `visual_gate.py` (saída 2 é *não medido*).

**4. Leitura fria.** Peça a um subagente que não viu o processo: abrir só a imagem e o texto e dizer o que aconteceu, onde pararia de ler e o que responderia. Se ele devolver o tema em vez da história, ou não tiver o que responder, volte ao passo 1 ou ao convite.

**5. Aprovação.** Mande a imagem (`SendUserFile`), o texto completo, o que não foi verificado e um horário sugerido. Uma pergunta só. Golpe acontecendo agora segue `references/alerta-golpe.md`.

**6. Publicação e aprendizado.** Depois do "ok", siga `references/publicacao.md`. Registre em `conteudo/historico.md` e `conteudo/pecas.jsonl` (sem números). Em 48 h e 7 dias, anote na planilha privada impressões, reações, comentários de verdade, compartilhamentos e visitas ao perfil; o que faltar fica em branco. Compare posts da mesma idade e mude uma coisa por vez. A cada 4 posts, atualize `references/o-que-funcionou.md` só com padrões (o que repetir, o que parar), nunca com números.

## Ritmo

Piloto: 2 posts por semana, a rotina diária pausada. Volume não compensa post fraco: um mês de posts diários somou menos reações que dois posts pessoais antigos dele. Não aumente a frequência sem ele pedir.

## Onde guardar

`conteudo/edicoes/AAAA-MM-DD-slug/` (`legenda.md`, `apuracao.md`, `peca.html`, `gate.json`; prints tarjados ficam em `entrega/`, fora do Git), `conteudo/historico.md`, `conteudo/pecas.jsonl`, `conteudo/piloto-linkedin.md`. Casos de teste desta skill: `evals/casos.md`.
