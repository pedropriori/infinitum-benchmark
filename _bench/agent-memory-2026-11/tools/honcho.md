# Honcho: servidor de memória que um LLM preenche sozinho com conclusões sobre cada participante de uma conversa

Repo `https://github.com/plastic-labs/honcho` · commit lido `1747caf8a388a8efde8fecee9056fc5dc28c473d` (2026-11-25, versão 3.7.0) · licença AGPL-3.0 · stack Python 3 (FastAPI, SQLAlchemy), Postgres com pgvector, Redis opcional, worker em segundo plano, SDKs Python e TypeScript, servidor MCP em TypeScript · lido em 2026-11-30.

## Veredito
Saída: **só absorver ideias**. O Honcho guarda a memória num banco Postgres, fora do git, e um LLM decide sozinho o que gravar a partir de cada mensagem. Isso é o contrário da peça B, em que o arquivo markdown é a verdade e o Pedro lê o diff. O Honcho não tem score nem decaimento por tempo: só um contador de reforço (`times_derived`) e apagamento brando. Três ideias valem a cópia em texto próprio: o contador de reforço por duplicado, o nível `contradiction` que exige pelo menos duas fontes citadas, e o histórico de cada consolidação com o antes e o depois.

## O que faz na prática
O Honcho é um serviço HTTP. A aplicação manda para ele as mensagens de uma conversa. Em segundo plano, um LLM lê as mensagens e escreve frases curtas sobre cada participante, chamadas «conclusões» (no código, «observations»). Depois, a aplicação pergunta ao Honcho o que ele sabe sobre a pessoa, e recebe as conclusões, um resumo da sessão, um «peer card» ou uma resposta em texto escrita por outro LLM. [FATO] `CLAUDE.md:11-19`, `CLAUDE.md:150-156` (repo do Honcho).

Os conceitos têm estes nomes. Um «workspace» é a raiz de tudo. Um «peer» é qualquer participante, humano ou agente. Uma «session» é uma conversa com um ou mais peers. Uma «message» é uma fala ou um dado. Uma «collection» junta as conclusões que um peer (o «observer») tem sobre outro peer (o «observed»). A «representation» é o conjunto dessas conclusões. [FATO] `CLAUDE.md:31-37`.

O «deriver» é o worker que tira conclusões das mensagens. O «dreamer» é o worker que, de tempos em tempos, relê as conclusões, junta, apaga as velhas e faz novas inferências. A «dialectic API» (`POST /peers/{peer_id}/chat`) é um agente com ferramentas de busca que responde perguntas sobre um peer. [FATO] `CLAUDE.md:164-208`.

## Arquitetura

```
 aplicação / plugin (Claude Code, Codex, Cursor, MCP)
        │  POST /v3/.../sessions/{id}/messages
        ▼
 ┌────────────── API (FastAPI) ──────────────┐
 │ grava message + item na fila (1 transação)│
 │ /peers/{id}/chat ─► Dialectic (tool loop, │──► LLM (padrão gpt-5.4-mini),
 │                     1 a 10 iterações)      │    5 níveis: minimal..max
 │ /peers/{id}/context, /representation,     │
 │ /conclusions (lista, busca, cria, apaga)  │──► embeddings (text-embedding-3-small)
 └───────────────────────────────────────────┘
        │ fila no Postgres (queue, queue_item_batches)
        ▼
 ┌────────────── Deriver worker ─────────────┐
 │ Deriver: 1 chamada de LLM por lote        │──► LLM (padrão gpt-5.4-mini; na nuvem,
 │   → conclusões «explicit» com citações    │    modelo próprio Neuromancer XR)
 │ Summarizer: resumo a cada 20 e 60 msgs    │──► LLM
 │ Dreamer (≥50 novas explicit, ≥8 h, ocioso │──► LLM com ferramentas:
 │   60 min): Deduction + Induction          │    Deduction até 12 iterações,
 │   cria deductive/inductive/contradiction, │    Induction até 10
 │   apaga as velhas, reescreve peer card    │
 │ Reconciler: gera embeddings pendentes     │──► embeddings
 └───────────────────────────────────────────┘
        ▼
 Postgres + pgvector: documents (conclusões), collections (observer×observed),
 peer card, dream history, messages, sessions. Redis: cache (opcional).
```

