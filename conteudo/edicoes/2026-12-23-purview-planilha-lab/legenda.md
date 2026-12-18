<!-- canal: linkedin -->
[RASCUNHO, NÃO PUBLICAR: falta fazer o teste no laboratório e preencher os trechos entre colchetes]

Uma planilha com CPF de clientes saindo por e-mail para um Gmail pessoal. Montei esse cenário num ambiente de laboratório do Microsoft 365, só com dados fictícios, para ver o que o Purview faz de verdade. [VALIDAR: tenant de laboratório e data do teste]

A regra: uma política de DLP no Exchange. Condição: o conteúdo contém Número de CPF (Brasil) e o destinatário é de fora da organização. Ação: bloquear, mostrar a dica de política e permitir substituição com justificativa.

Antes de bloquear, rodei a regra em modo de simulação. [RESULTADO: quantos e-mails casaram e se houve falso positivo]

O teste: um e-mail com a planilha anexada para um endereço externo. [RESULTADO: a dica apareceu no Outlook? O envio foi bloqueado? O que ficou registrado?]

Um detalhe que muda o resultado: para o Purview, o CPF é detecção de alta confiança quando o dígito verificador bate e tem uma palavra como "CPF" a até 300 caracteres. Sem a palavra, cai para média confiança. [VALIDAR no teste: a planilha sem cabeçalho "CPF" foi pega pela regra?]

E a simulação no Exchange só avalia e-mails novos enviados durante a simulação, não o que já saiu.

O que eu levaria para produção: simulação primeiro, revisar os falsos positivos e só então bloquear.

Que exceção você deixaria antes de ligar o bloqueio: substituição com justificativa, um grupo liberado ou nenhuma?

Fontes: https://learn.microsoft.com/purview/sit-defn-brazil-cpf-number e https://learn.microsoft.com/purview/dlp-simulation-mode-learn
