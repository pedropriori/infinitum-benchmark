# Desperdício de contexto e custo: análise e plano (2026-10-06)

Relatório da task «Analisar desperdício de contexto e custo: MCP, boot, sessões e modelo» (4e953ac2). Parte dos dados de `otimizacao-custo-qualidade-dados-2026-10-06.md` (mesma pasta). **Nada foi implementado.** Cada item da seção 9 vira task própria depois da revisão do Pedro.

Marcadores: **[M]** = medido nos transcripts ou no código, com o script citado; **[E]** = estimativa, com a conta ao lado.

Termos novos:
- **peso de permanência**: um resultado de tool fica no contexto até o fim da sessão e é relido a cada chamada seguinte. Peso = caracteres × chamadas que ainda vêm depois. Exemplo: um `list_tasks` de 49 mil caracteres na chamada 10 de uma sessão de 110 chamadas pesa 49k × 100.
- **perda de cache**: chamada em que o cache do prompt expirou e o contexto inteiro é gravado de novo (cache write, 40× o preço da leitura no Opus 5.5).

## 0. Resumo

1. **O MCP não é o maior desperdício.** Em peso de permanência, ler arquivo (Read + `cat`/`sed`/`head`) é ~45% do que o contexto carrega; buscar/listar no shell, ~12%; o MCP inteiro, ~16% [M]. O `list_tasks` sozinho é 7,4%, o maior item do MCP.
2. **As hipóteses do MCP se confirmam em parte.** Há eco em `update_task` e `checkpoint` [M]. O `list_tasks` **tem** teto (50, máximo 200), mas não tem filtro "só abertas" nem formato compacto, então o agente pede 200 sem filtro e 38% dos itens que voltam são tasks fechadas [M]. O `get_context` **não** é chamado depois do brief [M]: a hipótese 5 cai.
3. **O `AGENTS.md` da raiz não entra no boot** das sessões abertas em subpastas (core, education, labs, creator) [M]. O `@AGENTS.md` do `CLAUDE.md` pai não é expandido. Por isso o agente o relê: 13 leituras desde 03/10 [M]. O problema é de **qualidade** (as regras não estão no contexto), não só de custo.
4. **Contexto longo não piorou a qualidade nos indicadores medidos.** Erro de tool e correção do Pedro por mensagem não sobem acima de 250k [M]. A amostra é pequena e os indicadores são indiretos; o teto do G2 em 300k fica como está.
5. **O dinheiro está em três lugares** (Claude, 03/10 a 06/10: US$ 192,69 em 29 sessões [M]): reler o contexto (47%), gravar cache (32,5%) e saída (20,5%). Dez por cento do custo desde 26/09 são **perdas de cache depois de mais de 1 h parado** (23 casos, US$ 33,7) [M]. É a economia mais barata da lista.
6. A régua do documento de dados estava errada: o certo é **~2,2 caracteres por token**, não 3,5 (mediana de 483 amostras [M]). O MCP consome ~60% mais tokens do que o documento estimou.

## 1. Método

- Fonte: transcripts em `~/.claude/projects/C--Users-kadil-Documents-Projects-Infinitum*/` (88 sessões principais, 22/09 a 06/10; a cópia 54b5e532 de 1b1a636c foi descartada) e rollouts do Codex em `~/.codex/sessions/2026/` com cwd no Infinitum. A janela "recente" começa em 03/10, quando o hook já injetava o brief: 29 sessões Claude.
- Scripts (Python, só leitura): `_bench/desperdicio-2026-10-06/` neste repo. `analyze.py` (tabela por sessão), `persist.py` (peso de permanência), `files.py` (arquivos lidos e relidos), `quality.py` (qualidade × faixa de contexto e × modelo), `mcp_detail.py` (entradas e sequências do MCP, duração dos hooks), `compose.py` (composição das sessões longas), `calib.py` (régua), `kinds.py` (custo por tipo de task), `human.py` (mensagens do Pedro com o contexto do momento).
- **Régua de tokens [M]:** `calib.py` mede o aumento do contexto entre duas chamadas seguidas quando entra um único resultado de tool acima de 6 mil caracteres. Mediana: 2,22 car/token para texto (n=427) e 2,12 para JSON (n=56). Texto em inglês (lista de skills) rende ~3,2 car/token: os 31,2 mil caracteres da lista de skills batem com os 9,8k tokens do `/context`. Para português, JSON e uuids, use 2,2.
- Custo: preços de `harness.config.json` (`pricing_usd_per_mtok`), cache de 1 h no Claude (é o que o app usa). É régua equivalente a API; a assinatura não cobra por token.

## 2. As hipóteses da seção 3, uma a uma