[FATO] Processos e papéis: `CLAUDE.md:150-156`. Modelo padrão do deriver: `src/config.py:999-1008`. Modelo padrão dos cinco níveis da dialectic e as iterações: `src/config.py:1139-1170`. Gatilho do dream: `src/config.py:1514-1516`. Iterações do dreamer: `src/config.py:1524-1525`. Serviços do compose: `docker-compose.yml.example:12-138`. Neuromancer XR na nuvem: `docs/v3/documentation/core-concepts/reasoning.mdx:54`.

## Como funciona

### Captura: quando grava, quem decide o que gravar, de onde vem o texto
A captura é automática e total. Cada mensagem que entra pela API vai para a fila na mesma transação. [FATO] `CHANGELOG.md:31`. O deriver pega um lote de mensagens e faz uma única chamada de LLM com saída estruturada. [FATO] `src/deriver/deriver.py:185-216`. Quem decide o que gravar é o LLM, guiado por um prompt: extrair «fatos atômicos explícitos» só das mensagens do peer-alvo, citar os índices das mensagens que sustentam cada fato, não gravar cumprimentos nem agradecimentos, não repetir o mesmo fato com outras palavras. [FATO] `src/deriver/prompts.py:67-87`. Cada conclusão tem `source_indices`, ou seja, a prova volta até a mensagem de origem. [FATO] `src/utils/representation.py:95-105`. O operador pode acrescentar instruções próprias ao prompt por workspace ou peer, até 2000 tokens. [FATO] `CLAUDE.md:175`.

O texto vem das mensagens que o cliente manda. No plugin do Claude Code, um hook envia as falas do usuário e do assistente, e de forma opcional resumos de uso de ferramenta e eventos de git. [FATO] `docs/v3/guides/integrations/claude-code.mdx:117-125`. O agente também pode gravar uma conclusão de forma explícita (`create_conclusions` no MCP). [FATO] `mcp/README.md` (seção Available Tools).

O dreamer é a segunda captura. Ele roda quando há pelo menos 50 conclusões «explicit» novas, 8 horas depois do último dream e após 60 minutos sem atividade. [FATO] `src/config.py:1514-1516`. Ele cria conclusões de nível `deductive`, `inductive` e `contradiction` e reescreve o peer card. [FATO] `CLAUDE.md:189-201`. O peer card tem no máximo 40 linhas, cada uma com um prefixo `IDENTITY:`, `ATTRIBUTE:`, `RELATIONSHIP:` ou `INSTRUCTION:`. `INSTRUCTION:` só entra quando o usuário disse a regra de forma explícita. [FATO] `src/dreamer/specialists.py:191-219`, `src/utils/agent_tools.py:49`.

[INFERÊNCIA] Para o Pedro, a captura total é o problema: toda frase vira candidata a conclusão, e uma correção («não faz assim») fica misturada com fatos sem valor. O Honcho não distingue uma correção de comportamento de um fato biográfico, a não ser pelo prefixo `INSTRUCTION:` no peer card.

### Duplicados: como junta, atualiza ou marca contradição
Há três camadas.

A primeira é a duplicata exata. O texto é comparado depois de tirar espaços e passar para minúsculas. A comparação nunca cruza níveis, e para o nível `explicit` nunca cruza sessões. [FATO] `src/crud/document.py:626-659`. Quando a duplicata exata existe, o Honcho não cria linha nova: ele soma 1 ao `times_derived` da linha antiga. [FATO] `src/crud/document.py:899-911`, `src/crud/document.py:1706`.

A segunda é a duplicata semântica, ligada por padrão (`DERIVER.DEDUPLICATE = True`). [FATO] `src/config.py:1011`. O Honcho busca o vizinho mais próximo (top 1) com distância de cosseno até 0,05. [FATO] `src/crud/document.py:371-372`. Se acha, escolhe um sobrevivente sem LLM: o texto com mais tokens próprios ganha (cada token que o outro não tem vale 10), e o empate fica com o novo. O perdedor sai e o sobrevivente herda o `times_derived` somado. [FATO] `src/crud/document.py:1792-1812`, `src/crud/document.py:918-959`.

A terceira é o dreamer, com julgamento de LLM. O prompt da DeductionSpecialist manda tratar «atualização de conhecimento» como prioridade: quando o mesmo fato tem valores diferentes em datas diferentes, criar uma conclusão nova e apagar a velha na hora. Quando duas afirmações não podem ser verdade ao mesmo tempo e não são uma atualização, criar uma conclusão de nível `contradiction`. [FATO] `src/dreamer/specialists.py:899-914`. Uma `contradiction` precisa citar pelo menos duas conclusões. [FATO] `src/schemas/internal.py:119-123`, `src/utils/agent_tools.py:820`. Na leitura, o prompt da dialectic proíbe escolher um lado: a resposta apresenta as duas versões e deixa a contradição aberta. [FATO] `src/dialectic/prompts.py:283-293`.

