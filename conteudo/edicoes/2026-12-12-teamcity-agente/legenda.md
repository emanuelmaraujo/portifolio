<!-- canal: linkedin -->
Uma frase no log do TeamCity pode mostrar se alguém tentou se passar pelo seu agente de build.
A falha CVE-2026-136858 afeta todo TeamCity On-Premises e a CISA confirmou na quinta que ela já está sendo explorada. Atualize de qualquer jeito: 2026.1.7, 2026.2.3, 2026.3 ou o plugin de patch (2021.2+), que não pede reinício.
Depois procure no teamcity-server.log, inclusive nos antigos, por "different authorization token". Token vazio é normal. Preenchido: guarde os logs, troque os segredos dos builds e não confie nos artefatos.
Pergunta para quem cuida de CI: o patch do TeamCity aí entra sozinho ou alguém aplica na mão?
Aviso da JetBrains: https://blog.jetbrains.com/teamcity/2026/12/cve-2026-136858
