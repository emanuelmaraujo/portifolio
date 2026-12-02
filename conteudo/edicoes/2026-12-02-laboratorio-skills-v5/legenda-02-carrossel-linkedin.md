Quando comecei a evoluir minha biblioteca de Agent Skills, minha primeira reação era escrever mais regras sempre que um layout saía genérico.

Os dados do estudo de ablação do AgentsORG/design-engineering (219 execuções totais em Claude Opus; comparação principal de 55 runs com skill completa vs. 55 sem skill) trazem um alerta útil: o custo médio subiu ~3,1× (US$ 0,34 vs. US$ 0,11) e o tempo ~2,15× (63,1 s vs. 29,3 s), enquanto a diferença nas regras determinísticas de código (+4,6 pp: 91,4% vs. 86,8%) ficou dentro da margem de ruído (IC 95% de -1,9 a +11,1 pp; MDD 9,2 pp).

Esse benchmark não avaliou diretamente a qualidade visual final renderizada e suas conclusões valem para aquelas condições específicas — ele não prova que regras sempre pioram modelos fortes, mas mostra que inflar instruções cobra caro antes de o ganho superar o ruído. Neste carrossel, separo esses dados dos 4 ajustes práticos que apliquei nas minhas 67 skills: contexto enxuto, escolha real de ferramentas, crítica no pixel renderizado e critérios ópticos.

Repositório público para teste e feedback:
https://github.com/emanuelmaraujo/skills

Você tem enxugado ou aumentado as instruções dos seus agentes nos últimos meses?
#AgentSkills #IA #DesignEngineering #OpenSource
