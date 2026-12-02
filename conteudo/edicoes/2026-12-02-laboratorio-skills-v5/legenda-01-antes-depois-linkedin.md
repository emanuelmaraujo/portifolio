Passar no teste de "zero overflow" no celular não significa que a interface ficou boa no mobile.

Na revisão do app Pulso nas minhas Agent Skills, o layout em 390 px não quebrava a largura — mas ainda mostrava "Pressione x para selecionar linha" numa tela de toque.

Ajustei as skills e refiz o fluxo do Pulso: atalhos de teclado agora só aparecem quando a media query CSS detecta mouse e ponteiro fino (hover e pointer fine), e a fila de triagem virou cards táteis com alvos explícitos de seleção. (Em outro estudo do repositório, fizemos o mesmo corte com diagramas largos que ficavam presos em rolagem lateral.)

O código dos exemplos e as skills estão públicos no GitHub para consulta e teste:
https://github.com/emanuelmaraujo/skills

Qual defeito de adaptação mobile você mais encontra em ferramentas internas hoje?
#DesignEngineering #Frontend #AgentSkills #OpenSource
