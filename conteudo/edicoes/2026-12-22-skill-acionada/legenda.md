<!-- canal: linkedin -->
Encontrar 90 skills não prova que o agente escolhe a certa.

Minha biblioteca de Agent Skills tem 90 skills hoje. No dia 12/12, com 84 instaladas, fui conferir o que cada agente fazia com elas. E separei três coisas que eu vinha tratando como uma só.

Instalada: a pasta está no lugar certo.
Descoberta: o agente vê a skill no contexto, com nome e descrição.
Acionada: diante de um pedido que não cita a skill, ele carrega a certa.

Na descoberta já apareceu a primeira surpresa. No Claude Code, a descrição chegava cortada em cerca de 60 caracteres. No Codex CLI, as skills apareciam só com nome e caminho: a descrição nem chegava ao modelo, então o nome era o único gatilho. No Antigravity, 79 de 84 tinham descrição; as 5 que ficaram sem eram justamente as de descrição mais longa.

A decisão foi reescrever 83 descrições para dizer o trabalho da skill logo nos primeiros 60 caracteres, em vez de abrir com "Use quando...". Num roteador simples de palavras (uma aproximação, não um agente), o acerto em primeiro lugar usando só esses 60 caracteres subiu de 23 para 27 em 43 casos.

Com o agente de verdade, rodei 6 pedidos, uma vez cada. Cinco saíram como esperado, incluindo um em que o certo era não carregar nada. Em um, pedi um roteiro de Reels e ele escreveu direto, sem carregar a skill. Uma rodada só é observação, não taxa.

O que levo daqui: antes de dizer que uma skill funciona, mande um pedido que não cita o nome dela e confira qual foi carregada.

Como você descobre que um agente ignorou uma ferramenta que deveria ter usado?

O registro completo do teste: https://github.com/emanuelmaraujo/skills/blob/main/docs/evidence/2026-12-12-skill-discovery.md
