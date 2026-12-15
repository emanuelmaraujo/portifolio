# Apuração: classificação de dados e DLP (15/12/2026)

1. Rótulo com criptografia: o conteúdo "Can be decrypted only by users authorized by the label's encryption settings" e "Remains encrypted no matter where it resides, inside or outside your organization, even if the file's renamed."
   https://learn.microsoft.com/purview/encryption-sensitivity-labels
   Uso: slide 2.
2. Rótulos aplicam proteção como criptografia e marcas (ex.: rótulo "Confidential" que criptografa e põe marca d'água).
   https://learn.microsoft.com/purview/sensitivity-labels
   Uso: slide 1.
3. DLP: bloqueia o compartilhamento de itens sensíveis (aviso ao usuário, bloqueio com ou sem justificativa); no chat do Teams a informação sensível não é exibida. Exemplo oficial: política que bloqueia e-mail com número de cartão de crédito ou com rótulo "Highly confidential".
   https://learn.microsoft.com/purview/dlp-learn-about-dlp
   https://learn.microsoft.com/purview/dlp-create-policy-cc-email
   Uso: slide 3 (anexo rotulado bloqueado; e-mail, Teams, OneDrive).
4. DLP para Copilot: impede que o Microsoft 365 Copilot use arquivos e e-mails com certos rótulos e que responda a prompts com dados sensíveis.
   https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-learn-about
   Uso: "e até para o Copilot".

Notas: telas recriadas, marcadas como ilustrativas. Recursos dependem de licença do Microsoft Purview; não afirmamos que vêm ligados.

DLP para Copilot: bloqueio por rótulo e por prompt pode depender de licença e parte está em preview; o post diz "pode impedir".
