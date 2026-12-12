<!-- canal: linkedin -->
A CISA confirmou na quinta que uma falha do TeamCity On-Premises já está sendo explorada. E uma frase no log pode mostrar se alguém tentou trocar seu agente de build.
A CVE-2026-136858 afeta todo TeamCity On-Premises: sem login, quem alcança o servidor pode se passar por agente, pegar os segredos do build e mexer nos artefatos.
Primeiro, atualize de qualquer jeito: 2026.1.7, 2026.2.3 ou 2026.3, ou o plugin de patch (2021.2+), que não pede reinício.
Depois, procure nos logs do servidor, incluindo os antigos, por "different authorization token". Token vazio é normal. Token preenchido pode indicar tentativa: guarde os logs, troque os segredos usados nos builds e não confie nos artefatos.
Dica extra da JetBrains: no proxy reverso, libere /app/agents só para os IPs dos seus agentes, incluindo os de nuvem e o NAT. Quem usa TeamCity Cloud não precisa fazer nada.
Pergunta para quem cuida de CI: se um agente fosse trocado aí, quantos segredos ele veria? Vocês já separam segredo por projeto?
Aviso da JetBrains: https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858
