# Apuração: patch de emergência do IIS só protege depois do reinício

- MSRC, CVE-2026-105519 (API oficial do Security Update Guide, consultada em 11/12/2026): "Microsoft Internet Information Services Remote Code Execution Vulnerability", publicada 10/12/2026, CVSS 8.1, Critical, Exploited: Yes, Publicly disclosed: Yes. https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
- FAQ da mesma CVE (citação usada na peça): "Install the applicable out-of-band security update and restart your device. You are not protected until the restart is complete."
- FAQ: exploração exige aplicação com ASP.NET Forms authentication e restrições de acesso por configuração (por isso AC:H).
- Produtos afetados (API affectedProduct): Windows 10 (1607, 1809, 21H2, 22H2), Windows 11 (24H2, 25H2, 26H1, 26H2), Windows Server 2016, 2019, 2022 e 2025.
- Blog do MSRC, 10/12/2026 (lido por agente em 11/12): "we are aware of active exploitation"; prioridade: IIS expostos à internet, depois com aplicação/dado sensível, depois críticos; "Attackers may use stolen machine keys to maintain access after the security update is installed"; Azure WAF (Front Door) só reduz exposição. https://www.microsoft.com/en-us/msrc/blog/2026/12/customer-guidance-for-the-out-of-band-iis-security-update-cve-2026-105519
- CISA KEV: incluída em 10/12/2026 (feed JSON oficial, catalogVersion 2026.12.10).
- "Saiu numa quinta": 10/12/2026 foi quinta-feira.
- O painel "Atualização instalada / ainda vulnerável / reinicialização pendente" é ilustração do estado, não captura de tela real.
