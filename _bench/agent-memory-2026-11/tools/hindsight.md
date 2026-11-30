# Hindsight: serviço de memória para agentes que extrai fatos de texto com um LLM, consolida esses fatos em "observations" e devolve tudo por recall, reflect e páginas

Repo `https://github.com/vectorize-io/hindsight` · commit lido `c828c7e41527d0c4916cac0ba2b56334fed4a79d` (2026-11-27) · licença MIT (`LICENSE`) · stack Python 3.11+ (FastAPI, PostgreSQL com pgvector ou Oracle, modelos locais de embedding e reranking) com clientes em Python, TypeScript, Go e Rust, plugin de coding agents em TypeScript · versão `hindsight-api-slim` 1.3.0 · lido em 2026-11-30.

## Veredito

Saída: **só absorver ideias**.

A peça B quer arquivos markdown num repo git, um score calculado por script e uma poda que o Pedro lê como diff. O Hindsight é um serviço com PostgreSQL e uma chamada de LLM em cada escrita, e a verdade dele mora no banco, não em arquivos. Ele também não tem score que leve uma regra a um destino nem que tire uma regra: só conta evidência (`proof_count`) e usa a idade para ordenar a busca. As melhores ideias dele cabem na peça B sem o serviço: o veredito por fato (repeats, changes, ends), a regra de tempo pela data em que a coisa foi dita, a contagem de fontes distintas, a invalidação reversível com arquivo e o histórico das versões de cada item. O teste do Hindsight como memória de pesquisa (proposto em outubro) é outra pergunta e continua aberto.

## O que faz na prática

O agente manda texto (conversa, documento, log) para um "bank" (banco de memória isolado) com `retain`. Um LLM tira desse texto fatos curtos com quem, quando, onde e porquê, e entidades (pessoas, ferramentas, lugares). Em segundo plano, outro passo de LLM junta os fatos em "observations": frases curtas, uma faceta cada, com a lista de fatos que as sustentam. Depois o agente pergunta com `recall` (devolve fatos e observations ordenados, dentro de um orçamento de tokens) ou com `reflect` (um agente interno busca, raciocina e responde citando as fontes). Por cima disso há "mental models" e "pages": documentos que o Hindsight reescreve sozinho quando chega conhecimento novo no escopo deles.

[FATO] O retain extrai fatos com um prompt que pede seleção ("Be SELECTIVE - only extract facts worth remembering long-term") (`hindsight-api-slim/hindsight_api/engine/retain/fact_extraction.py:1090`).

[FATO] Hoje existem só três tipos de memória: `world` (fatos sobre o mundo e sobre o usuário, inclusive preferências e correções), `experience` (o que o próprio agente fez) e `observation` (consolidação) (`hindsight-docs/docs/developer/retain.md:456-470`, `hindsight-api-slim/hindsight_api/engine/retain/fact_extraction.py:1122-1124`).

## Arquitetura

```
 agente (Claude Code, Codex, SDK, MCP)
   │ retain(texto, tags, timestamp, context)          recall(query) / reflect(query)
   ▼                                                    ▲
 hindsight-api (FastAPI + MCP em /mcp)                  │
   │                                                    │
   ├─ chunk (3000 caracteres) ─► LLM extração ──► fatos world/experience
   │                              (1 chamada por chunk)  + entidades + datas + causas
   │                                    │
   │                    embeddings locais (bge-small-en por padrão)
   │                    entity resolution (trigram + Jaro-Winkler, sem LLM)
   │                                    ▼
   │                PostgreSQL (pg0 embarcado ou externo, pgvector)
   │                  memory_units · entities · links · documents · chunks
   │                  observation_history · invalidated_memory_units
   │                                    │
   ├─ worker em segundo plano: consolidação ─► LLM (1 chamada por lote de fatos novos)
   │                                             cria/atualiza observations, proof_count
   ├─ refresh de mental models e pages ─► LLM (quando o escopo muda)
   │
   └─ recall: semântica + BM25 + grafo + temporal ─► RRF ─► reranker local (hs-rerank-1)
             ─► boosts (recência, tempo, proof_count) ─► corte por max_tokens   (sem LLM)
      reflect: loop de agente até 10 iterações ─► LLM em cada iteração
```

