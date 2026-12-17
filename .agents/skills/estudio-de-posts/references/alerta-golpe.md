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
- Use um carrossel estático de 4 imagens (LinkedIn), com prints reais marcados:
  1. Capa: título forte e os dois endereços, OFICIAL e MALWARE.
  2. O e-mail falso, com marcações vermelhas no remetente e no link.
  3. A página falsa, com marcações nos botões que disparam o download e a frase do que o código faz.
  4. O que fazer: RECEBEU, BAIXOU, EXECUTOU e TI (bloquear o domínio no filtro web e de e-mail, procurar o arquivo nas máquinas).
- Use prova real em vez de ilustração. A marcação explica o print.

## 5. Legenda
- Abra com "ALERTA DE GOLPE" e o ponto em uma linha.
- **Desarme o endereço malicioso** para não virar link clicável no LinkedIn: `sistemas[.]procon[.]sp[.]gov[.]br`. O endereço oficial pode ficar normal.
- Termine falando com o órgão imitado: o que ainda está no ar e o que pedimos (tirar do ar, avisar os usuários). O Emanuel marca o perfil do órgão editando o post no LinkedIn depois de publicado, porque o Buffer não faz a menção.
- Sugira também o aviso direto ao órgão e ao CERT.br (cert@cert.br).

## 6. Publicação
- A aprovação do Emanuel para "postar hoje" vale para a versão que ele viu. Se a peça mudou depois disso, mostre a nova versão e confirme antes de publicar.
- Publique pelo Buffer com `shareNow`, imagens anexadas pelo link do Drive e texto alternativo descrevendo cada print.
