# Roteiro do teste (laboratório, dados fictícios)

Pré-requisitos: tenant de laboratório ou desenvolvedor do Microsoft 365, separado da cooperativa. Duas contas de teste internas e um endereço externo seu. Licença que inclua DLP no Exchange.

## Dados
1. Planilha A, `clientes-ficticios.xlsx`: 20 linhas, colunas Nome (fictício), CPF e Cidade. CPFs gerados só para teste, com dígito verificador válido.
2. Planilha B: as mesmas linhas, mas sem a palavra "CPF" no cabeçalho (a coluna se chama "Documento").
3. Planilha C (controle): só nomes e cidades, sem CPF.

Cuidado: um CPF com dígito válido pode pertencer a alguém de verdade. Use só no laboratório e tarje todos os números nos prints.

## Regra
Portal do Purview › Prevenção contra perda de dados › Políticas › Criar política › Personalizada.
- Local: só Exchange.
- Condição: o conteúdo contém Brazil CPF Number (alta confiança, 1 ou mais) **e** o conteúdo é compartilhado com pessoas de fora da organização.
- Ação: restringir acesso / bloquear, com dica de política e substituição com justificativa.
- Modo: simulação primeiro, com dicas na simulação.

## Testes (anote data, hora e o que viu)
| # | Envio | Esperado | Observado |
|---|---|---|---|
| 1 | Simulação: planilha A para o e-mail externo | aparece no painel da simulação | |
| 2 | Simulação: planilha C para o e-mail externo | não aparece | |
| 3 | Aplicação ligada: planilha A para o e-mail externo | dica no Outlook e bloqueio | |
| 4 | Aplicação ligada: planilha A para a conta interna | entregue | |
| 5 | Aplicação ligada: planilha B (sem "CPF") para o e-mail externo | provavelmente não bloqueia em alta confiança: confirmar | |
| 6 | Substituição com justificativa no teste 3 | entregue e registrado | |

## Prints para o post (tarjados)
- A dica de política no Outlook (teste 3).
- A linha do evento no Activity explorer ou no painel da simulação, sem nome de tenant nem e-mail real.

Depois do teste: preencha os colchetes da legenda só com o que viu, e diga que foi em laboratório.