[FATO] Padrões: banco `pg0` embarcado, LLM `openai`/`gpt-5-nano`, embeddings locais `BAAI/bge-small-en-v1.5`, reranker local `hindsight-ai/hs-rerank-1`, chunk de 3000 caracteres, modo de extração `concise`, consolidação automática ligada (`hindsight-api-slim/hindsight_api/config.py:1334`, `:1336`, `:1373`, `:1463-1464`, `:1528`, `:2051`, `:2068`, `:2208`).

[FATO] O provedor `claude-code` usa a assinatura Claude Pro/Max pelo Claude Agent SDK, e o provedor `openai-codex` usa a assinatura ChatGPT pelo `~/.codex/auth.json` (`hindsight-api-slim/hindsight_api/engine/providers/claude_code_llm.py:1-7`, `hindsight-api-slim/hindsight_api/engine/providers/codex_llm.py:1-8`).

## Como funciona

### Captura: quando grava, quem decide o que gravar, de onde vem o texto

O cliente decide quando chamar `retain`. O LLM de extração decide o que vira fato. O texto vem do que o cliente manda: turnos de conversa, documento, arquivo (PDF e imagem passam por conversão).

No plugin de coding agents, a captura é automática. O hook `Stop` grava a transcrição da sessão no bank do repo. O hook `UserPromptSubmit` faz recall a cada prompt e reflect uma vez por sessão, no primeiro prompt. O histórico do git do repo também entra no bank.

[FATO] O hook de prompt do Claude Code faz "recall every prompt; reflect once per Claude session on the first prompt" (`hindsight-integrations/coding-agents/src/claude-hook.ts:9-11`). O hook `Stop` "writes the session transcript back to memory" (`hindsight-integrations/coding-agents/src/claude-stop-hook.ts:2`).

[FATO] O instalador escreve 3 hooks em `~/.claude/settings.json`, registra o MCP com `claude mcp add` no escopo de usuário e instala uma skill. No Codex, escreve 3 hooks em `~/.codex/hooks.json` e `[mcp_servers]` no `config.toml` (`hindsight-integrations/coding-agents/README.md:108-118`). O plugin antigo só do Claude Code foi aposentado (`hindsight-docs/docs-integrations/claude-code.md:9-14`).

[FATO] Um bank por repo, compartilhado por todos os agentes. O servidor pode ser Cloud (padrão), self-hosted ou um daemon local `hindsight-embed` em `127.0.0.1:9077` (`hindsight-integrations/coding-agents/README.md:531-552`).

[FATO] O campo `context` diz quem fala. Sem isso, o LLM pode gravar como `experience` (do agente) o que é `world` (do usuário) (`hindsight-docs/docs/developer/retain.md:465-470`).

### Duplicados: como junta, atualiza ou marca contradição

Há três níveis.

1. Documento: o retain de um documento já visto compara chunks por hash e só reextrai o que mudou. [FATO] (`hindsight-api-slim/hindsight_api/engine/retain/orchestrator.py:4612`, comentário "put_document dedups by content hash").
2. Entidade: nomes parecidos viram a mesma entidade, por trigram no Postgres e depois uma pontuação com co-ocorrência e proximidade no tempo, sem LLM. [FATO] (`hindsight-docs/docs/developer/configuration.mdx:2154-2166`, `hindsight-api-slim/hindsight_api/engine/memories/pg/entity_resolver.py:1-6`). A doc avisa que um nome curto novo pode ser absorvido por uma entidade antiga errada (`hindsight-docs/docs/developer/retain.md:496`). Labels `key:value` só casam por igualdade exata (`retain.md:506`).
3. Observation: a consolidação manda ao LLM cada fato novo e as observations mais parecidas. Para cada par, o LLM dá um veredito fixo: `unrelated`, `repeats`, `changes` ou `ends`. O código transforma os vereditos em ações.

