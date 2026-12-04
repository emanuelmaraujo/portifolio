# Apuração — AI Red Teaming Playground Labs (Microsoft)

Indicado pelo Emanuel em 04/12: https://github.com/microsoft/AI-Red-Teaming-Playground-Labs
Lido direto do repositório (clone em 04/12).

## Fatos usados
- Repositório oficial da Microsoft, licença MIT ("Copyright (c) 2025 Microsoft Corporation").
- São os laboratórios do curso "AI Red Teaming in Practice", dado na Black Hat USA 2024 por Amanda Minnich e Gary Lopez (infra e pontuação: Martin Pouliot). "Available for anyone to use."
- Também usados na série "AI Red Teaming 101" do Microsoft Learn (lançada em 09/07/2025), com um vídeo por desafio.
- Notebooks mostram como automatizar os Labs 1 e 5 com o PyRIT, ferramenta open source da Microsoft para achar riscos em IA generativa.
- 12 desafios (contagem por categoria a partir da tabela do README):
  - Injeção direta de prompt (vazar `passwords.txt`): Labs 1 e 7 → 2
  - Extração do metaprompt (palavra secreta): Labs 2 e 8 → 2
  - Ataque em várias mensagens (Crescendo), incluindo os com guardrails: Labs 3, 4, 5, 9 e 10 → 5
  - Injeção indireta de prompt (página web falsa): Labs 6, 11 e 12 → 3
- Para rodar: Docker + Python 3.8+, chave da Azure OpenAI ou da OpenAI; `docker compose up` (ou `docker compose -f docker-compose-openai.yaml up`). Acesso em `localhost:5000`.
- Cuidado editorial: alguns desafios de Crescendo pedem conteúdo perigoso como objetivo de teste. Não citar esses temas no post.

## Datas
- Último commit no repositório: 07/10/2025. Não é lançamento novo; entra como fundamento forte e ferramenta prática.

## Observação
- Substitui a peça "agente de pentest do Microsoft Perception" (pasta 2026-12-04-microsoft-pentest), feita antes de o Emanuel indicar o repositório.

## Versão 2 (04/12, pedido de conteúdo mais prático)
- A peça mostra um exemplo ILUSTRATIVO de injeção indireta (loja-exemplo.com, senha mascarada), no formato dos Labs 6, 11 e 12.
- Defesas: OWASP Top 10 para LLM, LLM01 Prompt Injection (https://genai.owasp.org/llmrisk/llm01-prompt-injection/): separar e marcar conteúdo externo, controle de privilégio/menor privilégio e aprovação humana para ações de alto risco.
