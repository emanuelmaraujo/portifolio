# Apuração: Gemini Titanium (Google, 16/12/2026)

Pedido do Emanuel a partir de matéria do TudoCelular (n269751). A página do TudoCelular bloqueou leitura automática (HTTP 429), então tudo foi conferido na fonte primária.

Fonte primária: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/ (lida em 17/12/2026, ~15:20 UTC)

| Fato usado | Trecho da fonte |
|---|---|
| Anúncio em 16/12/2026 | "Dec 16, 2026" |
| Modelo de cibersegurança do Google | "our frontier cybersecurity model with state-of-the-art performance for cyber defense" |
| 48 horas, 5 pesquisadores e grupos, 100+ zero-days | "we shared Titanium for 48 hours with five leading cyber researchers and research groups ... discovering and reporting more than 100 zero-days on critical systems across the internet using Titanium" |
| Divulgação responsável | "All findings are going through responsible disclosure." |
| Chrome: 140 falhas desconhecidas | "including 140 previously unknown vulnerabilities" |
| Acesso só para parceiros aprovados | "available to approved partners through the new Fairwind Beacon tier" |
| Atacantes usando IA | "surge in AI-assisted cyberattacks" (IA em geral, já acontece) e "As attackers begin using agents to automate cyberattacks" (agentes: começando) |

Destaque do nome e imagem oficial: capa do anúncio (gemini-titanium__blog-cover__16-9, imagem do Google, creditada na peça; fica em img/ fora do Git). "Modelo só para segurança": "our frontier cybersecurity model".

Interpretação: "correções tendem a sair mais rápido" generaliza o que o Google afirma para o Chrome ("integrating Titanium will accelerate this pace"); por isso o verbo "tendem". "Só protege quem reinicia" é orientação geral de segurança. Os 140 do Chrome e os 100+ dos pesquisadores são testes separados. Revisor independente: P0 (encaixe 140 vs 100) e P1s corrigidos.

Não verificado: números de benchmark comparativos com outros modelos (não usados).

## Números técnicos (carrossel v2, mesma fonte)
| Fato | Trecho |
|---|---|
| Wiz 15 min, 370+ horas | "going from initial clue to full bypass in just 15 minutes ... whereas 370+ prior agent-hours had found zero critical findings" / "enabled unauthenticated cloud access" |
| Chrome patch 97%+ | "Titanium generated higher-quality patches than other leading models tested in over 97% of cases" |
| Mandiant < 2 h | "custom 9-computer, multi-domain test network with 37 vulnerabilities, Titanium achieved all known privilege escalation paths in under two hours" |
| ExploitBench PLUS 63,5% | "Titanium achieves 63.5% successful Chrome arbitrary code executions (ACEs) on this newly released benchmark" |
| Acha, explora e corrige | sete capacidades: "vulnerability discovery, exploitation, penetration testing, patching ..." |

"O gargalo é o seu ciclo de patch" é conclusão editorial, não fato da fonte.
