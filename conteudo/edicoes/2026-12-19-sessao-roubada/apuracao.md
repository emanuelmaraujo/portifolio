# Apuração: roubo de sessão (AiTM) no Microsoft 365 (19/12/2026)

Fontes primárias (Microsoft Learn), lidas em 18/12/2026:
- A: https://learn.microsoft.com/entra/identity/devices/concept-tokens-microsoft-entra-id
- B: https://learn.microsoft.com/defender-xdr/session-cookie-theft-alert
- C: https://learn.microsoft.com/entra/identity/authentication/concept-authentication-passkeys-fido2
- D: https://learn.microsoft.com/entra/identity/authentication/overview-authentication
- E: https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2

| Fato usado | Trecho |
|---|---|
| Página falsa no meio, rouba senha e cookie | B: "setting up an intermediate (phishing) site, effectively working as a proxy ... the attacker is able to steal the target's password and session cookie" |
| Passa pelo MFA | A: "capture sensitive information such as credentials, session cookies ... even bypassing security measures like multifactor authentication" |
| +146% em um ano | A, citando o Microsoft Digital Defense Report 2024 (p. 40): "over the last year we've seen a 146% rise in AiTM phishing attacks" |
| Código, SMS e push são phishable | D: "these MFA options are prone to remote phishing attacks" |
| Passkey só responde ao site certo | C: "your passkey only works on the website or the app you created it for" / "only releases secrets to the Relying Party the passkey was registered with" |
| Nome "MFA resistente a phishing"; métodos | D: Windows Hello for Business, passkeys (FIDO2), FIDO2 security keys, CBA |
| Caminho de configuração | E: "Use a built-in phishing-resistant authentication strength" (Authentication strengths / Conditional Access) |
| Trocar senha e revogar tokens | B: "Reset the user's account credentials. Also, disable/revoke tokens for the compromised account." |
| Regras de caixa de entrada | B: "inbox rules created with the intention of moving and marking as read" |

Conclusões editoriais (não da fonte): "Comece pelos admins" é priorização sugerida. O slide diz "o que a Microsoft manda procurar", fiel ao playbook. Caminho de menu conferido: Conditional Access > Grant > Require authentication strength. Revisor independente: sem P0; P1/P2 aplicados.
Educativo e defensivo: nenhuma ferramenta, passo ou infraestrutura de ataque citada.
