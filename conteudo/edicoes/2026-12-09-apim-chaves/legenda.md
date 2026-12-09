<!-- canal: linkedin -->
A Microsoft corrigiu em 19/11 uma falha crítica no Azure API Management (CVE-2026-139934, nota 9.8), já explorada em ataques.
O detalhe que muda tudo está no próprio aviso: a correção não invalida credenciais que já vazaram. Quem entrou antes pode ter levado segredos de API e acessos guardados no Key Vault.
Se você usa APIM Classic (Developer, Basic, Standard ou Premium): veja o aviso MZK9-GH0 no Azure Service Health, troque credenciais e segredos do APIM e do Key Vault que ele referencia, e investigue o que essas chaves acessam. Tiers v2 e Consumption não foram afetados.
Vale para qualquer incidente: patch fecha a porta, rotação de segredo tira a chave de quem já entrou.
Aviso oficial: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934

<!-- canal: instagram -->
A Microsoft corrigiu uma falha crítica no Azure API Management, já explorada.
Mas a correção não invalida as chaves que já tinham vazado.
Usa APIM Classic? Troque credenciais e segredos (APIM e Key Vault) e investigue o que elas acessam.
Patch fecha a porta. Trocar o segredo tira a chave de quem entrou.
Fonte: Microsoft (MSRC), 03/12.