[INFERÊNCIA] Quem decide se é atualização ou contradição é o LLM do dreamer, sem regra escrita e sem revisão humana. A contradição não rebaixa nada: ela vira mais uma conclusão ao lado das duas originais.

### Confiança e esquecimento: score, peso, decaimento, invalidação, histórico, apagar
Não há score, peso de confiança nem decaimento por tempo. O único sinal numérico é `times_derived`, um inteiro que sobe a cada duplicata. [FATO] `src/models.py:846`. Ele serve para ordenar «as mais reforçadas primeiro» na leitura. [FATO] `src/crud/representation.py:535-560`. Nenhum campo baixa com o tempo, e nenhum campo marca «questionada».

O esquecimento é por apagamento brando: a linha ganha `deleted_at` e o reconciler limpa o vetor depois. [FATO] `src/models.py:859`, `src/crud/document.py:1178-1215`. Quem apaga é o dreamer (ferramenta `delete_observations`), o cliente pela API ou a remoção da sessão. [FATO] `src/utils/agent_tools.py:588-597`.

O histórico existe. Cada dream grava as conclusões criadas e removidas e o peer card antes e depois, legíveis pela API de dreams. O padrão agora é guardar para sempre. [FATO] `src/config.py:1556-1559`, `CHANGELOG.md:20`, `src/models.py:1534-1535`. O Honcho também liga cada conclusão derivada às premissas (árvore de raciocínio), e a dialectic percorre essa árvore com `get_reasoning_chain`. [FATO] `CLAUDE.md:199`, `src/dialectic/prompts.py:270-274`.

### Recuperação: como a memória volta para o agente
Há quatro caminhos. O `context` devolve resumo da sessão, mensagens recentes, peer card e conclusões escolhidas por busca semântica, por recência e por `times_derived`, sem LLM. [FATO] `src/crud/representation.py:250-330`, `src/crud/representation.py:432-560`. A dialectic (`chat`) é um agente com até sete ferramentas de busca que escreve uma resposta. [FATO] `CLAUDE.md:177-187`. A busca direta em conclusões é `query_conclusions`. O plugin do Claude Code injeta, no início da sessão, diretrizes, resumo e peer card, e a cada prompt um `userContext` buscado por similaridade com a pergunta. [FATO] `docs/v3/guides/integrations/claude-code.mdx:164-195`.

[FATO] Integração com Claude Code: plugin `plastic-labs/claude-honcho` instalado por `/plugin marketplace add`, com hooks, ferramentas MCP e a skill `/honcho:interview`. Ele grava a configuração em `~/.honcho/config.json`. `docs/v3/guides/integrations/claude-code.mdx:47-91`. Integração com Codex: `@honcho-ai/codex-honcho`, que grava hooks, MCP e skill em `~/.codex`. `docs/v3/guides/integrations/codex.mdx:49-56`. Servidor MCP hospedado em `https://mcp.honcho.dev` e local por stdio ou HTTP. `mcp/README.md:1-30`. O código do plugin do Claude Code fica em outro repo e não foi lido. [ABERTO]

## Custo
Infra para rodar local: API, worker deriver, Postgres com pgvector e Redis (opcional), quatro ou cinco contêineres. [FATO] `docs/v3/contributing/self-hosting.mdx:10`, `docs/v3/contributing/self-hosting.mdx:162`, `docs/v3/contributing/self-hosting.mdx:190`. Precisa de uma chave de LLM com chamada de ferramentas. O padrão é `openai / gpt-5.4-mini` e `text-embedding-3-small`. Qualquer endpoint compatível com OpenAI serve, inclusive Ollama. [FATO] `docs/v3/contributing/self-hosting.mdx:45`.

Chamadas de LLM por escrita: uma chamada de deriver por lote de mensagens, mais um embedding por conclusão, mais o resumo a cada 20 e 60 mensagens. [FATO] `CLAUDE.md:168`, `CLAUDE.md:203-208`. A cada dream, dois agentes com até 12 e 10 iterações de ferramentas. [FATO] `src/config.py:1524-1525`. Por leitura: `context` não chama LLM, só embedding da consulta. [INFERÊNCIA] por `src/crud/representation.py:432-492`. `chat` faz de 1 a 10 iterações conforme o nível. [FATO] `src/config.py:1145-1169`.

