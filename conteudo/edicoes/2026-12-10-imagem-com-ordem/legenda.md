<!-- canal: linkedin -->
Pesquisadores da ETH Zurich mostraram que dá para esconder uma ordem dentro de uma imagem comum e fazer um agente de IA obedecer.
No ataque (chamado Dolos), a imagem parece normal para quem olha, mas carrega uma instrução que o modelo lê. Quando aparece a frase-gatilho, o agente tenta mandar dados para fora. O ponto mais preocupante: mesmo quem já sabe que a imagem é maliciosa só recupera a instrução escondida em 6% dos casos, contra 77–81% nas técnicas anteriores. É pesquisa de laboratório, feita contra um modelo aberto, mas a lição vale para qualquer agente que lê anexos:
1. Trate imagem e anexo como entrada não confiável, igual a texto vindo da internet.
2. Ação que envia dados para fora só com aprovação humana.
3. Dê ao agente só as ferramentas que a tarefa pede.
Se o agente não consegue mandar nada para fora sozinho, a ordem escondida perde a força. Quem já usa agente lendo anexos: como vocês limitam o que ele pode fazer?
Artigo: https://arxiv.org/abs/2612.11588

<!-- canal: instagram -->
Uma imagem comum pode carregar uma ordem escondida para a IA.
Pesquisadores da ETH Zurich mostraram um agente obedecendo a instrução e tentando enviar dados para fora. E quase ninguém consegue achar a ordem na imagem.
Se você usa agente que lê anexos: trate imagem como entrada não confiável, exija aprovação humana para enviar dados e libere só as ferramentas necessárias.
Fonte: Baroian, Zhang, Shafran e Tramèr (ETH Zurich), arXiv 2612.11588. Pesquisa de laboratório.
