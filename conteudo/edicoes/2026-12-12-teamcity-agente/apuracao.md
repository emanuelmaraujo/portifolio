# Apuração: TeamCity CVE-2026-136858 (agente de build falso)

Fonte primária: JetBrains, blog do TeamCity, Daniel Gallo, 02/12/2026: https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858
- Afeta todas as versões do TeamCity On-Premises. Corrigida em 2026.1.7, 2026.2.3 e 2026.3.
- Plugin de patch de segurança para 2021.2+, instala sem reiniciar (Administration | Updates; em 2026.2.2+ dá para marcar instalar patches automaticamente).
- Atacante sem autenticação, com acesso HTTP(S) ao servidor, pode se passar por um agente de build autorizado: interceptar builds e segredos, adulterar artefatos; builds seguintes podem rodar código do atacante.
- Verificação: procurar no teamcity-server.log a frase `of the existing agent, but different authorization token "<token>"`. Token preenchido pode indicar tentativa de tomada; token vazio `""` é esperado.
- Se houver suspeita: preservar logs, aplicar a correção, trocar credenciais passadas aos builds, tratar artefatos como não confiáveis.
- Mitigação extra: restringir `/app/agents` no proxy reverso aos IPs esperados dos agentes.
- TeamCity Cloud: nenhuma ação necessária.
- Reportada por Jiawei Guo em 24/11/2026. Na publicação do blog, sem exploração conhecida.

Exploração: catálogo KEV da CISA incluiu a CVE-2026-136858 em 10/12/2026 (https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json).

Ilustração: as duas linhas de saída do grep e o token "9f3a…" são ilustrativos (a peça diz isso). A frase procurada é literal da JetBrains.
