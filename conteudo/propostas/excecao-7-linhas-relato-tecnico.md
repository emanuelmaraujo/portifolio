# Proposta: exceção à regra das 7 linhas para relato técnico com evidência

Status: aplicada em 18/12/2026 no `checar_legenda.py` e em `references/editorial.md`. A regra geral continua sendo 7 linhas; a exceção só vale com a marca e a evidência.

## Quando vale a exceção
Só quando as quatro condições forem verdadeiras:
1. O post relata algo que o Emanuel fez, testou, documentou ou decidiu (primeira pessoa comprovável).
2. A `apuracao.md` da edição liga cada número ou afirmação do relato a uma evidência própria: registro público sanitizado, commit, print tarjado ou roteiro de laboratório com resultado.
3. O texto segue problema → decisão → evidência ou limite → o que o leitor aplica, e declara o limite (laboratório ou produção, tamanho da amostra).
4. A legenda marca a exceção na primeira linha: `<!-- excecao: relato-tecnico -->`.

## O que muda com a exceção
- Até 20 linhas de texto e 1.900 caracteres.
- O gancho tem de caber nos primeiros 210 caracteres (o corte do "ver mais").
- Continua valendo: um convite só no fim, nada de dado interno da cooperativa, e o verificador roda normalmente.

## Sem a marca, ou sem evidência
Volta a regra das 7 linhas. Notícia, alerta e post leve não usam a exceção.

## Mudança no verificador (aplicada)
Em `checar_legenda.py`: se a legenda tiver a marca e a `apuracao.md` da mesma pasta existir com uma tabela de evidências, passar de 7 linhas vira aviso, e acima de 20 linhas, de 1.900 caracteres ou com gancho acima de 210 caracteres é erro. Marca sem tabela de evidências é erro. Sem a marca, continua como antes.
Editar em `.agents/skills/estudio-de-posts/`, depois `npm run skills:sync` e `npm run skills:check`.