### H1. `list_tasks` sem limite e sem formato compacto: **parcialmente confirmada**

O código (`mcp/src/harness/tasks.ts:354`) tem `LIMIT` (padrão 50, máximo 200 em `server.ts`) e devolve `total/shown/note`. O que falta:

- **Filtro de abertas.** `status` aceita um valor só. Para ver "o que está aberto" o agente teria de fazer 4 chamadas (open, claimed, in_progress, blocked). Na prática ele pede `limit: 200` sem status [M]: 11 das 47 chamadas desde 03/10, cada uma com ~49 mil caracteres.
- **Ordem.** `ORDER BY priority, created_at` mistura fechadas e abertas. Nas chamadas sem filtro, 474 dos 1.240 itens devolvidos (38%) eram `done` ou `cancelled` [M].
- **Formato.** Cada item traz id de 36 caracteres, `next_action` inteiro, `blocked_by`, `claimed_by` e o rótulo do dono. Média de ~352 caracteres por item (437.099 ÷ 1.240) [M].

| | chamadas | total | média | máximo |
|---|---|---|---|---|
| sem `status` | 18 | — | 14.716 | 49.061 |
| com `status` | 29 | — | 5.938 | — |
| todas (03–06/10) | 47 | 437.099 | 9.299 | 49.061 |

### H2. Eco nas escritas: **confirmada**

- `update_task` (`tasks.ts:289-300`) faz `SELECT` depois da escrita e devolve `next_action`, `outcome`, `priority`, `due`, `available_at`, `story_id`, `write_scope`, `model_profile`, `model_effort`, `lane`, `pending_on`, `changed` e `warning`. O `outcome` longo que o agente acabou de mandar volta inteiro.
- `checkpoint` (`checkpoint.ts:254-264`) devolve `open_questions` inteiras e, para cada item de `task_updates`, `next_action` e `outcome` inteiros.
- **Por que o checkpoint chega a 14 mil caracteres:** os três maiores (14.283 e 13.583 nas sessões 2f2d6cf1 e 77e80343) são checkpoints com `task_updates` de várias tasks com `outcome` longo, mais `open_questions` longas, tudo ecoado [M, `mcp_detail.py`]. Não há bug: o eco cresce com o que se manda.
- Eco medido: 102.098 caracteres desde 03/10 são trechos do pedido repetidos na resposta (`update_task` + `checkpoint`) [M, `analyze.py`]. Em peso de permanência é pouco (`checkpoint` 1,3%, `update_task` 0,4%), mas cada eco também é gravado em cache a US$ 8/M.

### H3. `read_task` devolve tudo: **confirmada**

Composição das 139 respostas de `read_task` desde 03/10 [M]: `body` 32,6%, `outcome` 14,5%, `sessions` 12,5%, `why` 5,2%, `done_when` 5,2%, `next_action` 4,9%. A lista `sessions` não tem teto (`reads.ts:150`): a task 278d055f devolveu 20.605 caracteres e foi lida duas vezes na mesma sessão.

### H4. Chamadas em sequência que poderiam ser uma: **confirmada**

Desde 03/10 [M, `mcp_detail.py`]:
- 14 de 48 `claim_task` foram seguidos de `read_task` da mesma task em até 3 chamadas. O `claim_task` devolve só id, título, status, kind e `next_action`, mais `"full_body":"read_task"`, ou seja, ele mesmo manda ler de novo.
- 33 de 105 `read_task` vieram logo depois de outro `read_task`.
- 25 `read_task` vieram logo depois de um `list_tasks`.
- 53 pares `update_task → update_task` e 31 `checkpoint → checkpoint`. O `task_updates` do checkpoint já cobre várias tasks de uma vez; falta hábito, não tool.

### H5. `get_context` repetido apesar do brief: **refutada para a janela atual**

Nas 21 sessões com brief injetado desde 03/10, **zero** chamadas de `get_context` [M]. As 12 chamadas vieram de sessões sem brief (pasta Behmerli, que o hook não mapeia para o projeto `infinitum-core`). O que sobra é o **`whoami`**: 10 chamadas em sessões com brief (~1.300 caracteres cada), porque `systems/infinitum-core/CLAUDE.md` e a `INSTRUCTIONS` do MCP (`server.ts:31`) ainda mandam "whoami → get_context".

### Achado extra do MCP: ids curtos quebram chamadas

O brief, a pref-001 e as mensagens do Pedro citam tasks pelo id de 8 caracteres. As tools exigem o UUID inteiro. Resultado [M]: 17 chamadas desde 03/10 com UUID "completado" com zeros (`4e953ac2-0000-0000-0000-000000000000`) e 17 falhas de `read_task`. Esta própria sessão abriu com essa falha e precisou de um `grep` nos transcripts para achar o id.

