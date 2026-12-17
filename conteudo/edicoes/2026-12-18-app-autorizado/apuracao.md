# Apuração: app autorizado continua lendo o e-mail (para 18/12/2026)

Fontes primárias (Microsoft Learn), lidas em 17/12/2026:
- A. Detect and remediate illicit consent grants in Microsoft 365 — https://learn.microsoft.com/defender-office-365/detect-and-remediate-illicit-consent-grants
- B. Configure how users consent to applications — https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent
- C. App consent grant investigation (playbook) — https://learn.microsoft.com/security/zero-trust/security-operations-playbook-app-consent

1. (A) O atacante registra um app que pede acesso a e-mail, contatos ou documentos e engana o usuário (phishing) para dar consentimento; depois disso o app tem acesso aos dados "without the need for an organizational account".
   Uso: slide 1 ("Ninguém roubou sua senha. Você clicou em Aceitar."); permissões da tela ilustrativa: e-mail e contatos.
2. (A) "Normal remediation steps (for example, resetting passwords or requiring multifactor authentication (MFA)) aren't effective against this type of attack."
   Uso: slide 2.
3. (A) Usuários podem ir a https://myapps.microsoft.com, ver os apps com acesso e o escopo, e revogar apps suspeitos.
   Uso: slide 3, VOCÊ.
4. (B) Por padrão, todo usuário pode consentir em permissões que não exigem admin; exemplo da própria Microsoft: permitir que um app acesse a caixa de correio.
   Uso: legenda.
5. (B) Recomendação: permitir consentimento do usuário só para apps de editor verificado. Caminho: Identity > Applications > Enterprise apps > Consent and permissions > User consent settings. Com o fluxo de consentimento do admin, o usuário pode pedir aprovação.
   Uso: slide 3, ADMIN (caminho com os rótulos em inglês da documentação, já que os rótulos em português não foram verificados).
6. (B) Mudar a configuração só vale para consentimentos futuros; os já dados continuam até serem revogados.
   Uso: legenda.
7. (C) Ao achar app malicioso, desabilitar (melhor que apagar, para não voltar com novo consentimento).
   Uso: legenda (opcional).

Notas: tela de consentimento, nome do app e textos são ilustrativos e simplificados. Não verificado: rótulos exatos em português da tela de consentimento e do portal; por isso a tela é marcada como ilustrativa.
