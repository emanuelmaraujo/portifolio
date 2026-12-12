<!-- canal: linkedin -->
Uma frase no log do TeamCity mostra se alguém tentou se passar pelo seu agente de build.
A falha CVE-2026-136858 afeta todo TeamCity On-Premises: sem login, quem alcança o servidor pode se fingir de agente, pegar os segredos do build e mexer nos artefatos. A CISA colocou na lista de falhas já exploradas em 10/12.
A JetBrains deu o jeito de checar: procure no teamcity-server.log por "different authorization token". Token vazio é normal. Token preenchido merece investigação: guarde os logs, atualize (2026.1.7, 2026.2.3 ou 2026.3, ou o plugin de patch, que não pede reinício) e troque os segredos usados nos builds.
Dica extra deles: no proxy reverso, libere /app/agents só para os IPs dos seus agentes. Quem usa TeamCity Cloud não precisa fazer nada.
Pergunta para quem cuida de CI: se um agente fosse trocado aí, quantos segredos ele veria? Vocês já separam segredo por projeto?
Aviso da JetBrains: https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858