## 3. Outras fontes de desperdício

### 3.1 Peso de permanência por tipo de resultado (03–06/10, 29 sessões) [M, `persist.py`]

| origem | chamadas | caracteres | peso |
|---|---|---|---|
| Bash: ler arquivo (`cat`/`sed`/`head`) | 296 | 1.436.682 | 24,4% |
| Read | 136 | 1.280.245 | 20,2% |
| Bash: buscar/listar (`grep`/`find`/`ls`) | 288 | 648.147 | 11,5% |
| `list_tasks` | 47 | 437.099 | 7,4% |
| Bash: laços `for` | 55 | 265.720 | 5,5% |
| `read_task` | 105 | 253.850 | 3,5% |
| `git status` | 46 | 115.755 | 2,6% |
| `checkpoint` | 143 | 178.946 | 1,3% |
| `get_context` + `read_decision` + `read_session` + `whoami` | 62 | 194.008 | 3,5% |

Total: 6,28 milhões de caracteres de resultados, relidos o equivalente a ~106 milhões de tokens [M]. O "bash first" do modo automático explica por que `cat` supera o Read.

### 3.2 Leituras de arquivo [M, `files.py`]

- 541 leituras de arquivo desde 03/10; 84 releituras do mesmo arquivo na mesma sessão (224.519 caracteres).
- Documentos lidos inteiros: `control-plane-follow-on-specs-v0.1.md` (86.697 car.), `control-plane-execution-plan-2026-10-01.md` (75.107), `core-control-plane-architecture-review-2026-10-01.md` (71.784), `memory-spec-v0.1.md` (6 leituras, 66.867), `hook.ts` (65.716), `server.ts` (6 leituras, 54.947).
- `AGENTS.md`: 13 leituras, 51.220 caracteres, 5 delas releitura na mesma sessão. Ver 3.4.
- `test/harness.write.test.ts`: 17 leituras, 10 releituras (61.206 car.), típico de ciclo editar-testar que relê o arquivo inteiro.

### 3.3 Sessões acima de 250k: por quê [M, `compose.py`]

29 sessões passaram de 250k desde 26/09. O que enche o contexto delas:

| origem | parte | ≈ tokens por sessão |
|---|---|---|
| ler arquivo | 32,0% | 61k |
| entrada das tools escrita pelo agente (Write de documento inteiro 43%, scripts no Bash 30%, Edit 8%, MCP 10%) | 29,0% | 56k |
| MCP core | 9,7% | 19k |
| outros Bash | 9,4% | 18k |
| buscar/listar | 7,0% | 13k |
| texto do agente | 4,3% | 8k |
| mensagens do Pedro | 1,2% | 2k |

Padrão de uso: a **segunda** mensagem do Pedro chega, em mediana, com 171k de contexto, e cada turno dele dispara 11 chamadas (mediana; p75 = 28) [M]. A primeira rodada autônoma consome ~100k acima do boot, quase tudo em leitura. Com 4 a 7 mensagens por sessão, 250k chega no terceiro ou quarto turno. Escrever documento é trabalho real e não se corta; ler documento inteiro de 70 a 87 mil caracteres para usar uma seção, sim.

### 3.4 `AGENTS.md` fora do boot [M]

O anexo `instructions` de cada transcript lista o que o Claude Code carregou. Sessões em `systems/infinitum-core`, `ventures/*` e `labs/*` carregam `Infinitum/CLAUDE.md` (177 caracteres, só o `@AGENTS.md`), o `CLAUDE.md` da subpasta e a memória. **Nunca** o `Infinitum/AGENTS.md`. Ele aparece só em sessões abertas na raiz (47f96221, 140a81d7, e6781b0d, 214f99c3). O `Behmerli/AGENTS.md` carrega porque o import está dentro do diretório de trabalho.

Causa provável [E, a verificar]: o Claude Code trata o import de um `CLAUDE.md` acima do diretório de trabalho como import externo, que pede aprovação única; no app essa aprovação não aparece e o import é pulado em silêncio. O Codex pode ter o mesmo buraco: ele lê `AGENTS.md` da raiz do repositório git até o cwd, e `systems/infinitum-core` é um repo próprio [E, verificar no Codex e no Mac].

Efeito: as regras R-xx da constituição não estão no contexto das sessões de subprojeto; o agente segue o resumo do `CLAUDE.md` da subpasta e relê o `AGENTS.md` quando lembra.

### 3.5 Perdas de cache por pausa longa [M]

