# Apuração: WhatsApp Android, CVE-2026-23871 (vazamento de IP)

Fonte primária: avisos de segurança do WhatsApp 2026, atualização de novembro: https://www.whatsapp.com/security/advisories/2026
- "Incomplete validation of external ad-reply URLs in WhatsApp for Android and WhatsApp Business for Android before 2.26.17.4 could have caused a target's device to reveal its IP information to an attacker if an attacker sent media from an attacker-controlled URL when a crafted Click to WhatsApp ad-reply message was rendered and displayed in a message thread."
- "This issue may have been abused in conjunction with specific spam messages."
- Encontrada pela equipe de segurança do próprio WhatsApp.

Exploração: catálogo KEV da CISA, CVE-2026-23871, dateAdded 2026-12-09 (https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json).

Ver a versão: Ajuda > Informações do app, dentro das configurações do WhatsApp no Android (caminho do app; nomes podem variar levemente por versão).
Ilustração: a bolha "Resposta de anúncio" e o selo "seu IP → quem enviou" são ilustração, sem marca do WhatsApp.
Não afirmado: o que o IP revela (ficou fora da peça para não exagerar).