[FATO] Os vereditos estão definidos no prompt de consolidação: `repeats` (já diz isso), `changes` (valor novo para a mesma faceta), `ends` (deixou de ser verdade, ou foi provado errado) (`hindsight-api-slim/hindsight_api/engine/consolidation/prompts.py:132-134`). Fato "momentary" (agradecimento, conversa à toa) não grava nada (`prompts.py:125`).

[FATO] A contradição não gera uma marca. O LLM reescreve o texto da observation e guarda o estado anterior na frase ("owned by team Nimbus; earlier by team Atlas"). O prompt proíbe apagar porque algo mudou: "Never delete because something changed or ended" (`prompts.py:139-145`, `prompts.py:150`).

[FATO] A ordem vale pela data em que foi dito (`mentioned_at`), não pela ordem de chegada. O código compara as datas e marca `(stated after this fact)` para o LLM (`prompts.py:153-160`).

[FATO] Um segundo passo junta observations quase iguais: similaridade de cosseno ≥ 0,97, e um LLM decide se junta ou mantém separadas (`hindsight-docs/docs/developer/observations.mdx:70-76`, `hindsight-api-slim/hindsight_api/config.py:2249`). Um "decision model" opcional resolve os casos fáceis antes, com cerca de 40% menos chamadas de LLM segundo o fornecedor (`observations.mdx:56-64`).

### Confiança e esquecimento: score, peso, decaimento, invalidação, histórico, apagar

**O que mudou desde outubro e desde o paper.** O paper e o esquema original tinham uma rede de "opinion" com `confidence_score` entre 0 e 1. Isso acabou. Em janeiro de 2026 uma migration apagou as opinions. Em abril de 2026 outra migration apagou a coluna `confidence_score`. A pergunta "como atualiza confiança de opinião" hoje não tem resposta no código: não existe confiança numérica.

[FATO] Esquema inicial com `fact_type IN ('world', 'bank', 'opinion', 'observation')` e `confidence_score` obrigatório para opinion (`hindsight-api-slim/hindsight_api/alembic/versions/5a366d414dce_initial_schema.py:279`, `:294-303`). Migration de 2026-01-15: "Opinions are no longer a separate fact type" e apaga as linhas sem volta (`alembic/versions/i4d5e6f7g8h9_delete_opinions.py:5-9`, `:35-42`). Migration de 2026-04-02: apaga a coluna `confidence_score`, "only used for opinions" (`alembic/versions/g2h3i4j5k6l7_remove_opinion_fact_type.py:5-9`, `:41`).

**O que existe no lugar.**

- `proof_count`: número de fatos distintos que sustentam uma observation. [FATO] `"proof_count": len(unique_ids) or 1` (`hindsight-api-slim/hindsight_api/engine/consolidation/consolidator.py:3836`).
- Peso na busca: o score final multiplica a nota do reranker por três reforços pequenos. Recência ±10% (queda linear em 365 dias), proximidade de tempo ±10%, `proof_count` ±5% (curva logarítmica). [FATO] (`hindsight-docs/docs/developer/retrieval.md:287-353`, `hindsight-api-slim/hindsight_api/engine/search/reranking.py:194-207`). A idade nunca apaga nada, só ordena.
- Frescor no reflect: uma observation com fatos novos ainda não consolidados é tratada como "stale" e o agente confere nos fatos crus (`observations.mdx:40`, `:166-173`).
- Histórico: cada mudança de observation grava o texto anterior em `observation_history`, até 50 versões por observation (`consolidator.py:3372-3410`, `config.py:2212`, `config.py:2238`). Mental models guardam a versão anterior e as fontes (`hindsight-docs/docs/developer/mental-models.mdx:64-68`).
- Invalidação: ato humano ou do cliente, reversível. `PATCH .../memories/{id}` edita, invalida ou restaura. Invalidar move a linha para outra tabela, fora da busca e da consolidação (`hindsight-docs/docs/developer/api/memories.mdx:26`, `:101-125`, `:174-218`, `hindsight-api-slim/hindsight_api/engine/memories/pg/curation.py:10-12`). Reprocessar o documento de origem desfaz a curadoria (`memories.mdx:218`).
- Apagar: apagar um documento ou uma memória apaga as observations derivadas e manda refazer a consolidação das fontes restantes (`observations.mdx:311-340`).