Desde 26/09: 23 chamadas em que o cache expirou e o contexto foi regravado (cache write acima de 50k com leitura caindo à metade). **Todas** vieram depois de mais de 60 minutos sem chamada, ou seja, o Pedro voltou a uma conversa parada. Foram regravados 4,21 milhões de tokens, ~US$ 33,7 no Opus 5.5 (cache de 1 h a US$ 8/M), ~10% do custo Claude da janela. Perda média: ~183k tokens; uma sessão nova pelo brief grava ~75k.

### 3.6 Hooks em toda chamada [M, `mcp_detail.py`]

Desde 03/10: `PreToolUse` rodou 2.614 vezes (mediana 366 ms) e `PostToolUse` 2.109 vezes (mediana 360 ms). Soma: ~30 minutos de espera em 29 sessões, ~1 minuto por sessão, ~0,7 s a mais por Bash. O `PreToolUse` não tem `matcher` em `~/.claude/settings.json`, então roda também em Read, Grep, Glob, ToolSearch, Skill, WebFetch e AskUserQuestion, que nenhum gate usa (G4/G6 olham Write/Edit/Bash, G5 olha Bash/PowerShell e MCP, G9 olha `accept_decision`).

### 3.7 Pouco desperdício onde se suspeitava

- Brief, preferências e `get_context`: pequenos.
- Writes que reescrevem o mesmo arquivo: 12 casos, 145 mil caracteres desde 26/09.
- `ToolSearch` para carregar tools adiadas: ~160 caracteres de entrada por chamada, resultado pequeno.

## 4. Contexto × qualidade

Indicadores disponíveis, com o contexto do momento [M, `quality.py`, sessões Claude desde 22/09]:

| faixa de contexto | chamadas | erros por 100 tools | correções por mensagem do Pedro | G1 | G2 |
|---|---|---|---|---|---|
| < 100k | 344 | 8,2 | 0,00 (n=12) | 2 | 0 |
| 100–150k | 880 | 4,9 | 0,14 (n=29) | 5 | 0 |
| 150–200k | 1.103 | 4,5 | 0,25 (n=36) | 0 | 0 |
| 200–250k | 991 | 4,6 | 0,23 (n=39) | 2 | 0 |
| 250–300k | 695 | 4,7 | 0,21 (n=29) | 0 | 0 |
| > 300k | 1.150 | 3,0 | 0,16 (n=38) | 3 | 22 |

"Erro" = `tool_result` com `is_error`, sem recusa de permissão. "Correção" = mensagem do Pedro que bate com um padrão como "não é isso", "errado", "de novo", "já pedi" ou "não foi exatamente".

Leitura:
- **Nenhum indicador piora acima de 250k.** O erro de tool é maior no começo (aquecimento, ids errados); as correções se concentram entre 150k e 250k porque é onde o Pedro revisa a primeira entrega.
- **Cadernos de feedback:** 39 itens; 21 vêm de conversas do Codex e 18 de 6 sessões Claude. As 6 sessões Claude passaram de 250k (315k a 429k), mas as correções principais caíram antes disso. Exemplos: a14be9d5, "essas notas estão uma merda", aos 193k, problema de formato combinado; 0e0f2cdc, "não foi exatamente isso que eu disse", aos 243k, fidelidade ao que o Pedro falou; 3167ac52, aos 260k, 294k e 388k, omissão e projeto errado. Só o último caso cabe na hipótese "contexto alto piora" [M, `human.py`].
- **Limites:** n pequeno, e correção por regex perde ironia e correção implícita. Não há medida de retrabalho entre sessões (task reaberta, commit revertido). Conclusão honesta: **não há evidência de queda de qualidade até ~400k nestes dados, e também não há evidência contra.** O teto de 300k do G2 continua razoável como prevenção; abaixá-lo não se justifica com estes números.

Por modelo e esforço [M]:

| modelo/esforço | chamadas | erros/100 tools | correções/mensagem | saída por chamada |
|---|---|---|---|---|
| Opus 5.5 high | 2.574 | 3,9 | 0,22 | 1.090 |
| Opus 5.5 medium | 1.517 | 5,5 | 0,19 | 944 |
| Sonnet 5 high | 687 | 3,5 | 0,06 | 855 |
| Sonnet 5.5 high | 93 | 6,4 | 0,50 (n=8) | 2.776 |
| Opus 5.5 low | 111 | 4,0 | 0 (n=4) | 587 |

Opus medium contra Opus high: erro de tool um pouco maior e correção um pouco menor, sem diferença clara. O esforço só mexe na saída (~15% a menos no medium), e a saída é 20% do custo. Trocar high por medium economiza ~3% [E: 20% × 15%].

## 5. Boot por componente

