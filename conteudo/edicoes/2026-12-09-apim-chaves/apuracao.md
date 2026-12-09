# Apuração: CVE-2026-139934 (Azure API Management)

Fonte primária: Microsoft MSRC, https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934 (lido pela API do Security Update Guide em 09/12/2026).
- Título: Azure API Management Elevation of Privilege Vulnerability. Publicado em 03/12/2026. CVSS 9.8, Crítica, CWE-863 (autorização incorreta). Explorada: Sim.
- Ataque: requisições forjadas pela rede permitem a um atacante sem autorização fazer operações administrativas no APIM, incluindo gestão de segredos.
- Microsoft corrigiu a plataforma em 19/11/2026, "mas essa correção não invalida credenciais já expostas".
- Ação: clientes de APIM Classic (Developer, Basic, Standard, Premium) devem ver o aviso do Azure Service Health de 24/11 (Tracking ID MZK9-GH0); em instâncias expostas, rotacionar credenciais e segredos do APIM e os segredos do Key Vault referenciados pelo APIM, e investigar atividade nos sistemas que essas credenciais acessam. Quem já rotacionou após os avisos não precisa repetir.
- APIM v2 e Consumption não afetados.
Contexto: BleepingComputer, Patch Tuesday de dezembro de 2026 (08/12): https://bleepingcomputer.com/news/microsoft/microsoft-december-2026-patch-tuesday-fixes-1-541-flaws-four-zero-days (cita uso para roubar credenciais de API e ataques a organizações norueguesas; não usado na peça).