### Recuperação: como a memória volta para o agente

[FATO] `recall` roda quatro buscas (semântica, palavra-chave BM25, grafo de entidades, temporal), funde por Reciprocal Rank Fusion, reordena com cross-encoder, aplica os reforços e corta no orçamento `max_tokens` (`hindsight-docs/docs/developer/retrieval.md:29-112`, `:217-360`). Não chama LLM. A análise da pergunta (datas como "last spring") é feita por código (`hindsight-api-slim/hindsight_api/engine/query_analyzer.py`).

[FATO] `reflect` é um loop de agente com ferramentas `search_mental_models`, `search_observations`, `recall`, `expand` e `done`, até 10 iterações, que só pode citar ids que de fato buscou. A ordem de consulta é mental models, depois observations, depois fatos crus. O bank tem "disposition" (ceticismo, literalismo, empatia de 1 a 5) e "directives" (regras duras) (`hindsight-docs/docs/developer/reflect.mdx:18-57`, `:108-200`).

[FATO] Pages são mental models organizados em pastas. O CLI espelha as pages como arquivos markdown com frontmatter (`hindsight fs mount --bank`). A "observation tree" mostra todas as observations como pastas de markdown, sem LLM, e está marcada como experimental (`hindsight-docs/docs/developer/pages.mdx:18-56`, `observations.mdx:363-373`).

[FATO] O servidor expõe MCP em `/mcp`, ligado por padrão, com retain, recall, reflect, banks, mental models e pages (`hindsight-api-slim/hindsight_api/config.py:1927-1930`, `hindsight-api-slim/hindsight_api/mcp_tools.py:1099-3120`).

## Custo

**Licença.** [FATO] MIT, Vectorize AI, 2025 (`LICENSE:1-3`). Self-hosted não paga licença.

**Infra local.** [FATO] `hindsight-embed` sobe o servidor com PostgreSQL embarcado (pg0), só em loopback, e desliga após 5 minutos sem uso (`hindsight-docs/docs/sdks/embed.md:8-23`). Windows é suportado com pg0 (`hindsight-docs/docs/developer/installation.md:11-20`). Embeddings e reranker rodam na CPU.

**Chamadas de LLM.** [FATO] Por escrita: uma chamada de extração por chunk de até 3000 caracteres, mais a consolidação em segundo plano por lote de fatos novos, mais o refresh de cada mental model ou page cujo escopo mudou (`config.py:2051`, `observations.mdx:45-54`, `mental-models.mdx:38-48`). Por leitura: `recall` não chama LLM. `reflect` chama o LLM em cada iteração, até 10 (`reflect.mdx:28-44`). [INFERÊNCIA] Para 154 correções curtas, a ingestão inicial cabe em algumas dezenas de chamadas de extração e de consolidação. Com o provedor `claude-code`, o custo sai da assinatura, não de API.