Sessão desta análise (dd5c1bcf, Opus 5.5, `systems/infinitum-core`): primeira chamada com ~70k tokens [M]. O transcript guarda o texto dos anexos, mas não o prompt de sistema nem os esquemas das tools.

| componente | caracteres [M] | tokens [E] | fonte |
|---|---|---|---|
| prompt de sistema do Claude Code + tools nativas + tools do app carregadas (Artifact, Browser ×~20, ccd, terminal, visualize, Claude Docs `batch/guide/update`) | — | ~45–48k | diferença: 70k − soma das linhas abaixo; o `/context` dá 21,4k só para "System tools" |
| lista de skills | 31.249 | ~9,8k | `/context` do Pedro (9,8k) bate com 3,2 car/token |
| lista de tools adiadas (nomes) | 10.725 | ~3,3–4,9k | anexo `deferred_tools_delta` |
| hook: brief + preferências (R-25) | 7.667 | ~3,5k | anexo `hook_additional_context`; o brief diz "~1.835 de 2.000", mas o estimador usa 3 bytes/token e subestima ~25% |
| instruções dos MCP (Claude Docs é ~70% delas) | 3.468 | ~1,1–1,6k | `mcp_instructions_delta` |
| lista de agentes | 2.889 | ~0,9–1,3k | `agent_listing_delta` |
| contexto de sessão, ambiente, data | ~2.100 | ~0,7–1k | anexos |
| `systems/infinitum-core/CLAUDE.md` + `Infinitum/CLAUDE.md` | 1.466 | ~0,6k | `instructions` |
| `MEMORY.md` (índice; os arquivos de memória não carregam) | 416 | ~0,2k | `instructions` |
| **`AGENTS.md` da raiz** | **0 (não carrega)** | **0** | ver 3.4; carregado seriam 12.267 car., ~5,5k |
| esquemas das tools do MCP `infinitum-core` | 0 no boot (tools adiadas) | ~0 | entram por `ToolSearch` quando usadas |

O que dá para cortar no boot sem perder nada:
- **Claude Docs** (conector 1a59c906): **0 usos** em 91 sessões desde 24/09 [M]. Instruções (~2,4 mil caracteres [M]) e as 3 tools carregadas somam ~4 mil caracteres, ~1,5k tokens [E].
- **visualize**: 1 uso em 91 sessões [M]; duas tools com descrição longa, ~1k tokens [E].
- **Skills**: 27 nomes distintos foram invocados desde 24/09, vários de plugins já desligados; das ~45 listadas hoje, ~15 tiveram uso [M]. Há duplicata (`anthropic-skills:skill-creator` e `skill-creator:skill-creator`) e várias sem uso no Infinitum (cowork ×2, docx, pptx, xlsx, morning, import-memory, setup-claude, diagnostico-profundo). Algumas vêm do app e talvez não desliguem. Podar 15 delas tira ~3k tokens [E: 9,8k × 15/45].

Em dinheiro, o boot pesa pouco [E]: 10k tokens a menos economizam ~US$ 0,02 de cache write e ~US$ 0,20 de leitura por sessão de 100 chamadas, ~US$ 6 por 29 sessões (3%). O ganho real é contexto livre e atenção.

## 6. Modelo e esforço por tipo de task

Tipo da task tirado do `claim_task` no transcript; custo equivalente com os preços do `harness.config.json` [M, `kinds.py`, desde 24/09]:

| cliente | tipo | sessões | custo mediano | contexto máximo mediano | modelo mais usado |
|---|---|---|---|---|---|
| Claude | build | 18 | US$ 7,67 | 287k | Opus 5.5 medium/high (8/8) |
| Claude | ops | 8 | US$ 8,70 | 298k | Opus 5.5 high |
| Claude | research | 4 | US$ 6,49 | 290k | Opus 5.5 high/medium |
| Claude | fix | 3 | US$ 3,26 | 167k | Opus 5.5 high |
| Claude | sem claim (conversa, conselho, wiki) | 29 | US$ 4,59 | 233k | Opus 5.5 high |
| Codex | build | 12 | US$ 2,15 | 209k | GPT-6.1 Sol high |
| Codex | fix | 6 | US$ 0,78 | 140k | GPT-6/6.1 Sol medium |
| Codex | research | 8 | US$ 1,16 | 197k | GPT-6.1 Sol high |

