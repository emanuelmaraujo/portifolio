Um estudo de ablação do AgentsORG mediu o que acontece quando um agente recebe uma skill de design completa: o custo por execução subiu 3,1× (US$ 0,11 → US$ 0,34) e o tempo médio 2,15× (29 s → 63 s), enquanto a nota em regras de código foi de 86,8% para 91,4%, diferença dentro do ruído (IC 95% de −1,9 a +11,1 pp).
O resultado vale para aquelas condições: 23 tarefas, Claude Opus 5.5, skill v4.1.0, nota calculada por regex e sem avaliar a interface renderizada. Também não prova que a skill não tem efeito: o estudo só detectaria, com 80% de chance, diferenças a partir de 9,2 pp.
Nos slides 4 a 6 separo o que observei no meu laboratório, que não é dado do estudo: repertório escrito que não foi usado, 11 skills que nem estavam instaladas e um defeito que só a captura em 3× mostrou.
Relatório do estudo: https://github.com/AgentsORG/design-engineering/blob/f3b5ada3fd2b23a9f1465f1940640bc015de7069/bench/results/2026-11-07-opus-ablation/REPORT.md
Minhas skills e os protótipos: https://github.com/emanuelmaraujo/skills
Você confere se as instruções do seu agente são usadas, ou só se elas existem?
#AgentSkills #IA #DesignEngineering #OpenSource