Preço da nuvem (Honcho Cloud), lido em https://honcho.dev em 2026-11-30: ingestão US$ 2,00 por milhão de tokens guardados, com o dream incluído. Leituras de `context()` sem custo. `chat()` custa US$ 0,001 (minimal), 0,01 (low), 0,05 (medium), 0,10 (high) ou 0,50 (max) por pergunta. Conta nova ganha US$ 5 e, com cartão, mais US$ 5 por mês. [FATO] https://honcho.dev (2026-11-30).

[INFERÊNCIA] Para o volume do Pedro, o custo da nuvem é baixo se só as correções entrarem. Se o plugin mandar toda conversa do Claude Code e do Codex, o custo depende do tamanho das conversas e não das 154 correções. Cada prompt com `dialectic` ligado no nível medium custa US$ 0,05.

Licença: AGPL-3.0. [FATO] `LICENSE:1-2`. [INFERÊNCIA] Usar o serviço não obriga nada. Copiar código para dentro de um repo do Infinitum obriga a liberar esse código sob AGPL se ele for distribuído ou servido em rede.

## Quando usar e quando não usar
Usar quando uma aplicação conversa com muitos usuários finais e precisa de um modelo de cada um sem curadoria humana, por exemplo um bot de atendimento ou um companheiro de conversa. Usar quando vários agentes e pessoas dividem sessões e cada um precisa saber o que o outro sabe (observer × observed). [INFERÊNCIA]

Não usar quando a memória precisa ser legível, revisável e versionada por uma pessoa, ou quando uma regra precisa de prova de aprovação antes de valer. Não usar quando não se quer manter Postgres, worker e fila, ou mandar toda conversa para um terceiro. [INFERÊNCIA]

## Para o Infinitum
- Ajuda em: lembrar fatos do Pedro que ninguém escreveu como correção (projetos atuais, preferências ditas de passagem), nos dois agentes, com o mesmo `~/.honcho/config.json` para Claude Code e Codex. [INFERÊNCIA] Isso resolve o desejo de o Codex gravar no mesmo lugar, mas fora do Behmerli.
- Atrapalha em: a memória sai do git e do markdown. O Pedro não lê um diff, lê uma API. Não existe score, `questioned`, `destination` nem `invalidate_when`. O LLM apaga conclusões sem pedir. Toda conversa vai para a nuvem da Plastic Labs, ou exige uma pilha local com Docker em Windows e Mac. [INFERÊNCIA]
- Dependência (formato de dados, serviço, banco, modelo, empresa) e como sair dela: dados num schema próprio de Postgres com pgvector, ou na nuvem da Plastic Labs. Saída pela API `list_conclusions` e pelo histórico de dreams, exportando para markdown. A nuvem usa o modelo próprio Neuromancer XR, que não roda local. [INFERÊNCIA] com base em `mcp/README.md` (Conclusions) e `docs/v3/documentation/core-concepts/reasoning.mdx:54`.
- Confirma ou derruba o desenho da peça B (principalmente o score): confirma três partes. (1) «Duplicado +1» é o mesmo mecanismo do `times_derived`, que existe no Honcho e serve para ordenar. (2) Marcar contradição sem escolher um lado e citar as duas fontes é o que o Honcho faz com o nível `contradiction` e com o prompt da dialectic. Isso apoia `questioned:true` em vez de apagar. (3) Guardar o antes e o depois de cada consolidação apoia o diff da memory-prune. Não confirma o decaimento de −1 a cada 30 dias: o Honcho não tem decaimento e confia em apagar por julgamento do LLM. Não há dado no repo que meça se decaimento ajuda. [INFERÊNCIA]

[RECOMENDAÇÃO] Na peça B, separar «atualização» de «contradição» como o prompt do dreamer faz: atualização substitui a regra antiga com evidência (sem −2), contradição marca `questioned:true` e −2. Hoje a peça B trata as duas do mesmo jeito.

[RECOMENDAÇÃO] Na memory-prune, para juntar duplicados, usar a regra do Honcho como pré-filtro barato antes do julgamento do agente: texto igual após normalizar soma +1 sem LLM. Similaridade de 0,05 de distância de cosseno exigiria embeddings, o que a peça B não tem: deixar para o agente.

## Como testar aqui
Isolado do `~/.claude` e do `~/.codex` do Pedro, em cerca de 1 hora, com custo zero ou abaixo de US$ 1.

