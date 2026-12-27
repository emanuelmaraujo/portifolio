# Publicação (Buffer, hospedagem e Adobe Express)

IDs de organização e canais ficam em `config/perfil.json` → `canais`. Se estiverem vazios ou derem erro, descubra com `get_account` + `list_channels` e proponha atualizar o perfil.

## Sumário
1. Limites do Buffer
2. Hospedar a mídia
3. Criar os posts
4. Conferência depois de agendar
5. Versão editável no Adobe Express

## 1. Limites do Buffer
- Plano gratuito: no máximo 10 posts agendados por vez.
- Primeiro comentário automático no LinkedIn exige plano pago (erro 400). Coloque o link na legenda.
- Datas em ISO 8601 com o fuso do perfil (ex.: `-03:00`). Pegue o horário atual com `get_account` (`currentTime`); nunca agende no passado.

## 2. Hospedar a mídia
O Buffer baixa a mídia na hora de publicar: o link precisa ser público, permanente e direto.

**Caminho usado hoje: Google Drive público.** Pasta "Posts portfólio (mídia pública)" (id `1z5DJgkIRJIO4vpFEG4iW-Yvh1X4hUul4`, "qualquer pessoa com o link").
1. Copie o arquivo final para `public/midia/<slug>.png|gif|mp4` no repositório (é o acervo e entra no commit do dia).
2. Calcule o sha256 e envie com `create_file` (`parentId` da pasta, `disableConversionToGoogleType: true`, `base64Content: "sha256:<hash>:<caminho absoluto>"`).
3. Use no Buffer `https://drive.google.com/uc?export=download&id=<ID>`, nunca o link `/view`. Confira com `curl -sL <link> | md5sum` que bate com o arquivo local.
4. Trocou a imagem? Suba um arquivo novo (`-v2`) e atualize o rascunho com `edit_post`; não sobrescreva o antigo.

**Nunca** coloque planilha de métricas, prints sem tarja ou qualquer coisa privada nessa pasta: ela é pública.

**Alternativa: site.** `https://emanuelaraujo.com.br/midia/<arquivo>`, depois do deploy da `main` ficar pronto. Se responder 403 com "Vercel Security Checkpoint", use o Drive.

**Não servem para o Buffer:** link temporário da Adobe, link `/view` do Drive ou do Express, projetos avulsos na Vercel. **Nunca crie projetos novos na Vercel nem em outro serviço.**

**Git:** commits diretos na `main` (mídia, edições e registros juntos), um por dia de trabalho; ajustes do mesmo dia em outro commit. PR só se o push for recusado, com merge na hora.

## 3. Criar os posts (LinkedIn)
Imagem estática ou GIF (formato padrão):
```
create_post(channelId=<canais.linkedin.id>, schedulingType="automatic", mode="customScheduled",
            dueAt="AAAA-MM-DDTHH:MM:00-03:00", saveToDraft=true, text=<texto sem a linha "<!-- ... -->">,
            assets=[{"image": {"id": null, "url": <link do Drive>, "metadata": {"altText": <descrição da imagem>}}}])
```
Vídeo (exceção):
```
assets=[{"video": {"id": null, "url": <mp4>, "metadata": {"thumbnailOffset": 1000}}}]
```
- Sempre `saveToDraft: true` até o "ok" dele. Aprovado: `edit_post` com `mode: "customScheduled"`, `dueAt` e `saveToDraft: false`.
- Rascunho com trechos pendentes leva na primeira linha `[RASCUNHO, NÃO PUBLICAR: …]`.
- `altText` descreve o que está escrito e desenhado na imagem.
- Primeiro comentário automático exige plano pago: link vai no texto.
- Antes de recriar qualquer post, `list_posts` do dia: sessões podem reiniciar no meio e duplicar.

## 4. Conferência depois de agendar
1. `list_posts` para confirmar status `scheduled` e ausência de duplicatas (sessões podem reiniciar no meio; sempre confira antes de recriar).
2. Depois do horário, confira se ficou `sent`. Em erro de mídia, `edit_post` trocando a mídia e reagende.

## 5. Versão editável no Adobe Express
1. Gere HTML estático com o estado final de cada cena, sem `<script>` e sem elementos que só existem na animação.
2. **Achate o layout**: cada elemento posicionado direto no slide, um bloco de texto por elemento. O importador desloca filhos de contêineres sem fundo e corta texto de várias linhas quando o `line-height` está em px — use proporção (1.2, 1.4).
3. Evite caracteres fora da fonte (✕ vira quadrado; use ×). ✓ e → funcionam.
4. Rode `html_export_readiness_skill` antes de cada `export_html_to_express`. HTML grande: suba ao Creative Cloud e passe a URL (`*.adobe.com`).
5. Baixe o PDF com `download_design` e confira as páginas. Cada exportação cria um documento novo; diga quais rascunhos podem ser apagados.
