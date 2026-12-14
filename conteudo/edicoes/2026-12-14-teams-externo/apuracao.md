# Apuração: desconhecidos de outras empresas chamando no Teams

Fontes primárias (Microsoft Learn, lidas em 14/12/2026):
- Overview of external collaboration options in Microsoft 365: https://learn.microsoft.com/microsoft-365/enterprise/external-guest-access#external-chat-and-meetings
  - "By default, users in your organization can communicate in these ways with all other Microsoft 365 domains. People in other organizations can communicate in these ways with your users if they know the user's email address."
- Reduce the attack surface for Microsoft Teams (Defender for Office 365): https://learn.microsoft.com/defender-office-365/step-by-step-guides/reducing-attack-surface-in-microsoft-teams
  - "attackers can also use it to contact your users directly if they know an email address."
  - Caminho: Teams admin center > Users > External access > "Allow only specific external domains".
- Security best practices for Microsoft Teams: https://learn.microsoft.com/microsoftteams/teams-security-best-practices-for-safer-messaging
  - Na primeira mensagem de alguém de fora, o Teams oferece aceitar ou bloquear a conversa.
- Use Quick Assist to help users: https://learn.microsoft.com/windows/client-management/client-tools/quick-assist#report-abuse
  - "Never allow a connection to your device by someone claiming to be "IT Support" unless you initiated the interaction with them."
- Block chats initiated by Teams free accounts: https://learn.microsoft.com/microsoft-365/baseline-security-mode/block-chats-initiated-by-teams-free-accounts
  - Contas gratuitas do Teams podem iniciar chat; a Microsoft recomenda bloquear (EnableTeamsConsumerInbound).

Ilustração: a conversa é recriada, sem logo da Microsoft; "Externo" representa o rótulo que o Teams mostra para quem é de fora.