- O build no Codex sai ~3,6× mais barato por sessão [M]. Mas 21 dos 39 itens dos cadernos de feedback vêm de conversas do Codex, a maioria de ingest da wiki [M], e não há medida de qualidade comparável entre os dois clientes. O custo do Codex também ignora o dobro de preço acima de 272k (`harness.config.json`), então está subestimado.
- No Claude, o custo segue o contexto, não o modelo: leitura de cache tem o mesmo preço no Opus 5.5 e no Sonnet 5.5 (US$ 0,20/M). Sonnet 5.5 corta pela metade o cache write (4 contra 8) e a saída (10 contra 20): ~-27% numa sessão de mesmo formato [E: 32,5% × ½ + 20,5% × ½]. Se precisar de mais turnos, perde a vantagem, como o próprio handbook avisa.
- Para a task «Escrever o guia de modelo e esforço por tipo de trabalho (Claude e Codex)» (019a37c3), estes dados sustentam as hipóteses do `model-router-handbook-v1-2026-10-01.md` §2 e §9: medium como padrão do Opus e escalar só por sinal objetivo. Opus high não mostrou ganho medido sobre medium. Faltam: amostra por tipo (research e fix têm n ≤ 4), um indicador de resultado (task fechada sem reabrir, review sem bloqueio) e Sonnet 5.5 em build com n útil. **Proposta:** o v1 do guia, previsto para 17/10, usa `kinds.py` + `quality.py` mais o `outcome` das tasks como indicador de resultado. Mudar o modelo padrão continua decisão do Pedro.

## 7. Contrato novo do MCP (proposta)

Princípios: **compacto por padrão, detalhe sob pedido**; escrita responde com o mínimo para o agente seguir; id curto aceito em toda parte; uma chamada onde hoje são duas. Tudo no servidor, então vale igual para Claude Code, Codex, Windows e Mac. Nenhuma tool muda de nome.

### 7.1 Regras gerais

- **Id curto:** todo `task_id`, `decision_id`, `session_id` e `story_id` aceita o UUID inteiro **ou** um prefixo de 8+ caracteres hexadecimais. Prefixo ambíguo → `[AMBIGUOUS_ID]` com os candidatos (título + id). O esquema troca `format: uuid` por `pattern: ^[0-9a-f]{8}([0-9a-f-]{0,28})$`.
- **Ids nas respostas:** 8 caracteres por padrão (o que o Pedro e o brief já usam). `verbose: true` devolve o UUID inteiro.
- **Datas:** `YYYY-MM-DD` ou `YYYY-MM-DDTHH:MMZ`, sem milissegundos.
- **Transição:** um parâmetro `verbose: true` em todas as tools devolve o formato atual por uma versão (`harness_version` nova; o `verificar-harness` confere no Claude e no Codex). Depois sai.

### 7.2 Leitura

| tool | hoje | proposta |
|---|---|---|
| `list_tasks` | `status` com um valor; `limit` 50 a 200; item com 10 campos (~352 car.) | `status`: `"active"` (padrão = open+claimed+in_progress+blocked), `"closed"`, `"all"` ou lista; `limit` padrão 30; saída em **linhas de texto**, uma por task: `4e953ac2 p2 andamento research · Analisar desperdício… · dono: claude-code:dd5c1bcf` (~110 car.); `fields: ["next_action"]` acrescenta a coluna; `lane` em vez de `blocked_by` cru |
| `read_task` | todos os campos + sessões sem teto | padrão: `title, kind, status, priority, why, done_when, next_action, links, story, owner`, mais `sessions` (as 3 últimas e o total); `fields: ["body","outcome","sessions"]` ou `fields: ["*"]` para o resto; `body` acima de 4 mil caracteres vem cortado com `body_truncated: true` e `fields:["body"]` traz inteiro |
| `read_tasks` (**nova**, ou `task_ids[]` no `read_task`) | — | até 10 tasks numa chamada, mesmo `fields` |
| `read_decision` / `read_session` / `read_story` | tudo | mesmo padrão de `fields`; decisão sem `fields` devolve título, status, resumo para o humano e a decisão, sem o histórico de alternativas |
| `whoami` | ~1.300 car. com todos os projetos | ator + conta + nº de projetos; `fields:["projects"]` lista |

### 7.3 Escrita (sem eco)

| tool | resposta proposta |
|---|---|
| `update_task` | `{"id":"4e953ac2","status":"in_progress","lane":"andamento","changed":["status","next_action"],"warning":null}`; `outcome`, `next_action` e o resto só com `verbose:true` (~120 car. contra 533 de média) |
| `checkpoint` | `{"session":"8b48d8ab","outcome":"partial","open_questions":3,"tasks_created":[{"id","title"}],"task_updates":[{"id","status","changed"}]}`; o texto das perguntas não volta (~150 car. contra 1.251 de média e 14.283 de máximo) |
| `claim_task` | devolve o **essencial para começar**: `title, kind, status, why, done_when, next_action, links, write_scope, model_profile/effort`, e `body` até 2 mil caracteres (com `body_truncated`); some o `"full_body":"read_task"` |
| `create_task` | já é compacto (~280 car.); só passa a usar o id de 8 |