1. Numa pasta de rascunho, clonar de novo ou usar `sources/honcho` só para leitura. Rodar a pilha local com o provedor falso (`src/mock_provider`) para ver o fluxo sem custo: `LLM_OPENAI_API_KEY=x`, `LLM_OPENAI_BASE_URL=http://localhost:8106/v1` e a terceira variável de embedding que a doc pede. [FATO] `docs/v3/contributing/self-hosting.mdx:70-93`. O provedor falso não gera conclusões reais, então esse passo só prova que a pilha sobe.
2. Para ver conclusões reais, usar uma chave da nuvem com os US$ 5 grátis, num workspace `bench-memory`. Mandar pelo SDK Python 30 mensagens tiradas das correções reais do Pedro (`Behmerli/Contexts/pedro-priori/feedback/`), incluindo duas que se contradizem e duas que se repetem.
3. Chamar `schedule_dream`, depois `list_conclusions` e `get_dream`. Medir: quantas correções viraram conclusão, se os duplicados subiram `times_derived`, se a contradição virou `contradiction` ou se o LLM apagou uma das duas.
4. Não instalar o plugin do Claude Code nem o do Codex na máquina do Pedro. Se for preciso testar o plugin, usar `CLAUDE_CONFIG_DIR` e `HOME` apontando para uma pasta temporária, porque o plugin grava em `~/.honcho/config.json` e o do Codex grava em `~/.codex/config.toml`.
5. Apagar o workspace no fim (pedir ao Pedro antes, porque o apagamento é sem volta).

## O que copiar e o que evitar
A licença AGPL-3.0 não permite copiar código para um repo fechado sem liberar o derivado sob AGPL. Copiar a ideia e reescrever.

- Copiar a ideia: contador de reforço por duplicata exata normalizada (`src/crud/document.py:626-659`, `src/crud/document.py:899-911`).
- Copiar a ideia: contradição como item próprio que cita pelo menos duas fontes (`src/schemas/internal.py:119-123`).
- Copiar a ideia: regra de leitura «não escolha um lado, mostre os dois» (`src/dialectic/prompts.py:283-293`).
- Copiar a ideia: separar «atualização de conhecimento» de «contradição» (`src/dreamer/specialists.py:899-914`).
- Copiar a ideia: cada fato cita a mensagem de origem antes de afirmar («cite-first») (`src/utils/representation.py:95-105`, `src/deriver/prompts.py:81`).
- Copiar a ideia: peer card com prefixos fixos e `INSTRUCTION:` só quando dito de forma explícita (`src/dreamer/specialists.py:199-219`).
- Copiar a ideia: histórico de cada consolidação com antes e depois (`src/config.py:1556-1559`).
- Evitar: LLM que apaga conclusão sem revisão humana (`src/dreamer/specialists.py:905`).
- Evitar: escolher o sobrevivente de um duplicado pelo texto mais longo (`src/crud/document.py:1792-1812`): o texto mais longo não é o mais certo.
- Evitar: captura de toda mensagem, que mistura correção com conversa (`src/deriver/prompts.py:78`).

## Fontes lidas
| Fonte | Confiança | O que tirei |
|---|---|---|
| `src/deriver/deriver.py`, `src/deriver/prompts.py` | A | Uma chamada de LLM por lote, regras de extração, citações |
| `src/crud/document.py` | A | Duplicata exata e semântica, limiar 0,05, escolha do sobrevivente, apagamento brando, `times_derived` |
| `src/crud/representation.py` | A | Leitura por busca semântica, recência e reforço |
| `src/dreamer/specialists.py`, `src/dreamer/dream_scheduler.py` | A | Atualização × contradição, peer card, gatilho do dream |
| `src/dialectic/prompts.py` | A | Regra de leitura de contradições |
| `src/config.py`, `src/models.py`, `src/schemas/internal.py`, `src/utils/agent_tools.py`, `src/utils/representation.py` | A | Modelos padrão, limiares, campos, histórico |
| `CLAUDE.md`, `CHANGELOG.md` (3.7.0) do repo | A | Arquitetura, agentes, mudanças recentes |
| `docs/v3/guides/integrations/claude-code.mdx`, `codex.mdx`, `mcp/README.md` | A | Plugins de Claude Code e Codex, ferramentas MCP, injeção |
| `docs/v3/contributing/self-hosting.mdx`, `docker-compose.yml.example`, `docs/v3/documentation/core-concepts/reasoning.mdx` | A | O que roda local, requisitos, Neuromancer XR |
| https://honcho.dev (2026-11-30) | A | Preço da nuvem e créditos grátis |