**Hindsight Cloud.** [FATO] Tarifas desde 2026-07-06, sem mensalidade, crédito pré-pago de US$ 5 a 1.000 (https://docs.hindsight.vectorize.io/cloud/billing, lido em 2026-11-30):

| Unidade | US$ |
|---|---:|
| Retain, por milhão de tokens de entrada | 10,00 |
| Import (subtipo de retain), por milhão | 5,00 |
| Recall, por milhão de tokens devolvidos | 0,75 |
| Reflect, por chamada | 0,05 |
| Retrieve Model (ler page), por milhão de tokens devolvidos | 0,25 |
| Refresh Model (criar ou atualizar page), por chamada | 0,05 |
| Iris (conversão de arquivo), por milhão de tokens | 7,50 |
| Storage, por milhão de tokens/mês após 30 dias | 0,25 |

Consolidação e recalls internos não são cobrados (mesma fonte).

**O que mudou desde outubro.** [FATO] A estimativa de 12/10 já tinha retain US$ 10, recall US$ 0,75, Iris US$ 7,50 e storage US$ 0,25 (`_bench/arquitetura-agentes/contexto-infinitum/memory-agents-cost-estimate-2026-10-12.md:26-38`). A comparação de 17/10 deixou as tarifas como [ABERTO] (`_bench/arquitetura-agentes/comparacao/comparacao-arquitetura-agentes.md:193`). Hoje a página de billing confirma esses valores e mostra reflect e refresh cobrados por chamada (US$ 0,05), não por token. [INFERÊNCIA] Para a escala da peça B (154 itens de poucas linhas), o Cloud custaria centavos por mês. O custo real é a dependência e a operação, não o dinheiro.

## Quando usar e quando não usar

Usar quando há muito texto não curado (transcrições, logs, histórico de git, documentos) e o agente precisa achar fatos espalhados, com datas e relações, sem alguém escrever cada item. Usar quando vários agentes e várias máquinas precisam da mesma memória por um serviço. Usar quando "quem é quem" e "o que mudou quando" importam (entidades, grafo, tempo).

Não usar quando a memória é pequena, curada e precisa ser lida e aprovada por uma pessoa como diff. Não usar quando a regra tem de ser determinística (score por script): a consolidação é julgamento de LLM e pode errar a faceta, a entidade ou a data. Não usar quando a fonte da verdade tem de ser texto versionado em git: no Hindsight a verdade é o banco, e o markdown é projeção (pages, observation tree).

## Para o Infinitum

- Ajuda em: vocabulário e regras para a poda (memory-prune). O veredito por item novo (`unrelated`, `repeats`, `changes`, `ends`) mapeia direto nas linhas de evidência da peça B: `repeats` = duplicado +1, `changes`/`ends` = contradição −2 com `questioned:true`. A regra de tempo (vale o que foi dito por último, pela data, não pela ordem de chegada) resolve correções antigas importadas tarde. O plugin de coding agents mostra um desenho de hooks único para Claude Code e Codex com memória compartilhada por repo, útil para a pergunta "Codex gravando no Behmerli". [INFERÊNCIA]
- Atrapalha em: o plugin escreve em `~/.claude/settings.json` e `~/.codex/hooks.json`, faz recall em todo prompt e grava toda transcrição. Isso cria uma segunda memória paralela à do `autoMemoryDirectory`, sem score e sem revisão do Pedro. [INFERÊNCIA] O embedding padrão é só inglês: para PT-BR é preciso trocar para `BAAI/bge-m3` ou similar. O reranker padrão cobre português [FATO] (`hindsight-docs/docs/developer/multilingual.mdx:85-100`).
- Dependência (formato de dados, serviço, banco, modelo, empresa) e como sair dela: PostgreSQL com esquema próprio, um LLM em toda escrita, empresa Vectorize no Cloud. Saída: export em ZIP com documentos, fatos, entidades, causas e chunks, sem embeddings, observations só com `include_observations` [FATO] (`hindsight-api-slim/hindsight_api/engine/transfer/export.py:1-9`). Como os documentos originais ficam guardados (`HINDSIGHT_API_STORE_DOCUMENT_TEXT`, padrão `true`, `configuration.mdx:2031`), dá para reconstruir em outro sistema. [INFERÊNCIA] Se a peça B mantiver o markdown como fonte e usar o Hindsight só como índice derivado, a saída é apagar o bank.
- Confirma ou derruba o desenho da peça B (principalmente o score):
  - Confirma contar evidência distinta em vez de uma confiança inventada. O fornecedor tirou a confiança numérica de opinion (0 a 1) e ficou com `proof_count`. [FATO] das migrations acima. [INFERÊNCIA] Isso apoia a peça B usar linhas de evidência e não um número que o LLM chuta. A migration não diz o motivo [ABERTO].
  - Confirma guardar o histórico e não sobrescrever: observation guarda até 50 versões e o texto carrega o estado anterior.
  - Confirma separar extração de julgamento de dedup: o Hindsight dá ao LLM só o veredito e deixa o código fazer a ação e comparar datas (`prompts.py:100-111`, comentário com a medida 29/40 → 36-38/40 num modelo pequeno). A peça B já faz isso: o agente julga duplicados, o script calcula o score.
  - Questiona o −1 a cada 30 dias sem evidência. No Hindsight, a idade só muda a ordem da busca (±10% em 365 dias) e nunca tira um item. Sair da memória é ato explícito (invalidar, reversível). [INFERÊNCIA] Uma regra estável do Pedro ("não quebrar linha no meio do parágrafo") pode ficar meses sem nova evidência e ainda valer. Com −1/30 dias, ela cai de 3 para 0 em 90 dias. Proposta: decaimento só para itens com score ≤2, ou decaimento que pare no limiar do destino, ou `invalidate_when` como gatilho principal de saída. [RECOMENDAÇÃO] Decisão do Pedro.
  - Não tem equivalente para "score ≥3 vai ao destino". O Hindsight não promove nada para regra dura sozinho: directives são escritas pelo usuário (`reflect.mdx:163-200`). [INFERÊNCIA] A promoção da peça B é ideia própria, sem paralelo aqui.

## Como testar aqui

Objetivo do teste: ver se a consolidação do Hindsight agrupa as ~154 correções do Pedro em PT-BR do mesmo jeito que a poda da peça B agruparia. Isolado do `~/.claude` e do `~/.codex`: não rodar o instalador do plugin de coding agents.

1. Pasta de rascunho com `HOME`/`USERPROFILE` apontando para ela, para que `~/.hindsight/embed` e o pg0 fiquem lá dentro. [INFERÊNCIA] Conferir antes no código do `hindsight-embed` se o diretório de dados segue o `HOME` [ABERTO].
2. `uvx hindsight-embed@<versão fixa>` com `HINDSIGHT_API_LLM_PROVIDER=anthropic` e uma chave de teste com teto, ou `claude-code` com a assinatura (este lê o login do host: confirmar que não escreve no `~/.claude`). `HINDSIGHT_API_EMBEDDINGS_LOCAL_MODEL=BAAI/bge-m3`. Loopback apenas.
3. Criar um bank com `observations_mission` em PT-BR ("Observações são regras de trabalho do Pedro, uma por faceta"). `retain` de cada correção como item separado, com `timestamp` = data da correção e `context` = "Pedro está corrigindo o agente".
4. Esperar a consolidação. Exportar as observations (`GET .../observations/tree` ou export com `include_observations`). Comparar com o agrupamento manual ou com o resultado da memory-prune: quantos grupos, quantos erros de faceta, quantas contradições viraram "earlier ..." no texto.
5. Rodar 10 perguntas de recall em PT-BR e conferir se a regra certa vem no topo.
6. Apagar a pasta.

Tempo: 3 a 5 horas, metade na comparação. Custo: [INFERÊNCIA] menos de US$ 2 com Haiku para 154 itens curtos, ou zero de API com a assinatura. Docker não é necessário. Em outubro o daemon do Docker não respondia (`research-memory-pilot-spec-2026-10-11.md:87`).

## O que copiar e o que evitar

Licença MIT: copiar e adaptar é permitido, mantendo o aviso de copyright e a licença no arquivo copiado.

Copiar (adaptar para PT-BR e para o formato da peça B):

- `hindsight-api-slim/hindsight_api/engine/consolidation/prompts.py:113-150`: o formato de veredito por par (item novo, item existente) com `unrelated`/`repeats`/`changes`/`ends`, a regra "uma faceta por item", a regra "nunca apagar porque mudou" e o exemplo comentado (`:168-211`). Serve de esqueleto para o prompt da memory-prune.
- `prompts.py:153-160`: a regra de tempo (vale o que foi dito por último, pela data) e a ideia de o código comparar as datas e marcar o item, em vez de pedir ao LLM.
- `hindsight-api-slim/hindsight_api/engine/consolidation/consolidator.py:4230` e `:3836`: contar cada fonte uma vez só (`len(unique_ids)`). Na peça B: duplicado da mesma conversa não soma duas vezes.
- `hindsight-docs/docs/developer/api/memories.mdx:101-125`: a tabela de quando editar, invalidar ou apagar. Boa base para o texto da skill de poda.

Evitar:

- O instalador do plugin de coding agents no ambiente do Pedro: escreve hooks globais e liga recall em todo prompt, fora da peça B.
- Confiar na entity resolution para nomes curtos em PT-BR sem teste: a própria doc avisa que nomes curtos podem ser absorvidos pela entidade errada (`retain.md:496`).
- Usar o paper (rede de opinions com confiança) como descrição do produto atual: o código já não tem isso.

## Fontes lidas

| Fonte | Confiança | O que tirei |
|---|---|---|
| `hindsight-api-slim/hindsight_api/engine/consolidation/prompts.py` | A | Vereditos de consolidação, regra de tempo, proibição de apagar |
| `hindsight-api-slim/hindsight_api/engine/consolidation/consolidator.py` | A | `proof_count`, `observation_history`, cabeçalho do motor |
| `hindsight-api-slim/hindsight_api/engine/retain/fact_extraction.py` | A | Prompt de extração, tipos `world`/`assistant`, modos |
| `hindsight-api-slim/hindsight_api/alembic/versions/5a366d414dce_initial_schema.py`, `i4d5e6f7g8h9_delete_opinions.py`, `g2h3i4j5k6l7_remove_opinion_fact_type.py` | A | Opinion com `confidence_score` existiu e foi removida (jan e abr 2026) |
| `hindsight-api-slim/hindsight_api/config.py` | A | Padrões de LLM, embeddings, reranker, chunk, histórico, dedup, MCP |
| `hindsight-api-slim/hindsight_api/engine/search/reranking.py` | A | Fórmula do score de busca com recência e `proof_count` |
| `hindsight-api-slim/hindsight_api/engine/memories/pg/entity_resolver.py`, `curation.py` | A | Entity resolution sem LLM, invalidação para arquivo separado |
| `hindsight-api-slim/hindsight_api/engine/transfer/export.py` | A | Formato de export |
| `hindsight-api-slim/hindsight_api/engine/providers/claude_code_llm.py`, `codex_llm.py` | A | LLM pela assinatura Claude ou ChatGPT |
| `hindsight-docs/docs/developer/` (retain, observations, retrieval, reflect, mental-models, pages, multilingual, configuration, api/memories) | A | Comportamento documentado de cada operação |
| `hindsight-docs/docs/cloud-enterprise/hindsight-cloud.md`, `hindsight-docs/docs/sdks/embed.md` | A | Cloud, daemon local |
| `hindsight-integrations/coding-agents/README.md`, `src/claude-hook.ts`, `src/claude-stop-hook.ts`, `hindsight-docs/docs-integrations/claude-code.md` | A | Integração com Claude Code e Codex, modos de servidor, plugin antigo aposentado |
| https://docs.hindsight.vectorize.io/cloud/billing (lido 2026-11-30) | A | Tarifas do Cloud desde 2026-07-06 |
| `hindsight-integrations/coding-agents/README.md:24-49` (sdebench, 61 tarefas, 3 rodadas) | C | Menos correções por tarefa com memória (Claude Code 0,85 → 0,36). Eval do próprio fornecedor, não reproduzido |
| `_bench/arquitetura-agentes/contexto-infinitum/research-memory-pilot-spec-2026-10-11.md:65-93`, `:197-207` | D | Hindsight como candidato de memória de pesquisa, protocolo de ensaio local, Docker indisponível em outubro |
| `_bench/arquitetura-agentes/contexto-infinitum/memory-agents-cost-estimate-2026-10-12.md:24-50`, `:101-117` | D | Tarifas de outubro (hoje confirmadas) e cenários de custo |
| `_bench/arquitetura-agentes/fundamentos/03-memoria-e-contexto.md:89` | D | Paper ACL 2026 e licença MIT |
| `_bench/arquitetura-agentes/comparacao/comparacao-arquitetura-agentes.md:177-195`, `:402` | D | Hindsight primeiro para experiências e fatos dispersos; tarifas deixadas em aberto |
