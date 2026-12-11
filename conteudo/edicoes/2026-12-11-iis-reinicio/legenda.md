<!-- canal: linkedin -->
Patch do IIS instalado não é IIS protegido.
A correção de emergência que a Microsoft soltou ontem (CVE-2026-105519, crítica, já explorada) tem a frase mais importante no FAQ: você não está protegido até reiniciar. Servidor com "atualização instalada" e reinício pendente continua aberto.
Afeta principalmente aplicações com ASP.NET Forms authentication e restrições de acesso por configuração. A própria Microsoft sugere a ordem: primeiro os IIS expostos à internet, depois os que rodam aplicação com dado sensível. Confira o reinício pendente, não só o "instalado".
Se houver sinal de invasão, troque também as machine keys do ASP.NET: a Microsoft avisa que chave roubada pode manter o acesso mesmo depois da correção.
Saiu numa quinta, então o reboot cai hoje, sexta. Pergunta para quem cuida de servidor: reboot de emergência sai hoje ou espera a janela? E quem aprova aí?
Aviso da Microsoft: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
