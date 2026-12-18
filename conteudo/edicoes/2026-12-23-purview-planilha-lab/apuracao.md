# Apuração: DLP do Purview com planilha fictícia de CPF

## Fatos da documentação (Microsoft Learn, conferidos em 18/12/2026)
1. CPF (Brasil): 11 dígitos com dígito verificador. Alta confiança = padrão + checksum + palavra-chave (CPF, Cadastro de Pessoas Físicas, Receita, Inscrição etc.) a até 300 caracteres. Média confiança = padrão + checksum, sem palavra-chave.
   https://learn.microsoft.com/purview/sit-defn-brazil-cpf-number
2. Modo de simulação: roda como se estivesse aplicando, sem aplicar. Até 15 dias. Em Exchange, Teams e Dispositivos, só itens novos durante a simulação são avaliados. Dados ficam 30 dias.
   https://learn.microsoft.com/purview/dlp-simulation-mode-learn
3. Dica de política no Outlook, inclusive para anexo, com opção de substituição com justificativa ou de relatar falso positivo.
   https://learn.microsoft.com/purview/dlp-use-notifications-and-policy-tips
4. A dica de política no Outlook para Microsoft 365 é suportada para Brazil CPF number.
   https://learn.microsoft.com/purview/dlp-ol365-win32-policy-tips

## Falta (experiência própria, ainda não feita)
- O teste no laboratório: ver o arquivo `roteiro-teste.md`.
- Nada no post pode afirmar resultado antes do teste. Os trechos entre colchetes só saem depois dele.
- Recursos dependem de licença do Purview; o post não diz que vêm ligados.