### 7.4 Texto que orienta o agente

- `INSTRUCTIONS` do MCP (`server.ts:31`) e `systems/infinitum-core/CLAUDE.md`: "Se o brief do hook já está na conversa, ele é o `get_context`; não chame `whoami` nem `get_context`. Sem brief (Codex sem hook, outra pasta): `get_context(slug)`."
- Descrição do `list_tasks`: "Para ver o que fazer, use o brief; `list_tasks` é para buscar fora dele."
- Descrição do `update_task`: "Para mais de uma task, use `checkpoint(task_updates)`."

### 7.5 Compatibilidade

- Codex: chama o MCP pelo mesmo servidor stdio e não depende do `PostToolUse` para ver o MCP (`store.ts:179`); o G1 lê o transcript. Respostas menores não mudam o que o hook extrai, desde que `changed`/`status` continuem presentes. **Testar:** `hook.unit.test.ts` e o caminho de transcript do Codex com as respostas novas.
- Mac: mesmo código e mesma `harness.config.json`. Só o `verificar-harness` no Mac, como no «Dia 13» (fb0d0db2).
- Atlas: lê o banco, não as respostas do MCP. Nada muda.

## 8. Antes e depois esperado do MCP [M antes / E depois]

Base: 03–06/10, 29 sessões.

| tool | antes (car. total) | depois [E] | conta |
|---|---|---|---|
| `list_tasks` | 437.099 | ~70.000 | -38% de itens fechados × -69% por item (352 → 110 car.) |
| `read_task` | 253.850 | ~130.000 | `body`+`outcome`+`sessions` = 60% saem do padrão, voltam em ~1/3 dos casos; mais 14 leituras pós-claim a menos |
| `checkpoint` | 178.946 | ~25.000 | 143 × ~150 car. |
| `update_task` | 52.822 | ~12.000 | 99 × ~120 car. |
| `whoami` | 23.467 | ~2.000 | some quando há brief |
| **MCP total** | **~1.240.000** | **~420.000** | **-66%**; em peso de permanência, ~16% → ~6% do contexto |

Em dinheiro [E]: ~820 mil caracteres ≈ 370k tokens a menos gravados (US$ 3) e relidos (~370k × ~50 chamadas restantes em média × US$ 0,2/M ≈ US$ 3,7). Cerca de US$ 7 em US$ 193, ~3,5%. **O ganho do contrato novo é contexto limpo e menos chamadas, não dinheiro.**

## 9. Lista priorizada

Ordem por ganho ÷ esforço. Esforço: S = até meia sessão, M = uma sessão, L = mais de uma.

