# Apuração: alerta de golpe usando subdomínio do Procon-SP (17/12/2026)

Origem: prints enviados pelo Emanuel (e-mails recebidos e página aberta no navegador). Dados da empresa destinatária, protocolo, código de acesso e foto de perfil foram tarjados nas imagens.

1. E-mail legítimo, 10/12/2026 13:29, remetente procon.naoresponder@procon.sp.gov.br, link http://fornecedor2.procon.sp.gov.br (print 1).
2. E-mail do golpe, 16/12/2026 14:32, remetente procon.naoresponder15@procon.sp.gov.br, link https://sistemas.procon.sp.gov.br/login, botão "Acessar Área do Fornecedor"; o Outlook mostra "You don't often get email from..." (print 2).
3. Página em sistemas.procon.sp.gov.br/login com o título "ProconSP Digital - Portal do Fornecedor" (prints 3 e 4).

Conferido por nós em 17/12/2026 por volta de 13:05 UTC, só lendo o HTML, sem baixar nem executar nada:
- O código da página tem a função dispararDownload, que cria um link para https://sistemas.procon.sp.gov.br/sei_parts/SEI_Procon_Assinado.exe. Ela é chamada pelo botão "Entrar com certificado assinado" (depois de 2 s) e pela "Autenticação" com código (depois de 1,2 s).
- A validação do código aceita qualquer texto com 6 ou mais caracteres que tenha letra e número.
- Depois do download, a página mostra "Certificado baixado! Execute o arquivo..." ou "Código validado! Execute o arquivo baixado para concluir o acesso."
- Uma requisição só de cabeçalho (HEAD) ao .exe devolveu 200, application/octet-stream, 126.384.248 bytes (cerca de 126 MB), Last-Modified 16/12/2026 15:16:30 GMT, Server Microsoft-IIS/7.0.
- fornecedor2.procon.sp.gov.br/login responde com outro sistema ("Portal do Fornecedor - Procon"), feito com o design system gov.br.

Não verificado:
- Se o e-mail de 16/12 passou em SPF, DKIM e DMARC: só os cabeçalhos completos mostram isso.
- O que o .exe faz: não foi baixado nem analisado.
- Como o golpista conseguiu publicar no subdomínio. "Alguém tem acesso à estrutura do órgão" é uma inferência a partir do domínio, não uma confirmação.
