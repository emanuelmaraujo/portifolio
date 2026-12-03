# Publicação (Buffer, hospedagem e Adobe Express)

IDs de organização e canais ficam em `config/perfil.json` → `canais`. Se estiverem vazios ou derem erro, descubra com `get_account` + `list_channels` e proponha atualizar o perfil.

## Sumário
1. Limites do Buffer
2. Hospedar o vídeo
3. Criar os posts
4. Conferência depois de agendar
5. Versão editável no Adobe Express

## 1. Limites do Buffer
- Plano gratuito: no máximo 10 posts agendados por vez.
- Primeiro comentário automático no LinkedIn exige plano pago (erro 400). Coloque o link na legenda.
- Datas em ISO 8601 com o fuso do perfil (ex.: `-03:00`). Pegue o horário atual com `get_account` (`currentTime`); nunca agende no passado.

## 2. Hospedar o vídeo
O Buffer baixa a mídia na hora de publicar: o link precisa ser público, permanente e responder a `HEAD` com 200. **Um lugar só: a pasta de mídia do portfólio.** Não crie projetos, buckets ou deploys novos por post.

1. Copie o MP4 final para `public/midia/AAAA-MM-DD-slug.mp4` no repositório do portfólio (o `render.sh` já comprime com CRF 26, ~0,5–0,8 MB por vídeo).
2. **Um commit por dia, direto na `main`, sem PR**: junte mídia (`public/midia/`), edições (`conteudo/edicoes/…`) e `historico.md` num só commit e faça push na `main`. O deploy do site já existente publica o arquivo. Ajustes do mesmo dia (horário remarcado, correção de legenda) vão num segundo commit direto, também sem PR. Só se o push na `main` for recusado (proteção de branch), abra **um** PR para o dia e faça o merge na hora.
3. Espere o deploy de produção ficar `READY` (`list_deployments` da Vercel) e 200 em `https://emanuelaraujo.com.br/midia/AAAA-MM-DD-slug.mp4`. Se o site responder 403 com "Vercel Security Checkpoint" (proteção contra bots), o teste de fora não vale: confira no retorno do `create_post` que o Buffer leu a mídia (largura/altura da imagem, páginas do PDF) e avise o Emanuel se não leu.
4. Use essa URL no Buffer. Não apague o arquivo depois: ele vira o acervo dos posts.

**Alternativa aprovada: Google Drive público.** Pasta "Posts portfólio (mídia pública)" (id `1z5DJgkIRJIO4vpFEG4iW-Yvh1X4hUul4`, compartilhada como "qualquer pessoa com o link"). Use quando o site estiver com o Vercel Security Checkpoint ou quando o Buffer não ler a mídia do site. Envie o arquivo para a pasta com `create_file` (`disableConversionToGoogleType: true`) e use no Buffer o link de download direto `https://drive.google.com/uc?export=download&id=<ID>`, nunca o link `/view`. Confira com `curl -sL` que volta 200 e que o md5 bate com o arquivo local. O Emanuel já usa o Drive assim em outro perfil. O commit em `public/midia/` continua sendo feito, porque é o acervo.

**Não servem para o Buffer**: link temporário da Adobe (expira em poucas horas e recusa HEAD), link de visualização `/view` do Drive ou do Express, e projetos avulsos na Vercel (geram lixo e foram descartados).

Observação: em documento PDF do LinkedIn, o retorno do Buffer mostra `numPages: 0` mesmo com link válido; isso não indica falha.
## 3. Criar os posts
LinkedIn (vídeo):
```
create_post(channelId=<canais.linkedin.id>, schedulingType="automatic", mode="customScheduled",
            dueAt="AAAA-MM-DDTHH:MM:00-03:00", text=<legenda com link https>,
            assets=[{"video": {"url": <mp4>, "metadata": {"title": <título>}}}])
```
Instagram (Reel no feed, com capa):
```
create_post(channelId=<canais.instagram.id>, schedulingType="automatic", mode="customScheduled", dueAt=...,
            metadata={"instagram": {"type": "reel", "shouldShareToFeed": true}},
            text=<legenda com "Acesse: dominio/caminho">,
            assets=[{"video": {"url": <mp4>, "metadata": {"title": <título>, "thumbnailOffset": 1000}}}])
```
- A capa do Reel é um quadro do próprio vídeo escolhido por `thumbnailOffset` (ms); o Buffer não aceita imagem de capa separada para vídeo. Por isso todo vídeo abre com `capa_reel`.
- Carrossel no LinkedIn: um vídeo, `assets=[{"video": {"url": <sequencia.mp4>, "metadata": {"title": ...}}}]` (sem PDF). Carrossel no Instagram: até 10 MP4 por slide (`thumbnailOffset: 1000` no primeiro); se o Buffer recusar, JPG 1080×1350 com `altText`.
- Execução automática (tarefa agendada): `saveToDraft: true` até a aprovação.
- "Agora": `mode: "shareNow"`.

## 4. Conferência depois de agendar
1. `list_posts` para confirmar status `scheduled` e ausência de duplicatas (sessões podem reiniciar no meio; sempre confira antes de recriar).
2. Baixe o `thumbnail` do post do Instagram e confirme que é a capa.
3. Depois do horário, confira se ficou `sent`. Em erro de mídia, `edit_post` trocando a mídia e reagende.

## 5. Versão editável no Adobe Express
1. Gere HTML estático com o estado final de cada cena, sem `<script>` e sem elementos que só existem na animação.
2. **Achate o layout**: cada elemento posicionado direto no slide, um bloco de texto por elemento. O importador desloca filhos de contêineres sem fundo e corta texto de várias linhas quando o `line-height` está em px — use proporção (1.2, 1.4).
3. Evite caracteres fora da fonte (✕ vira quadrado; use ×). ✓ e → funcionam.
4. Rode `html_export_readiness_skill` antes de cada `export_html_to_express`. HTML grande: suba ao Creative Cloud e passe a URL (`*.adobe.com`).
5. Baixe o PDF com `download_design` e confira as páginas. Cada exportação cria um documento novo; diga quais rascunhos podem ser apagados.
