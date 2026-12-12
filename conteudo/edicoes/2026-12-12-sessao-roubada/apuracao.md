# Apuração: sessão roubada mesmo com verificação em duas etapas (Microsoft 365)

Fonte primária: Microsoft Defender Security Research Team e Microsoft Threat Intelligence, "Desvendando o ataque: campanha de phishing em múltiplas etapas que leva ao comprometimento de tokens AiTM", Microsoft Source LATAM, 11/05/2026: https://news.microsoft.com/source/latam/noticias-da-microsoft/desvendando-o-ataque-campanha-de-phishing-em-multiplas-etapas-que-leva-ao-comprometimento-de-tokens-aitm/?lang=pt-br
- Usuários levados a um login legítimo da Microsoft com os invasores fazendo proxy da autenticação (adversary-in-the-middle), capturando "tokens de autenticação que poderiam fornecer acesso imediato à conta".
- Contorna MFA "que não são resistentes a phishing".
- Campanha de 14 a 16/04/2026: mais de 35 mil usuários, mais de 13 mil organizações, 26 países (92% dos alvos nos EUA).
- Recomendação: autenticação sem senha (Windows Hello, chaves FIDO ou Microsoft Authenticator); acesso condicional com MFA resistente a phishing para contas privilegiadas.

Apoio: Malwarebytes, 27/05/2026, kit Kali365 (fluxo de código de dispositivo, mesma ideia de levar tokens em vez da senha; acesso continua "até que os tokens sejam revogados ou expirem"); recomenda revisar account.microsoft.com/devices: https://www.malwarebytes.com/pt-br/blog/scams/2026/05/kali365-phishing-kit-bypasses-mfa-and-steals-microsoft-logins

Sair de todas as sessões (conta pessoal): suporte da Microsoft, "How to sign out of your Microsoft account everywhere": opções avançadas de segurança > "Sign out everywhere"; pode levar até 24 horas: https://support.microsoft.com/help/58da4a74-a719-43a6-9dd0-74a7e613229f

Ilustração: o diagrama (você, página falsa, Microsoft, cópia da sessão) é simplificação do mecanismo descrito; "sessão" = tokens de autenticação.
- Revisão: "Authenticator" só resiste ao ataque como passkey (FIDO); aprovação por notificação no celular pode ser repassada pelo proxy. Por isso a peça fala em "login resistente a phishing" (termo da própria Microsoft) com Windows Hello, chave de segurança ou passkey. "35 mil" são alvos, não contas comprometidas.