| # | item | ganho | esforço | antes [M] | depois esperado | critério de sucesso |
|---|---|---|---|---|---|---|
| 1 | **Sessão nova em vez de retomar conversa parada.** Hook `UserPromptSubmit` (ou o `SessionStart:resume`) mede o tempo desde a última chamada e o contexto; acima de 60 min e 150k, sugere sessão nova pelo brief | ~10% do custo Claude | S | 23 perdas de cache, 4,21M tokens regravados, US$ 33,7 desde 26/09 | perdas com contexto > 150k caem ≥ 70% [E] | `persist`/`cache busts` em 14 dias: regravação ≤ 1,2M tokens |
| 2 | **Id curto em todas as tools** (7.1) | qualidade + menos chamadas falhas | S | 17 chamadas com UUID completado com zeros, 17 falhas de `read_task` em 3 dias | 0 [E] | `mcp_detail.py`: 0 `-0000-0000-0000-` e falhas de `read_task` ≤ 2 por semana |
| 3 | **`AGENTS.md` no boot das subpastas.** Primeiro confirmar a causa (aprovação de import externo); depois aprovar o import ou trocar por `@../../AGENTS.md` no `CLAUDE.md` de cada subpasta; no Codex, conferir se a raiz é lida | qualidade (regras presentes) | S | carregado em 0 das sessões de subpasta; 13 releituras, 51 mil car. desde 03/10 | presente em 100%; releituras ≤ 2 por semana; +~5,5k tokens de boot [E] | anexo `instructions` lista `Infinitum\AGENTS.md` numa sessão nova em `systems/infinitum-core` (Windows e Mac) e o Codex mostra a regra num teste |
| 4 | **`list_tasks` compacto, `status:"active"` padrão, `limit` 30** (7.2) | 7,4% do peso de contexto | S | 437 mil car., média 9.299, máx. 49.061, 38% fechadas | ~70 mil car., máx. ~5 mil [E] | média ≤ 2 mil car. e máx. ≤ 6 mil em 14 dias |
| 5 | **Escritas sem eco** (`update_task`, `checkpoint`) (7.3) | eco e cache write | S | eco 102 mil car.; `checkpoint` média 1.251, máx. 14.283; `update_task` média 533 | ≤ 200 car. por resposta [E] | máx. de `checkpoint` ≤ 600 car. |
| 6 | **`read_task` com `fields`, sessões limitadas a 3, `body` cortado; `claim_task` com o essencial; leitura em lote** (7.2–7.3) | 3,5% do peso + chamadas | M | 105 `read_task`, 253.850 car., máx. 20.605; 14 de 48 claims seguidos de `read_task`; 33 `read_task` seguidos | ~130 mil car.; claim→read ≤ 2; seguidos ≤ 10 [E] | `mcp_detail.py` em 14 dias |
| 7 | **Disciplina de leitura** no `playbooks/context-hygiene.md`: `grep -n` / índice de seções antes de ler doc acima de 30 mil car.; `Read` com `offset/limit`; não reler o que está no contexto; script imprime resumo, não o dado inteiro. Opcional: `PostToolUse` avisa quando um resultado passa de 40 mil car. ou o mesmo arquivo é lido 3 vezes | maior fonte: ~45% do peso | S (texto) / M (aviso no hook) | ler arquivo = 2,7M car. e 44,6% do peso; 84 releituras; docs de 70–87 mil car. lidos inteiros | -30% de caracteres de leitura [E] | `persist.py` em 14 dias: ler arquivo ≤ 32% do peso; releituras ≤ 40 |
| 8 | **Desligar Claude Docs e visualize nas sessões de código; podar skills duplicadas ou sem uso** | boot -4 a -6k tokens | S | Claude Docs 0 usos, visualize 1 em 91 sessões; ~45 skills listadas, ~15 usadas | boot ~64–66k [E] (sem contar o +5,5k do item 3) | 1ª chamada de sessão nova em `infinitum-core` ≤ 66k tokens (Opus), ou ≤ 71k já com o `AGENTS.md` |
| 9 | **`matcher` no `PreToolUse`**: `Bash\|PowerShell\|Write\|Edit\|MultiEdit\|NotebookEdit\|apply_patch\|mcp__.*` | latência | S | 2.614 execuções, 366 ms de mediana, ~17 min em 3 dias | -10 a -15% das execuções [E] | contagem de `PreToolUse` por tool não inclui Read/Grep/Glob/ToolSearch |
| 10 | **Hook mais rápido**: bundle único e imports preguiçosos em `infinitum-hook.mjs` | latência | M | ~363 ms por execução, ~1 min por sessão | ≤ 150 ms [E] | mediana do `durationMs` em `hook_success` |
| 11 | **Tirar `whoami` do caminho quando há brief** (7.4) | pequeno, mas tira ruído | S | 10 `whoami` em sessões com brief | 0 | `mcp_detail.py` |
| 12 | **Estimador de tokens do brief**: 3 → ~2,3 bytes por token (medido) | o teto de 2.000 passa a ser real | S | brief diz ~1.835 tokens; mede ~2.300–2.500 [E] | brief ≤ 2.000 de verdade | teste `brief.budget.test.ts` com a régua nova |
| 13 | **Guia de modelo e esforço v1** com estes dados (seção 6) em «Escrever o guia de modelo e esforço por tipo de trabalho (Claude e Codex)» (019a37c3) | até ~27% numa sessão que caiba em Sonnet 5.5; ~3% de high → medium | M | Opus 5.5 em 82% das chamadas desde 22/09; esforço high em 65% | decisão do Pedro | guia publicado com fonte para cada linha |
| 14 | **Mapear Behmerli e worktrees no hook** (brief injetado), junto com «Reconhecer worktree no hook pelo repositório principal» (dad275ed) | evita `get_context` manual | S | 12 `get_context` em sessões sem brief | 0 | brief presente em sessões Behmerli |

Fica como está:
- **Teto do G2 em 300k e autocompact em 400k.** Os dados não mostram queda de qualidade que justifique mexer (seção 4).
- **Boot como alvo de dinheiro.** Pesa ~3% (seção 5). Vale cortar pelo contexto livre, não pelo custo.

## 10. Como medir de novo

```bash
python _bench/desperdicio-2026-10-06/persist.py 2026-10-20
```

Rodar `analyze.py`, `persist.py`, `mcp_detail.py` e `quality.py` 14 dias depois de cada item entregue, com a data de corte no argumento (`persist.py`) ou no topo do script. Os critérios da seção 9 saem dessas saídas. Os scripts leem os transcripts locais: no Mac, a pasta muda (`~/.claude/projects/-Users-...`); trocar o glob no topo de cada script.
