<!-- canal: linkedin -->
Tinha MFA. Levaram a sessão mesmo assim.

O golpe funciona assim: a página falsa fica no meio, entre você e o Microsoft 365 de verdade. Ela repassa sua senha e seu código, você entra normal, e ela fica com o cookie da sessão. A partir daí, o atacante está logado como você, sem precisar de senha nem de código. O relatório de defesa digital da Microsoft de 2024 apontou alta de 146% nesse tipo de ataque em um ano.

O código, o SMS e o "aprovar no app" não percebem que o site é falso. A passkey percebe: ela só responde ao site onde foi criada. É o que a Microsoft chama de MFA resistente a phishing.

Se você administra o 365: exija esse tipo de MFA com Conditional Access, começando pelos admins. Se alguém caiu, troque a senha e revogue as sessões. E olhe as regras da caixa de entrada: regra nova que move e marca como lido é o que a Microsoft manda procurar.

Seus admins já entram com passkey?

Fontes: Microsoft Learn (Entra ID e Defender XDR)
https://learn.microsoft.com/entra/identity/devices/concept-tokens-microsoft-entra-id
