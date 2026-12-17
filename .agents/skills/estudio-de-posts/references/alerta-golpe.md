# Alerta de golpe em andamento (post avulso de urgência)

Use quando o Emanuel trouxer um golpe que está acontecendo agora, com prints próprios (e-mail, página, mensagem), para alertar o público e o órgão ou empresa imitados. Vale sobre o ritmo diário: sai no mesmo dia, fora dos horários 09:30 e 14:30, se ele pedir. Caso de referência: Procon-SP, 17/12/2026 (`conteudo/edicoes/2026-12-17-alerta-procon-sp/`).

## 1. Oficial e golpe nunca podem se confundir
- Antes de escrever, pergunte-se: o que é o verdadeiro e o que é o falso? Se houver qualquer dúvida, pergunte ao Emanuel. Ele conhece o caso. No caso do Procon-SP, `fornecedor2.procon.sp.gov.br` é o oficial e `sistemas.procon.sp.gov.br` é o malware.
- Rotule com palavras, não só com cor: **OFICIAL** e **MALWARE** (ou **GOLPE**), cada um com o endereço completo.
- Evite título que possa ser lido como acusação ao serviço legítimo. "O site é do Procon-SP" foi rejeitado por isso. Use "Golpe dentro do domínio do Procon-SP".
- Na legenda, diga primeiro qual é o endereço oficial e só depois mostre o falso.

## 2. Apuração sem tocar no golpe
- Leia só o HTML da página falsa (`curl` para uma pasta nova do scratchpad). Nunca abra num navegador com JavaScript, nunca baixe nem execute o arquivo. Para conferir o arquivo, use só `curl -I` (tamanho, tipo, data).
- Registre em `apuracao.md`:
  - o que foi visto no código (função, endereço do arquivo, validação falsa);
  - a hora da checagem;
  - o que não foi verificado (cabeçalhos SPF/DKIM/DMARC do e-mail, comportamento do executável, como o golpista publicou a página).
- Inferência entra como inferência. "Publicar num subdomínio exige acesso à estrutura do órgão" pode entrar. "Invadiram o e-mail do órgão" só entra se os cabeçalhos confirmarem.

## 3. Privacidade dos prints
- Tarje com retângulo preto, nunca com desfoque à mão:
  - nome da empresa destinatária;
  - destinatário;
  - protocolo;
  - código de acesso;
  - foto de perfil do navegador;
  - qualquer nome, CPF ou e-mail pessoal.
- Confira cada tarja num recorte ampliado. Na primeira tentativa do caso Procon-SP sobraram letras visíveis.
- Os prints tarjados ficam fora do Git (`entrega/`). No repositório entram só `carrossel.html`, `legenda.md`, `apuracao.md` e `gate.json`.

## 4. Peça
- O objetivo é **ensinar a desconfiar**, não ensinar a acessar o serviço certo. Nada de "digite o endereço oficial" como lição principal: o golpe pode vir do endereço certo.
- Use um carrossel estático de 4 imagens (LinkedIn), com prints reais marcados:
  1. Capa: a quebra de expectativa ("Era .gov.br. E era golpe.") + o que passou nas checagens comuns (remetente, link, página) + o artefato perigoso em destaque (ex.: o chip do download `.exe` com nome e tamanho reais). Sem lista de endereços na capa.
  2. Os sinais no e-mail, numerados sobre o print (remetente diferente do habitual, aviso de primeiro contato, link para outro endereço, pressa/prazo).
  3. O sinal que não falha: site pedindo para baixar programa para "entrar". Marque os botões que disparam o download.
  4. "Seja desconfiado": checklist curto de sinais (.exe/.msi/.bat/.zip/.js para login, pressa, primeiro e-mail do remetente) e o que fazer se executou (tirar da rede, chamar o TI).
- Use prova real em vez de ilustração. A marcação explica o print.

## 5. Legenda
- Abra com a quebra de expectativa em uma linha (ex.: "Era .gov.br. Era remetente do Procon-SP. E era golpe.").
- Conte o caso em 2 parágrafos curtos, depois a lição geral (domínio certo não prova nada; download de executável para login é golpe).
- **Desarme o endereço malicioso** para não virar link clicável no LinkedIn: `sistemas[.]procon[.]sp[.]gov[.]br`.
- Fale com o órgão imitado: o que ainda está no ar e o que pedimos (tirar do ar, avisar os usuários). O Emanuel marca o perfil do órgão editando o post depois de publicado, porque o Buffer não faz a menção. Sem @ no meio do texto.
- Feche com UMA pergunta curta para engajar ("Você teria clicado?").
- Sugira ao Emanuel (na conversa, não no post) avisar o órgão e o CERT.br (cert@cert.br).

## 6. Publicação
- A aprovação do Emanuel para "postar hoje" vale para a versão que ele viu. Se a peça mudou depois disso, mostre a nova versão e confirme antes de publicar.
- Publique pelo Buffer com `shareNow`, imagens anexadas pelo link do Drive e texto alternativo descrevendo cada print.
