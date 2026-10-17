# Infinitum Core como control plane: análise arquitetural

> **Status (2026-10-03): proposta; execução adiada.** Ver [fluxo-de-trabalho-2026-10-03](../../../../infinitum-core/docs/fluxo-de-trabalho-2026-10-03.md) §3 — as specs ficam como referência técnica, não como fila.

Data: 2026-10-01. Documento de análise e proposta para revisão do Pedro; não é decisão aceita nem especificação de implementação.

Base do código: `main`, commit `715903561bde147964af42be71b570846993701a`. Task: **Analisar Core como control plane multi-agent vendor-neutral**, `9750054f-90e2-46b8-8386-de4c712c92a3`. Conversa: `codex:01a0f789-fccf-7090-944c-c61c2a8966aa`.

O Handbook foi tratado como pesquisa e hipótese. A hierarquia usada foi: código e schema aplicado para comportamento; decisões consultadas no Core para governança; specs para intenção; Handbook e documentação externa para comparação. [FATO] indica evidência observada; [INFERÊNCIA], interpretação; [RECOMENDAÇÃO], desenho proposto; [ABERTO], questão não resolvida.

## 1. Executive summary

**[RECOMENDAÇÃO] O Core deve ser o control plane durável de trabalho, governança e evidências do ecossistema, coordenando executores externos. Já exerce parte desse papel; ainda não oferece as garantias necessárias para despacho autônomo de vários agentes escritores.**

Isso decorre do sistema existente: Postgres compartilhado entre máquinas, identidade de actor, claim atômico, transições de task no banco, decisões humanas, checkpoints por conversa, trilha de eventos, políticas e acesso via MCP. O Handbook não é necessário para justificar esse papel. A decisão vigente sobre memória já coloca estado e governança no Core e conhecimento no Behmerli.

O avanço mais valioso é fechar uma cadeia verificável:

```text
task + critérios + versão do contexto
  → tentativa identificada de execução
  → resultado associado a commit/artefato
  → verificação desse resultado
  → review/aceite conforme o risco
  → custo e qualidade atribuíveis à task
```

Hoje existem peças dessa cadeia, mas não uma ligação suficientemente precisa entre elas. `session` representa uma conversa; `task` representa trabalho; nenhuma entidade representa claramente cada tentativa, delegação ou integração. `done` não constitui aceite verificável. Os custos são agregados por conversa e podem ser parciais.

Preservar: banco, MCP, biblioteca harness, adaptadores de hooks, divisão Core/wiki/Git, checkpoints, policies, testes e captura por ponteiros. Evoluir: identidade da execução, evidência de aceite, claim recuperável, dependências e integração entre escritores. Adiar: router autônomo, event bus, vector DB, workflow engine genérico, aprendizado de roteamento e reimplementação de runtime/Git.

**Primeira mudança recomendada:** um contrato mínimo de execução e evidência, implementado como uma fatia pequena de `agent_run` associada a `task` e `session`, com gravação idempotente, resultado versionado e avaliação vinculada. Sem scheduler ou seleção automática de modelo nessa primeira entrega. Os detalhes estão na seção 18.

## 2. Current architecture — system map e módulos

### 2.1 Mapa real

```text
Pedro / Claude Code / Codex / outro cliente MCP
                  │
                  ├── MCP stdio: um processo local configurado por cliente
                  │      index.ts → server.ts → tools.ts
                  │                              │
                  │                    biblioteca harness
                  │                    tasks / projects / checkpoint
                  │                    decisions / brief / policy
                  │                              │
                  │                      db.ts → Postgres Neon
                  │                              │
                  │                 linhas correntes + triggers → event
                  │
Claude/Codex hooks ──→ infinitum-hook
                      adapters → gates → spool local
                                    │          │
                                    │       flush/close → session/event
                                    └── brief / contexto inicial

Echo CLI / iOS ──HTTP──→ Cloudflare Worker ──→ capture no Neon
                                      └──→ bytes no R2

read_document / resources ──→ docs e playbooks locais em Git
wiki-index / wiki-lint ─────→ Behmerli, schema YAML e Markdown

Atlas: consumidor externo do Core; seu código/UI não está neste repo
```

**[FATO]** O inventário versionado tem 92 arquivos: 65 em `mcp`, 6 migrations, 6 em `echo`, 5 em `evals`, 3 em `docs`, 2 em `hooks` e 5 arquivos de raiz. O Handbook e `_bench/` já estavam sem tracking antes da análise; não foram alterados. Dependências e lockfiles foram tratados como suporte, não como módulos do domínio.

| Componente | Responsabilidade encontrada | Fronteira e evidência |
|---|---|---|
| `mcp/src/index.ts`, `server.ts` | Transporte stdio, schemas de entrada, annotations, resources e erros | Não executa um loop de agente; E1 |
| `tools.ts` | Resolve actor e adapta operações à harness/DB | Alguns caminhos ainda usam SQL diretamente, como claim/capture; E2 |
| `harness/` | Domínio de tasks, projetos, checkpoint, decisões, brief, policy e validação | Biblioteca compartilhada com hooks; E3–E7 |
| `db.ts`, `actor.ts`, `env.ts` | Pool, contexto RLS, transações, identidade e configuração | PostgreSQL via `pg`; sem ORM; E8 |
| `hook/` | Eventos canônicos, adaptadores, gates, instalação, spool e coleta de fatos/uso | Instrumenta clientes; não cria workers de implementação; E9–E13 |
| `echo/` | Captura HTTP/CLI, upload R2 e referência na DB | Bearer token e actor configurado; E14 |
| `evals/wiki/` | Experimento de recuperação de conhecimento por CLI Claude | Resultados em JSON no Git; não é avaliação geral de task; E15 |
| `mcp/scripts/` | Verificação de migrations, drift, harness lint, wiki lint/index/formato e backfill humano | Nem todos são somente leitura; drift-check pode criar/atualizar tasks; E16 |
| `docs/`, READMEs | Pesquisa, propostas, registros de verificação e navegação | Não são o estado operacional; há documentação desatualizada |
| `_bench/` | Capturas e fixtures de trabalhos anteriores | Acervo experimental sem tracking observado; não é scheduler/runtime |

**CLI:** há `infinitum-hook` com eventos, `install`, `close` e `version`; `echo/capture.js`; scripts npm de verificação e manutenção. Não encontrei CLI operacional geral de runs, filas ou routing. **HTTP:** Echo fornece `POST /capture` e `GET /health`; o health apenas responde identificação/ok, sem demonstrar saúde do Neon. **UI:** nenhum frontend do Core está versionado aqui. O README informa que Atlas lê a DB diretamente; a implementação externa e suas permissões não foram auditadas nesta sessão.

**[FATO]** A suíte `mcp/npm test` passou: TypeScript, ESLint, 102 testes aprovados, 0 falhas, 1 ignorado por ausência de permissão para symlink. A primeira execução falhou por bloqueio de rede `EACCES`; a execução com acesso ao Neon passou. Testes de escrita usam rollback. Isso prova os contratos cobertos pela suíte, não os mecanismos ausentes identificados neste relatório.

**[ABERTO]** Echo tem script `test` apontando para `test/e2e.mjs`, arquivo não presente no inventário. Não foi feita chamada de captura, deploy, execução da suíte de modelos ou alteração de config de cliente. Mac e Gemini não foram verificados nesta sessão.

### 2.2 História que explica o desenho

| Commit | Evolução | Implicação arquitetural |
|---|---|---|
| `35b876b` | Schema, RLS, seed e MCP inicial | Estado compartilhado já é a fundação |
| `68b1389` | Echo | Entrada de captura separada de organização |
| `ed419eb` | Harness v2, `judgment`, `eval_result`, `policy` | Instrumentação e governança previstas antes de router |
| `b1bebc9` | Checkpoint, DoR/DoD e brief limitado | Contexto compacto e recuperação por ponteiro |
| `8646ae9` | Transições de task movidas para DB | Elimina cópia do grafo em MCP/Atlas; preservar |
| `b3f18fd`, `86d2033` | Hook canônico e adaptador Codex | Neutralidade por adaptadores já implementada |
| `10a536e`, `c8f624b` | Aceite delegado e supersession de decisão | Governança com trilha e aposentadoria transacional |
| `6b54c4c` | Rastreio decisão/spec → backlog | Consequências exigem destino ou justificativa |
| `b07cf32` | Projeto editável e fatos Codex obtidos do transcript | Corrige diferenças reais entre instrumentações dos clientes |
| `7159035` | `create_project`, `move_task` | Domínio operacional continua evoluindo incrementalmente |

## 3. Current data model — entidades e relações

**[FATO]** A consulta ao catálogo aplicado confirmou 11 tabelas, todas com `ENABLE` e `FORCE RLS`: `account`, `actor`, `project`, `task`, `session`, `capture`, `decision`, `event`, `judgment`, `eval_result`, `policy`. A conexão usou `infinitum_core_app`, com `rolbypassrls=false`, em transação de leitura. As constraints e triggers consultadas correspondem às estruturas centrais das migrations 001–006.

```mermaid
erDiagram
    ACCOUNT ||--o{ ACTOR : possui
    ACCOUNT ||--o{ PROJECT : possui
    PROJECT ||--o{ TASK : organiza
    ACTOR ||--o{ TASK : cria_ou_reserva
    TASK o|--o{ TASK : blocked_by
    PROJECT o|--o{ SESSION : escopa
    ACTOR ||--o{ SESSION : participa
    ACTOR ||--o{ CAPTURE : captura
    PROJECT o|--o{ DECISION : escopa
    ACTOR ||--o{ DECISION : propoe_ou_decide
    DECISION o|--o{ DECISION : supersedes
    PROJECT o|--o{ POLICY : sobrepoe
    PROJECT o|--o{ JUDGMENT : escopa
    SESSION o|--o{ JUDGMENT : contextualiza
    SESSION o|--o{ EVAL_RESULT : contextualiza
    PROJECT o|--o{ EVAL_RESULT : escopa
```

Relações com `event.subject_*`, `judgment.subject_*`, `task.links`, `source_ref` e `session.tasks_touched` são referências lógicas/polimórficas; não equivalem todas a FKs. `eval_result.run_id` é texto de agrupamento de suíte, sem entidade `agent_run` referenciada.

| Entidade | Semântica e campos relevantes |
|---|---|
| `account` | Tenant/propriedade, não pessoa nem projeto |
| `actor` | Identidade de humano/agente/serviço por nome e máquina; `model` opcional não representa a execução |
| `project` | Slug, estágio, objetivo, próximo passo, paths por máquina, ponteiros de docs, visibility |
| `task` | Kind, why, done_when, next_action, status, priority, assignee, claimed_by/at, blocked_by, links, source_ref, outcome |
| `session` | Conversa identificada por conta/client/conversation_id; checkpoint, perguntas, fatos, uso, custo, digest e resumable_score |
| `capture` | Inbox de texto/link/arquivo; suggested, triaged_to, object_ref e timestamps |
| `decision` | Proposta/decisão, autor, decisor humano, supersedes, revisit_when e doc_ref |
| `event` | Registro de alteração com verb, subject, actor e payload snapshot; eventos específicos adicionais |
| `judgment` | Resposta a julgamento, provider/model, versão da pergunta, input_hash, confiança, latência, custo e label humano |
| `eval_result` | Resultado de avaliação, session/project, suíte/run_id/trial, modelo/harness/evaluator, passed/score/details |
| `policy` | Configuração por chave com override de projeto sobre ecossistema |

**[FATO]** No momento da consulta, o projeto Core tinha 103 tasks e 93 sessões, incluindo esta pesquisa. `judgment` e `eval_result` tinham **zero linhas associadas ao projeto Core**. Não foi assumido que essas tabelas estivessem vazias para todo o ecossistema. Seus modelos existem; o fluxo de avaliação/julgamento do Core ainda não foi observado em operação.

## 4. Current workflow — lifecycles e interação de agentes

### 4.1 Fluxo real de trabalho

```text
config do cliente → resolveActor → whoami
                       │
cwd → hook session.start → session + brief
                       │
           task existente ou create_task
                       ↓
claim_task(open) → read_task → checkpoint
                       ↓
       agente executa com ferramentas do cliente
                       │
         update_task(in_progress / blocked)
                       ↓
       testes e verificação por procedimento
                       ↓
       update_task(done, outcome com referência)
                       ↓
             checkpoint de intenção
                       ↓
session.end → processo close → fatos/uso/custo

Mudanças nas entidades → trigger → event, na mesma transação
Proposta/decisão pode ocorrer durante o trabalho; não é uma etapa obrigatória
```

`project → task → claim → session → decision → event` seria um modelo enganoso: sessão pode começar antes do claim; claim é alteração na própria task; decisão é um ramo de governança; eventos são produzidos em várias etapas.

### 4.2 Task e claim

```text
open ── claim atômico ──→ claimed ──→ in_progress ──→ done
 │                         │             ⇅
 │                         │           blocked
 └───────────┬─────────────┴──────────────┴──────→ cancelled

done/cancelled: terminais no grafo atual
```

O SQL do claim condiciona o UPDATE a `status='open'`; duas tentativas concorrentes não podem ambas conquistar essa transição. A migration 006 impõe o grafo em UPDATE para todos os escritores. INSERT não recebe a mesma validação de transição. G7/DoR exige campos por policy no MCP; G7/DoD exige texto de outcome com formato reconhecível de referência.

**Limites:** claim não verifica o predecessor de `blocked_by`; não há heartbeat, expiração, release, token de fencing ou titular por conversa/run. `update_task` usa o ID sem condicionar a atualização a `claimed_by=actor` ou a uma versão esperada. Um actor também representa várias conversas da mesma máquina. Portanto, claim coordena a reserva inicial; não oferece exclusão completa de escritores nem recuperação automática.

### 4.3 Session

```text
session.start → upsert da conversa
  → tool.after → spool
  → checkpoint → intenção + checkpoint_at
  → turn.end/compact → flush de fatos e uso
  → session.end → marca local ended + lança close
  → close → flush final + ended_at
```

Uma conversa é única por `(account_id, client, conversation_id)`. O MCP usa actor.name como client; sem ID explícito, usa um UUID do processo MCP. O hook fornece o ID real no brief e o agente precisa repassá-lo. Clientes sem hooks podem usar MCP/checkpoint, mas não recebem automaticamente os mesmos gates e coleta de telemetria.

**Problema comprovado de semântica:** o checkpoint já grava `ended_at=now()`, mesmo durante a conversa. Nesta própria pesquisa a linha tinha `outcome='partial'` e `ended_at` preenchido enquanto o trabalho continuava. O brief/list_sessions filtram por `ended_at IS NOT NULL`; por isso o campo não serve hoje como indicação confiável de runtime encerrado. Duração da conversa também não equivale a tempo ativo do agente.

### 4.4 Decision

```text
propose_decision → proposed
  → accept_decision + consequências resolvidas → decided
                                  └→ decisão superseded vira deprecated

implemented / verified: estados existentes; sem workflow completo exposto no MCP
```

O aceite cria tasks ou registra justificativas na mesma transação. O trigger exige actor humano em `decided_by` para `decided/implemented/verified`. Aceite pelo agente exige human_quote; G9 local procura a frase no transcript. O servidor exige a frase, mas não a autentica por si. Isso é uma diferença entre governança assistida em cliente confiável e autorização de um serviço remoto. O enum de decisão não vem acompanhado de um grafo completo de transições imposto no banco.

### 4.5 Project e capture

Project tem estágios alquímicos em enum; não há máquina de transição de estágio. `update_project` permite stage/objective/next_step e grava evento com valor anterior. A regra humana para stage está na constituição; a função não verifica aprovação humana desse campo. `create_project` e `move_task` já existem, inclusive preservação de bloqueios entre projetos.

Capture nasce `inbox` por Echo/MCP. O schema prevê `triaged/archived`, sugestões e destinos; não encontrei no MCP deste repo um workflow completo de triagem. Worker, digest e `decide()` previstos na spec não se confundem com o processo `close`, que somente recolhe evidência de sessão.

### 4.6 Como Codex/Claude interagem exatamente

1. O host inicia o processo Node MCP via stdio e declara actor/machine em configuração de usuário. A DB URL e account ID são carregados do `.env` local.
2. O servidor resolve uma identidade existente; as tools não recebem identidade arbitrária em cada chamada.
3. Hooks traduzem eventos nativos para canônicos; `session.start` abre a linha, resolve projeto pelo path e injeta o mesmo brief que `get_context` constrói.
4. O agente solicita task/docs/sessões quando necessários. `read_document` contém realpaths na raiz e recusa arquivos ignorados, mas lê o checkout atual, sem pin de commit/hash.
5. Gates de ferramenta atuam localmente; fatos são acumulados no spool para reduzir chamadas ao Neon.
6. Claude e Codex têm leitores de transcript diferentes. A correção `b07cf32` usa transcript para compensar tools MCP que o PostToolUse Codex não observa.
7. O fechamento agrega tokens por modelo e custo equivalente de lista, preservando estado crítico no Core. O transcript integral continua no cliente.

## 5. Strengths do Core atual

**A base tem coerência.** Trabalho compartilhado está em Postgres; conhecimento e código têm suas próprias casas; MCP expõe operações de domínio; a harness reaproveita política e brief; clientes são adaptados, não incorporados como fornecedores no schema.

| Força | Por que importa para a evolução |
|---|---|
| Claim atômico + grafo na DB | Base real de coordenação, reutilizável |
| Transações em checkpoint/aceite/projeto | Evita gravar apenas metade de uma consequência |
| RLS e preparação de conexão | A conta é estabelecida antes da consulta; falha fechada |
| `next_action`, `why`, `done_when`, outcome | Trabalho sobrevive ao fim de uma conversa |
| Brief pequeno + leituras sob demanda | Já implementa contexto just-in-time |
| Supersession e rastreio de decisões | Governança tem histórico e consequência operacional |
| Eventos automáticos | Escritores diferentes deixam evidência sem depender da memória do modelo |
| Adapters de hook e transcript | Diferenças de cliente têm lugar explícito |
| Testes de protocolo, domínio e rollback | Permitem evoluir contratos sem rewrite |
| Ponteiros para docs/bytes | Evita transformar Core em repositório de conteúdo |

O brief tem limite baseado em estimativa UTF-8/3, não tokenização exata. Os testes verificam os briefs atuais; o renderer também admite caso impossível de caber e o sinaliza. A constituição injetada pelo hook é adicional ao orçamento do brief. Preservar a estratégia, medindo o custo total injetado.

## 6. Architectural problems / risks

### 6.1 Riscos que bloqueiam autonomia confiável

| Problema | Evidência | Consequência e tratamento |
|---|---|---|
| Session não equivale a run | Uso/fatos por conversa; ausência de entidade run | Não separam worker/reviewer/retry; adicionar identidade de tentativa |
| Ownership não é autorização de update | Update por ID, sem owner/version | Outro escritor pode alterar uma task reservada; condicionar operações conforme papel |
| Reserva sem recuperação | Claim sem lease/release | Máquina caída deixa claim indefinido; começar com release/reclaim explícitos, automatizar depois |
| Dependência não governa claim | `blocked_by` único, ignorado pelo claim | Pode iniciar task antes do requisito; definir semântica de readiness |
| `done` não prova aceite | DoD valida formato do texto | Hash/URL válido não demonstra teste/review; vincular evidência a resultado exato |
| Aprovação depende do host | G9 local; stage sem check humano no servidor | Clientes novos não herdam automaticamente garantias; fronteira autenticada antes de remoto/autônomo |
| Event é audit trail mutável pela role | UPDATE/DELETE de event confirmados ao vivo para a role do app; sem trigger append-only observado | Não usar como ledger imutável ou fila garantida sem reforçar contrato |

### 6.2 Telemetria que pode induzir decisões erradas

`costUsd` ignora modelos sem preço e retorna soma se pelo menos um modelo foi precificado. Assim, uma sessão multimodelo pode apresentar valor numérico **parcial**, indistinguível de total completo. Os comentários da config ainda reconhecem sobretaxa de contexto longo não modelada e revisão automática sem preço. O valor não é cobrança real da assinatura.

O leitor Claude ignora `isSidechain=true`; não agrega por si todas as execuções filhas. O contador de tools Core no transcript vê chamadas, sem comprovar sucesso de cada uma. `mergeTranscriptFacts` escolhe o maior entre transcript/spool; não constitui trace exato de chamadas bem-sucedidas. `usage={}` durante a sessão não prova ausência de uso; linhas de revisão também podem ter cobertura diferente.

**[RECOMENDAÇÃO]** Separar `observed_usage`, `estimated_cost`, `billed_cost`, `coverage` e `missing_components`. Ausente não vira zero. Registrar origem e versão da tabela de preço e distinguir chamada ao modelo de chamada de ferramenta.

### 6.3 Proveniência e recuperação incompletas

`harness_version` inclui config, AGENTS.md, playbooks e versão do package, mas não o conteúdo de todo código executado nem snapshots das policies da DB. Dois códigos com package version igual podem compartilhar hash. Um docs ref sem revisão resolve conteúdo atual, não necessariamente o que o worker viu.

O spool oferece recuperação prática, mas sem ID de evento deduplicável no banco. Se a transação foi commitada e o processo caiu antes de remover o arquivo `.flushing`, a recuperação pode reaplicar contagens/eventos. Isso é risco inferido do protocolo, não falha reproduzida nesta sessão. `normalizeFacts` também volta a vazio para estrutura inválida; útil para continuidade, perigoso se a incompletude permanecer invisível.

### 6.4 Fronteiras e documentação

O `drift-check` está acoplado a infraestrutura de ventures: lê config local e consulta `voice_profiles` do Creator. Isso diverge da intenção de fundação que recebe publicação de estado das casas. Não recomendo retirar às cegas; evoluir para health/capability reports publicados pelos projetos, preservando a checagem útil.

README raiz ainda descreve schema v0, ferramentas e validações antigas; `CLAUDE.md` local manda usar `record_session`; hooks README ainda diz que custo Codex não é calculado. Código, config e task F1.5 mostram evolução posterior. O próprio `project.next_step` apontava F1.5 como pendente, embora a task esteja `done`. Isso demonstra duplicação textual de próximo passo, não inexistência da correção.

Não há pipeline CI versionado neste repo. Ter `npm test` não significa execução automática em todo commit. Echo é JS e está fora de tsc/ESLint do MCP. Multi-tenant ampliado também exigiria examinar FKs entre tenants: as FKs por UUID não expressam sozinhas igualdade de account entre registros relacionados.

## 7. Gap analysis — quatro estados e capacidades

### 7.1 Quatro estados

| Estado | Hoje | Diagnóstico | Evolução proporcional |
|---|---|---|---|
| Knowledge state | Docs/playbooks em Git; wiki/raw no Behmerli; Core guarda decisão e referências | Divisão boa; proveniência de versão e qualidade editorial incompletas | Preservar fontes, indexar refs e pins; não copiar corpus para DB |
| Work state | Project/task/claim/status/blocked_by/next_action | Forte para coordenação humana assistida; fraco para execução paralela automática | Ownership recuperável, dependências, scope e regras de aceite |
| Runtime state | Session, facts, usage, cost; estruturas judgment/eval | Agregado por conversa, sem tentativa/papel/resultado verificável | Run mínimo e correlação; telemetria com cobertura |
| Retrieval state | Brief, `read_*`, refs, wiki-index/frontmatter e busca local | Bom ponto de partida; sem busca semântica ou query geral de decisões | Leituras escopadas/paginadas e manifests; medir falhas antes de embeddings |

### 7.2 Classificação detalhada

`EXISTS` significa mecanismo presente, não maturidade total; `PARTIAL` indica suporte incompleto; `MISSING`, ausência do contrato necessário; `UNNECESSARY`, não justificar acréscimo neste estágio.

| Item | Classe | Evidência / por quê |
|---|---|---|
| Projects/tasks | EXISTS | Entidades, MCP, policies e lifecycle real |
| Acceptance criteria | EXISTS | `done_when` requerido por kind; ainda texto e sem verificação automática |
| Dependencies | PARTIAL | Uma FK `blocked_by`; sem coleção de arestas, readiness ou validação de ciclo |
| Task DAG | PARTIAL | Pode representar cadeia e fan-out; não fan-in geral, nem garantir aciclicidade |
| Claims | EXISTS | Reserva atômica inicial |
| Leases/fencing | MISSING | Sem validade, heartbeat e token para impedir escrita de executor antigo |
| Sessions | EXISTS | Checkpoint/upsert/client/conversation; corrigir semântica de fechamento |
| Agent runs | MISSING | `session` e `eval_result.run_id` não representam tentativa de execução |
| Agents/identities | PARTIAL | Actor existe; papel/capabilities/identidade de worker por run não |
| Model | PARTIAL | Modelo em usage, actor/judgment/eval; sem configuração efetiva da tentativa |
| Provider | PARTIAL | `judgment.provider` mistura mecanismos; sem provider/runtime por execução geral |
| Effort/reasoning | MISSING | Não normalizado/persistido em contrato de run |
| Token usage | PARTIAL | Input/cache/output e chamadas por modelo; cobertura de filhos/parsers incompleta |
| Cost | PARTIAL | Estimativa por sessão; cobertura, preço/contexto e faturamento incompletos |
| Tool calls | PARTIAL | Contagens Core/erros e transcript; sem spans correlacionados de resultado/duração |
| Retries | PARTIAL | Recuperação de close/spool; sem tentativas de task relacionadas ou motivo de retry |
| Routing decisions | MISSING | Nenhum router implementado; judgment pode registrar resultado futuro |
| Evaluations | PARTIAL | `eval_result` aplicado; wiki-v0 e testes existentes; sem laço geral associado à task/run |
| Review results | PARTIAL | Prosa/outcome e potenciais evals; falta resultado estruturado sobre commit exato |
| Accepted task | MISSING | `done` não distingue submissão, testes, aceite e integração |
| Artifacts | PARTIAL | `object_ref`, refs/docs/outcome; sem contrato de resultado imutável com digest |
| Commits | PARTIAL | Hook registra sha/branch/dir em facts; sem vínculo preciso de resultado/run/aceite |
| Branches | PARTIAL | Facts de commit, não gestão/autorização de workspace |
| Worktrees | MISSING | Sem binding Core de run/repo/base/path; criação deve continuar no Git/host |
| Test results | PARTIAL | Testes rodados e prosa; sem checks estruturados associados à revisão avaliada |
| Escalation history | PARTIAL | Gates e perguntas persistidos; sem cadeia de tentativas/escalonamento de execução |
| Context provenance | PARTIAL | Source_ref, links, refs, harness hash; faltam pins e manifest efetivamente consumido |
| Event system | EXISTS | Triggers/snapshots e eventos especiais; não entrega de jobs |
| Event sourcing | UNNECESSARY | Estado corrente já é canônico; reconstrução por replay traria complexidade sem necessidade |
| External event bus | UNNECESSARY | Nenhuma necessidade de throughput/consumidores demonstrada |
| Vector DB agora | UNNECESSARY | Índice/links/busca textual devem ser medidos primeiro |
| Novo task manager externo | UNNECESSARY | Core já mantém o work state; replicá-lo geraria conflito |
| Runtime próprio de agente | UNNECESSARY | Hosts executam tools, modelos, sandboxes e loops |
| ML para routing | UNNECESSARY | Sem amostra atribuível/aceita; regras e telemetria vêm antes |

### 7.3 O que aproveitar e o que rejeitar no Handbook

Aproveitar a separação de estados, review com contexto independente, isolamento de escritores, resultado compacto e custo por task aceita. Adaptar o DAG à escala real e diferenciar tasks de runs. Rejeitar a migração automática de tasks para Linear/GitHub, o catálogo de tabelas como checklist obrigatório e a equivalência entre CI verde e qualidade aceita.

O pseudo-router do Handbook coloca risco crítico depois de categorias como implementation/review; nessa ordem, algumas tasks críticas nunca chegam à condição de risco. Restrições devem preceder escolha de modelo. A regra fixa de duas falhas deve virar orçamento e política por classe de erro, não reflexo de trocar por modelo mais caro.

Provider diferente no review é uma hipótese para reduzir erros correlacionados; não garante independência. Contexto novo, requisitos claros, evidência e revisão específica já têm valor, inclusive com mesmo provider. Rankings/preços/defaults de modelos do Handbook não foram usados como premissas da recomendação.

## 8. Source-of-truth matrix — atual e proposta

**[RECOMENDAÇÃO]** Uma autoridade por informação; índices/projeções no Core guardam referências, não uma segunda cópia editável do mesmo estado.

| Informação | Hoje | CANONICAL SOURCE proposta | INDEX/REFERENCE no Core |
|---|---|---|---|
| Código/schema/migrations | Git do repo | Git | Repo + commit/full SHA + path |
| Arquitetura | Docs/specs distribuídos | Documento Markdown versionado no repo dono ou vault, destino escolhido uma vez | Ref + revisão + decisão governante |
| Task/status/prioridade/próxima ação | Core DB | Core DB | Própria entidade; não espelhar como estado editável em Markdown |
| Dependências/ownership | blocked_by/claim na DB | Core DB | Arestas/reserva com invariantes |
| Decisão e aceite humano | Core decision | Core DB | ID e referência à explicação longa |
| ADR longo | Git/vault, doc_ref | Markdown versionado escolhido como documento canônico | Decision ID/doc_ref; status governante vem da DB |
| Agent run | Não há entidade | Core DB para envelope operacional | IDs do runtime e refs de trace/artefato |
| Session/checkpoint | Core + transcript cliente | Core DB para intenção e estado da conversa | Conversation ID/client; sem transcript integral duplicado |
| Transcript | Filesystem do fornecedor | Um arquivo/exportação durável de evidência, com retenção explícita | URI/hash/access/retention; armazenamento local só é cache se existir arquivo canônico durável |
| Trace de tools/modelo | Transcript/spool | Arquivo de trace/object storage ou sistema de observabilidade, quando necessário | Resumo + origem + hash + coverage |
| Model usage | session.usage derivado | Observação normalizada por run na Core DB, com referência ao raw | IDs de origem e dedupe |
| Custo estimado | session.cost_usd | Projeção derivada de usage + preço versionado | Amount/basis/coverage/rate revision |
| Custo cobrado | Não modelado | Billing do fornecedor | Export/ref de reconciliação; não tratar estimativa como fatura |
| Evaluation | JSON wiki-v0 e schema DB | Raw/dataset versionados; resultado resumido no eval_result | Run/result revision, evaluator/rubric/dataset version |
| Review | Prosa/externo | GitHub para review de PR; Core para review local sem PR | URL/ID/commit e conclusão normalizada; sem dois reviews editáveis |
| Aceite da task | Confundido com done | Resultado de aceite no Core, conforme policy | Evidência verificável + quem aceitou + versão avaliada |
| Test result | Terminal/transcript | CI/check runner para execução e log bruto | Check ref, status, comando, revision, ambiente, cobertura |
| Artefato | Git/Drive/R2/ref | Git para patch/doc leve; Drive para documento humano; R2 para bytes de processamento | URI/digest/media type/producing run |
| Branch/commit/worktree | Git/filesystem | Git para refs/objects; host para workspace efêmero | Binding de repo/base/head/host/path; nunca a DB como verdade da branch |
| Research | Docs/raw/wiki | Fontes originais/raw e síntese versionada | Task/source refs, data e revisão |
| Project memory | Core + wiki | Core para trabalho/governança; Behmerli para conhecimento | Ponteiros contextuais sem corpus duplicado |
| Regras/procedimentos | AGENTS/playbooks/skills | Git para regras/procedimentos; policy DB para overrides operacionais | Manifest/hash da versão efetiva |
| Search/vector | Índice wiki e filesystem | Índice derivado e reconstruível | Não virar autoridade sobre o documento |
| GitHub Issues/Linear | Sem necessidade no fluxo do repo | Não adicionar como autoridade paralela | Se integrar, escolher direção explícita ou importação de referência |
| MCP | Interface | Não é fonte de verdade | Expõe capabilities sobre autoridades |

Um ADR pode explicar uma decisão sem duplicar seu status. Um snapshot imutável de contexto é evidência do que foi lido, não segunda versão canônica de arquitetura. Um custo agregado de projeto é projeção, não outro registro de consumo a somar.

## 9. Proposed role of Core — escolha entre A–H

| Possibilidade | Avaliação |
|---|---|
| A. Task manager | Já é; sozinho descreve pouco de sessions/governança/eventos |
| B. Knowledge base | Como catálogo de contexto, sim; como corpus curado, contraria a divisão vigente com Behmerli |
| C. Event store | Audit trail complementar, sim; event sourcing como autoridade, não necessário |
| D. Agent runtime | Não justificado; duplicaria loop, ferramentas e isolamento dos hosts |
| E. Orchestrator | Pode conter primitives/policy de coordenação; não deve concentrar raciocínio e execução de cada fluxo |
| F. Control plane externo | Melhor encaixe com o código e decisões atuais |
| G. Combinação | F + A + governança + evidência de C + índice de B |
| H. Registro federado de trabalho e evidências | Complemento útil: cada sistema publica evidência, Core conecta trabalho/resultado/decisão |

**[RECOMENDAÇÃO]** Core determina qual trabalho existe, quem pode reservá-lo, quais pré-condições e políticas se aplicam, o que foi submetido/aceito e onde conferir. O executor determina como chamar modelo, operar ferramentas e manipular workspace. Um coordenador externo executa um procedimento sobre as primitives do Core.

Isso não exige microserviço novo. DB, biblioteca e MCP atuais podem continuar; separação conceitual é suficiente inicialmente. Um processo worker externo pode viver no mesmo repo por conveniência, mantendo fronteira clara de execução e domínio.

## 10. Proposed MCP boundary — primitives versus workflows

**[FATO]** O servidor local registra **20 tools**. Há MCP stdio com Zod estrito e resources de playbook; não há MCP remoto autenticado implementado aqui. README com contagem 10/18 não descreve o estado atual completo.

**[RECOMENDAÇÃO]** Manter uma interface Core enxuta organizada por domínio, sem expor SQL arbitrário nem funções `do_everything`. A interface programática deve usar a mesma biblioteca de domínio; não fazer outro conjunto de regras exclusivo do MCP.

| Grupo | Preservar | Refinar/adicionar somente com consumidor |
|---|---|---|
| Contexto | whoami, get_context, get_project, read_document, resources | Leituras de decisões por ID/lista escopada; contexto de task com refs/pins |
| Trabalho | list/read/create/claim/update/move_task | Release/reclaim e readiness; depois dependências explícitas |
| Projeto | list/create/update_project | Operações sensíveis com autorização verificável; IDs de conversa confiáveis |
| Conversa | checkpoint, read/list_sessions | Bind de conversa e lifecycle; aposentar alias record_session só após consumidores migrarem |
| Decisão | propose/accept_decision | Aceite humano autenticado quando houver remoto/autonomia; sem delegar ao LLM a verdade |
| Captura | create_capture | Triagem como operações pequenas quando o fluxo real existir |
| Execução/evidência | Ainda não há | record/read_run, record_eval e submissão de resultado/aceite após contrato definido |

Não adicionar `start_session/end_session` só para imitar o Handbook. Primeiro corrigir fechamento e bind; depois expor essas operações apenas para executores sem hook. `complete_task` separado só vale se encapsular aceite real; renomear update_task não cria garantia.

Primitives precisam ser atômicas, escopadas e idempotentes quando apropriado. Gravação de run/eval deve ter chave de idempotência e versão. O checkpoint que deriva tasks é uma operação transacional útil; não precisa ser desmontado em chamadas frágeis. Porém, implementar task, executar testes, revisar e integrar são workflows, não uma tool monolítica.

Outputs hoje são texto/JSON compacto sem outputSchema. Para o primeiro consumidor automático, promover structuredContent/outputSchema seletivamente; a especificação MCP descreve como fornecer e validar respostas estruturadas. Não é necessário dividir imediatamente em vários servidores. [MCP tools specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools).

## 11. Proposed Skills boundary — vendor-neutral procedures

```text
Core DB/domain = estado compartilhado + invariantes + autoridade
MCP / API      = capabilities sobre esse domínio
Skill/playbook = procedimento sob demanda
Runtime/host   = ferramentas + modelo + sandbox + loop de execução
Git/CI         = versionamento + execução verificável de checks
```

As skills devem apontar para playbooks canônicos já existentes, com adaptadores finos para cada host. Não copiar as mesmas regras completas em AGENTS, skill, prompt de worker e docs.

| Workflow | Reutilização e contrato de saída |
|---|---|
| implement-task | task/spec-before-code/verify; resultado compacto, commit, checks e riscos |
| research-task | research + refs/raw; fatos/inferências separados, fontes e resultado versionado |
| review-change | Requisitos + diff/head SHA + verificações; findings acionáveis e verdict sem consumir toda conversa do autor |
| debug-incident | Reprodução, hipótese, evidência, correção e verificação; distinguir incidente de erro de ferramenta |
| architecture-decision | Alternativas, consequências e proposta no Core; decisão continua humana |
| close-session | Checkpoint, referência a resultados e identificação de evidência não coletada; sem atribuir aceite à conversa |
| integrate-results | Heads/base dos workers, ordem, resolução de conflitos e checks do conjunto; não aceitar checks de um head antigo |

**[RECOMENDAÇÃO]** Recorrência repetível vira código/configuração determinística. Skill ensina o procedimento e chama ferramentas; não substitui ownership, dependency validation ou idempotência. É também a distinção entre workflows predefinidos e loops autônomos discutida pela Anthropic. [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents).

## 12. Proposed Model Router architecture

### 12.1 Lugar e contrato

O router é uma função de policy que escolhe uma configuração elegível para **uma execução/papel**, não uma task manager, um runtime ou um decisor humano. Começar local, por código/config versionada, em modo recomendação/shadow. Core guarda a recomendação, razões, versão e configuração realmente usada. O host confirma se consegue aplicá-la.

```text
task/spec + papel + histórico + restrições
                   ↓
            capability filter
                   ↓
        policy determinística versionada
                   ↓
 seleção provider/model/effort + limites + review policy
                   ↓
adapter/host confirma configuração efetiva → run
                   ↓
checks/review/aceite + usage/coverage → histórico
```

Entrada: task_type, papel, complexidade com origem, risco, maturidade da spec, contexto esperado, ferramentas/modalidades, ambiente, disponibilidade de provider, orçamento, latência, tentativas anteriores, classe de falha, checks, review e desempenho de cohort comparável. Não inventar scores precisos sem rubrica; `unknown` é resultado legítimo.

Saída: decisão de executar/solicitar spec/escalar, provider e modelo exatos, runtime permitido, effort solicitado e seu mapeamento nativo, limites de tokens/tempo/tentativas/custo, requisitos de review, policy_version e reason_codes. Registrar configuração efetiva quando diferente da recomendação, com motivo.

### 12.2 Ordem das regras

1. Verificar autorização, ferramentas, modalidades, contexto máximo, disponibilidade e budget. Filtrar candidatos inelegíveis antes de otimizar custo.
2. Com spec insuficiente para risco alto, encaminhar para recon/especificação; um modelo mais caro não corrige requisitos contraditórios.
3. Selecionar candidatos pelo tipo/papel e evidência interna. Effort é específico de provider/modelo; `high` de dois fornecedores não é unidade comparável.
4. Otimizar custo esperado do ciclo completo sujeito a qualidade mínima e latência necessária. Usar preço estimado com coverage, não valor parcial tratado como total.
5. Definir feedback/retry/escalation por classe de falha e orçamento. Falha de rede ou teste quebrado de baseline não significa falta de capacidade do modelo.
6. Review negativo pode exigir correção, investigação ou humano. Tests verdes não anulam blocker real.
7. Persistir escolha e razões antes do dispatch; ligar observações e aceite ao resultado exato depois.

**[RECOMENDAÇÃO]** Reusar `judgment` para resultado de routing quando houver type/input_hash/question_version adequados; adicionar ligação à execução e versão da policy. Não criar tabela routing_decision separada até surgir requisito que judgment não consiga representar. `DECIDE_PROVIDER_CHAIN` existe como dado seedado, mas seu leitor tipado/decide() não está implementado; essa cadeia de classificadores não é um router de agentes pronto.

### 12.3 Medir custo e qualidade por task aceita

```text
Para uma cohort fechada de tasks:

CPA estimado = soma dos custos atribuídos de execução, falhas, retries,
               reviews e integração de TODAS as tasks da cohort
               / número de tasks aceitas segundo critério versionado

Publicar junto: acceptance rate, coverage de custo, retrabalho,
               blockers escapados, latência e minutos humanos
```

Não somar session.cost e custos de seus runs como se fossem consumos distintos. Não imputar o custo inteiro de uma conversa a todas as tasks tocadas. Quando atribuição for insuficiente, marcar overhead/unallocated, ou usar rateio explícito com baixa confiança. Trabalho de integração compartilhado conta uma vez. Custo humano só entra em USD se Pedro escolher uma taxa; até lá, medir minutos separadamente.

Contar uma unidade de resultado útil definida previamente; aumentar número de subtasks não deve artificialmente melhorar CPA. Com zero tasks aceitas, CPA é indefinido. Mostrar também custo por tentativa, custo por aceite e custo do fracasso, sem esconder rejeições do numerador. Histórico precisa controlar tipo/risco, spec, harness, dataset/checks e versão do código para evitar comparar cohorts incomparáveis.

O baseline deve ser um agente, sem router; avaliar inicialmente em amostra com rubricas e contexto pinado. A orientação oficial sobre agent evals separa traces de diagnóstico de datasets repetíveis; isso sustenta instrumentação antes de seleção automática. [Evaluate agent workflows](https://developers.openai.com/api/docs/guides/agent-evals).

## 13. Proposed multi-agent architecture — responsabilidades

Planner, researcher, worker, reviewer e integrator são **papéis de execução**, não necessariamente cinco pessoas/agentes permanentes nem cinco novos actors. O mesmo executor pode assumir papéis em runs diferentes, sem usar a mesma conversa para uma revisão que exige independência.

| Responsabilidade | Core | Runtime/host | Git/CI/GitHub |
|---|---|---|---|
| Objetivo, tasks, critérios e dependências | Autoridade | Propõe decomposição | Referências externas |
| Reserva e readiness | Autoridade transacional | Solicita/respeita claim | Não gerencia task |
| Modelo/effort | Policy/recomendação + registro efetivo | Seleciona/invoca o modelo disponível | — |
| Criar/agendar workers | Registra dispatch/intenção e limites | Executa spawn/CLI/subagent | — |
| Workspace isolado | Binding e ownership lógico | Cria/configura sandbox/worktree | Git mantém worktrees/branches |
| Escrever código/commit | Guarda refs/resultados | Worker opera ferramentas | Objetos, diffs e refs canônicos |
| Testes/review | Critérios e resultado indexado | Executa/revisa | CI/check runner e PR logs |
| Integração | Pré-condições, evidência e aceite | Integrator opera merge/conflitos | Git executa; GitHub governa PR remoto |
| Publicação/merge autorizado | Registra autorização | Respeita limites | Serviço aplica operação autorizada |
| Conhecimento/telemetria | Conecta refs e resultados | Produz evidência/síntese | Wiki/Git/R2 preservam conteúdo |

### 13.1 Paralelismo seguro

```text
Objetivo/task de integração
  ├── task A → run worker A → worktree A → head A → checks A
  └── task B → run worker B → worktree B → head B → checks B
                               │
                reviews sobre os heads específicos
                               ↓
       run integrator → head combinado → checks do conjunto
                               ↓
                    aceite do resultado integrado
```

O Core modela dependências e autorização; worktree não demonstra independência semântica. Tasks que alteram schema compartilhado, contratos ou mesmos arquivos podem precisar de serialização mesmo com worktrees separados. Paths de scope são sinais de conflito, não prova de ausência de dependências.

Começar com um agente; acrescentar revisor quando risco justificar; paralelizar workers somente quando entregas e interfaces forem separáveis. O runtime Codex já dispõe de mecanismos de subagentes e worktrees; o Git fornece worktrees com metadados próprios. Core deve guardar vínculos, não reproduzir essas implementações. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [Codex worktrees](https://learn.chatgpt.com/docs/environments/git-worktrees), [Git worktree](https://git-scm.com/docs/git-worktree).

### 13.2 Contratos novos necessários antes de dispatch automático

Claim identifica tentativa ou titular autorizado, versão e validade; executor antigo não pode fechar resultado depois de perder reserva. Para uso assistido, release/reclaim explícito é suficiente como primeiro passo; lease/heartbeat/fencing entram quando houver worker persistente concorrente.

Run precisa identificar repo, base/head completos, runtime/host, role, task, session e resultado. Worktree fora de project.paths pode não ser reconhecida pelo hook: introduzir binding por repo/run, sem depender somente de containment do path. Shell/host cria worktree, instala dependências e mantém regras locais.

Review/check deve ficar ligado a `head_sha` ou digest. Qualquer mudança posterior invalida o aceite daquele resultado conforme policy. Integrator não marca a task de integração aceita usando apenas testes individuais. Merge, publicação e ações externas seguem autorização humana aplicável.

Não fundir status de task com cada etapa do runtime. Run pode terminar failed ou submitted enquanto task segue in_progress. Tasks filhas podem ter como done_when um patch revisado; a task de integração pode exigir resultado combinado aceito. A regra atual de uma task por sessão e claim antes de agir precisa de interpretação explícita para papéis de revisão/delegação; não foi alterada nesta análise.

## 14. Target architecture — boundaries e fluxos

```text
                              HUMAN
                     objetivos / limites / aprovações
                                │ controle
                                ▼
                    Atlas ou cliente de interação
                                │
                 MCP / interface autenticada de domínio
                                │
                                ▼
 ┌────────────────── CORE CONTROL PLANE ────────────────────┐
 │ project/task/decision/session/policy                     │
 │ dependencies + ownership recuperável                     │
 │ runs + evidência de resultado/aceite                      │
 │ judgment/eval_result + referências de artefatos/telemetria │
 │ Postgres: estado corrente + audit events                 │
 └───────────────┬───────────────────▲──────────────────────┘
                 │ trabalho pronto   │ resultado/eventos/uso
                 ▼                   │
          COORDENADOR EXTERNO / workflow determinístico
                 │                   │
        router rule-based            │
       (policy versionada)           │
                 │                   │
       executor adapters ────────────┘
       Codex / Claude / outro host
                 │ agent flow
       ┌─────────┼──────────┬─────────┐
       ▼         ▼          ▼         ▼
    research   workers    reviewer  integrator
               │          │         │
               ▼          ▼         ▼
           Git worktrees / branches / commits
                           │
                    tests / CI / PR checks
                           │
                resultado pinado + aprovação
                           │
                      integração em Git

 DATA FLOW:
 docs/wiki/Git/raw/R2 → contexto por refs/pins → executor
 executor/CI → artifacts/logs nas casas canônicas → refs no Core

 EVENT FLOW:
 mutação de estado → trigger/audit event
 executor/hook → observação idempotente → run/session/eval
 consumer futuro → cursor/ack/dedupe, se automação exigir
```

Não há necessidade inicial de um serviço de cada caixa. Router e coordenador podem ser módulos/processos pequenos, com separação de responsabilidade. Skills selecionam procedimento; adapters escolhem como o host realiza a operação; Core mantém estado e verifica invariantes.

**Falhas:** indisponibilidade do Core pausa aquisição de novo trabalho/control writes; executor preserva evidência em spool e retoma ingestão. Morte de worker termina ou invalida sua reserva por política. Falha entre commit de estado e entrega de job exige outbox/dispatch idempotente quando existir dispatch automático; não basta consumir qualquer evento de auditoria como comando. Transcript expirado deve deixar explícito que evidência bruta já não está disponível.

## 15. Delta e KEEP / REFINE / ADD / REMOVE / DEFER

Prioridades abaixo são arquiteturais da proposta, não mudança de priority nas tasks existentes.

| Área | Hoje | Target | Gap | Prioridade |
|---|---|---|---|---|
| Papel do Core | Coordenação assistida e estado | Control plane durável | Contratos de run/aceite | P1 |
| Session | Conversa com ended_at no checkpoint | Conversa com checkpoint e fechamento distintos | Semântica/duração | P1 |
| Execução | Implícita no transcript | Run associado a task/result | Nova identidade/correlação | P1 |
| Telemetria | Uso/custo por conversa | Observação por run com cobertura | Parcial/unknown/preço versionado | P1 |
| Aceite | done + outcome | Evidência vinculada à versão avaliada | Review/check/accepted | P1 |
| Claims | Atômico por actor | Recuperável e autorizado | Release/reclaim/owner/version; lease depois | P1 antes de autonomia |
| Dependencies | Uma blocked_by | Arestas + readiness + cycle checks | Fan-in/invariantes | P2; P1 antes de scheduler |
| Contexto | Brief/ref/hash parcial | Manifest pinado e pequeno | Proveniência efetiva | P2 |
| MCP | 20 tools, JSON textual | Mesma fronteira, contratos programáticos | Outputs e capabilities novas seletivas | P2 |
| Approvals | Trigger humano + hook/constituição | Aprovação autenticada na fronteira | Stage/aceite remoto | P1 antes de remoto |
| Audit/event | Snapshots e eventos específicos | Audit íntegro e eventos correlacionados | Autor real, imutabilidade, dedupe | P2 |
| Git/workspace | Host e facts de commits | Host/Git + vínculo repo/run | Worktree binding/result SHA | P2 |
| Skills | Playbooks e skills do ecossistema | Procedimentos reutilizados sob demanda | Adaptadores/output contracts | P2 |
| Evals | Wiki-v0 + schema sem uso no Core | Aceite/qualidade por cohort | Rubricas e ingestão | P1 mínimo; P2 benchmark |
| Router | Hipótese | Regras medidas em shadow | Histórico confiável/capability map | P3 |
| Automation | close local e scripts | Worker coordenado com recovery | Queue/ack/cancel/budgets | P3 após garantias |
| Knowledge/retrieval | Wiki/docs/index | Preservar + busca medida | Pins; sem vetor antecipado | P2 |

| Classe | Mudanças propostas |
|---|---|
| KEEP | Postgres/RLS, grafo na DB, MCP stdio, harness, checkpoints, wiki/Git/refs, Echo simples, tests |
| REFINE | Semântica de session/custo, owner em updates, audit actor, hashes, aprovações, documentação e readonly do drift |
| ADD | Run mínimo, evidência de aceite, dependências quando necessário, release/reclaim, context manifest, bindings de workspace |
| REMOVE | Gradualmente, duplicação de regras de lifecycle nos consumidores e textos de estado obsoletos; alias legado só quando sem consumidor |
| DEFER | Runtime próprio, event sourcing, event bus, vector DB, ML, router autônomo, trace de toda tool em tabela, grafo/plataforma genéricos |

Nenhuma classe autoriza apagar arquivo, migrar dado ou editar governança nesta sessão. `judgment` e `eval_result` existentes devem ganhar fluxo real antes de serem substituídas por tabelas sinônimas.

## 16. Implementation roadmap — evolução incremental

### Phase 0 — contrato e baseline confiável

**Objective:** definir e medir o ciclo atual antes de automação. **Deliverables:** spec curta task/session/run/result/acceptance; mapa dos escritores; semântica explícita de custos/coverage; baseline de tarefas representativas; divergências de documentação catalogadas. **Dependencies:** revisão desta arquitetura e escolha da unidade de aceite. **Risks:** confundir entrega com aprovação, tratar assinatura como API faturada, inflar processo. **Acceptance criteria:** uma task real pode ser rastreada de critério a evidência; ausência de uso/custo aparece como unknown; baseline reproduzível; nenhuma duplicação de work state.

### Phase 1 — fatia mínima de execução e evidência

**Objective:** distinguir conversa de tentativa e demonstrar aceite atribuível. **Deliverables:** agent_run mínimo, record/read_run idempotentes, vínculo a session/task, resultado SHA/digest, eval_result ligado à tentativa/resultado, fechamento de session correto e custos com coverage. **Dependencies:** Phase 0 e aprovação de schema específico, quando necessário. **Risks:** acumular sessões e runs como duplicata, somar custos duas vezes, invalidar legado. **Acceptance criteria:** mesma task com duas tentativas e review produz histórico separado; reenvio não duplica; mudança de head invalida checks antigos; legado permanece legível; troca Claude→Codex conserva task e contexto mínimo.

### Phase 2 — coordenação segura e integração de agentes

**Objective:** suportar dois executores sem concorrência invisível. **Deliverables:** release/reclaim autorizado; update com owner/version; readiness/dependências com proteção de ciclos; binding repo/base/workspace; adapter de entrada/saída para os hosts usados. Lease/fencing apenas para worker automático persistente. **Dependencies:** Phase 1 e modelo de autorização. **Risks:** claims abandonados, executor antigo entregando após reclaim, conflito semântico apesar de paths distintos. **Acceptance criteria:** claim concorrente tem um vencedor; escritor não autorizado é recusado; predecessor pendente impede dispatch; processo morto permite recuperação; resultado atrasado não fecha uma execução substituída; worktree fora da raiz original resolve corretamente seu projeto.

### Phase 3 — qualidade e evals comparáveis

**Objective:** medir qualidade e custo do ciclo completo. **Deliverables:** rubricas por tipo/risco, reviews sobre resultado exato, checks normalizados, cohorts e relatório CPA/acceptance/coverage/tempo humano; aproveitar wiki-v0 como suíte específica. **Dependencies:** runs/evidências e tarefa aceita bem definida. **Risks:** judge circular, benchmark fácil, rubrica que não captura utilidade, baseline contaminado pela própria spec. **Acceptance criteria:** uma rejeição real aparece no histórico e no numerador do custo; critérios detectam falhas relevantes; análise humana confirma utilidade; datasets/checks/versions permitem repetir comparação.

### Phase 4 — router determinístico em shadow, depois assistido

**Objective:** testar escolhas sem transferir autonomia prematuramente. **Deliverables:** capability registry pequeno, policy versionada, input/reason codes, recomendação por papel, comparação com configuração efetiva e regras de escalation. **Dependencies:** Phase 3 e amostra suficiente por tipo; sem ML. **Risks:** escolher modelo incapaz de usar tools, otimizar custo parcial, esforço incomparável, confundir indisponibilidade com baixa qualidade. **Acceptance criteria:** replay da mesma entrada/policy explica a escolha; risco/capabilities têm precedência; nenhuma escolha viola budget; desempenho comparado ao baseline; avanço para assistido só após julgamento dos resultados.

### Phase 5 — automação limitada e recuperável

**Objective:** automatizar um workflow já estabilizado. **Deliverables:** coordenador/worker externo, dispatch com idempotência, cancelamento, recovery, limites de concorrência/tempo/custo, outbox quando necessária e interface mínima no Atlas. **Dependencies:** claims, autorização, evidências, evals e router assistido se o fluxo o exigir. **Risks:** jobs órfãos, entrega duplicada, retry infinito, custo recorrente, ações externas sem autorização. **Acceptance criteria:** reinício no meio de cada etapa retoma sem duplicar aceite/consumo; executor atrasado é recusado; cancelamento interrompe novo trabalho; consumo respeita orçamento; nenhum merge/deploy/publicação ultrapassa autorização.

Cada fase deve começar como pequena task revisável e medir uma predição. O roadmap não cria um pacote de migrations nem substitui o backlog existente. F3/F4 já planejadas precisam ser reconciliadas com esta proposta, não duplicadas.

## 17. Open questions / uncertainties

1. **Aceite:** qual resultado torna uma task aceita em build, research e content? Testes + review, integração local, PR aprovado ou julgamento humano variam por tipo; escolher antes de calcular CPA.
2. **Primeiro workflow:** o piloto será execução assistida em desktop ou worker recorrente via CLI? Isso determina urgência de lease, autenticação e fila.
3. **Autorização:** qual mecanismo deve comprovar stage/decisão/merge em clientes sem hook? Texto de human_quote não é autenticação universal.
4. **Runs e conversas:** uma run pode atravessar sessões por compaction/resume? Começar simples, mantendo tentativa separada de conversa; adicionar relação múltipla quando necessário.
5. **Orçamento:** medir custo equivalente, desembolso de API, consumo de assinatura ou todos em colunas distintas? Não misturar bases.
6. **Retenção:** quais transcripts/artefatos precisam sobreviver à máquina e por quanto tempo? Onde arquivar e quem pode ler?
7. **Atlas:** quais escrituras realmente realiza, como autentica o humano e quanto da regra de domínio pode compartilhar? Código/UI externa não foi verificado aqui.
8. **Mac/Gemini/outro provider:** MCP configurável não prova gates/telemetria compatíveis. Exigir capability report e teste real por adapter.
9. **Objetivos compostos:** bastam task de integração + tasks filhas/relações, ou há consumidor para objective/workflow separado? Não criar essa entidade antecipadamente.
10. **Contratos entre projetos:** dependência pode existir entre projetos; como respeitar escopo de contexto sem esconder readiness? Retornar somente evidência necessária da dependência.
11. **Política de roles:** reconciliar uma task por sessão/claim antes de agir com reviewers e subtasks em runtime multi-agent. A constituição vigente não foi alterada.

Limites da investigação: verificados repo, histórico selecionado, decisões e catálogo/estado do Core, identidade MCP e suíte do MCP. Não verificados deploy/health de Echo, configuração e execução no Mac, UI/código de Atlas, faturamento real, testes adversariais de autorização, todas as condições de recovery ou benchmarks de modelos. Falhas de replay/spool e multi-tenant mencionadas são inferências a validar, não incidentes constatados.

## 18. PRIMEIRA mudança a implementar

**[RECOMENDAÇÃO] Criar uma fatia mínima de identidade da execução e evidência do resultado, antes do router.**

Contrato inicial proposto:

```text
task: trabalho + critérios + status existente
session: conversa + checkpoint + referências
run: uma tentativa de um papel/executor sobre uma task
result: commit/digest + referências de artefato
eval_result: verificação/review/aceite sobre run + result revision
```

Run mínimo deve conter ID e chave de idempotência, task/session/actor, role, runtime/client/host, configuração efetiva provider/model/effort quando observável, início/fim reais, status de execução, tentativa anterior opcional e ref de resultado. Uso e custo entram com origem/coverage; dados não observados ficam desconhecidos. Payload detalhado pode continuar em evidência externa, sem normalizar todas as tools em tabelas.

Reusar `eval_result` para registrar aceite/check/review com evaluator/rubric/version e result ref; seu `run_id` atual de suíte precisa ser preservado ou renomeado cuidadosamente, sem fingir que já é FK de execução. Reusar `judgment` quando routing existir. Session.usage fica como observação/rollup legado, sem dupla contagem.

**Piloto:** uma task bem especificada, uma execução worker e uma revisão com contexto limpo; um resultado identificado, checks reais, aceite explícito e custo com coverage. A coleta pode começar manual/assistida por MCP, sem spawn automático. O piloto testa o contrato, não a superioridade de multiagente ou de provider.

**Critérios de aceite da primeira mudança:** record_run repetido não cria outra tentativa; uma retry gera nova tentativa ligada à anterior; review aponta o head/digest avaliado; `done` e aceite são distinguíveis; dado ausente não vira zero; relatório reconstrói task→run→resultado→eval sem abrir a conversa inteira; todas as verificações do repo e do caminho MCP real passam; dados antigos seguem acessíveis.

**Por que primeiro:** sem isso, não se pode responder com precisão qual configuração executou o trabalho, quantas tentativas houve, qual versão foi aceita ou quanto custou o ciclo completo. Automatizar a escolha agora ampliaria uma medição ambígua. Release/reclaim e proteção de ownership vêm antes de qualquer despacho autônomo de vários escritores, na fase seguinte ou antecipados se esse for o primeiro piloto escolhido.

Esta é proposta para revisão. Não foram criados schema, migrations, router, workers, skills ou alterações de código.

## Evidências e proveniência

Ponteiros locais abaixo indicam o código observado no commit-base. Os registros ao vivo são identificados por UUID; contagens são snapshot datado, não status permanente.

| Ref | Fonte |
|---|---|
| E1 | [MCP server](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/server.ts:107) e [entrypoint](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/index.ts:1) |
| E2 | [claim e adaptadores MCP](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/tools.ts:102) |
| E3 | [task updates e validações](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/tasks.ts:123) |
| E4 | [checkpoint e ended_at](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/checkpoint.ts:82) |
| E5 | [decision acceptance](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/decisions.ts:1) |
| E6 | [brief](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/brief.ts:1) e [document resolver](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/documents.ts:1) |
| E7 | [policies](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/policy.ts:1), [project operations](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/projects.ts:1) e [DoD sintático](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/validate.ts:1) |
| E8 | [DB/connection/account](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/db.ts:1), [actor resolution](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/actor.ts:1) |
| E9 | [hook lifecycle](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/hook/hook.ts:1) |
| E10 | [facts, custos e flush](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/hook/store.ts:102) |
| E11 | [transcript, sidechains e parsers](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/hook/transcript.ts:172) |
| E12 | [spool/recovery](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/hook/state.ts:102) |
| E13 | [harness hash](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/hook/version.ts:12) e [canonical config](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/harness.config.json:1) |
| E14 | [Echo HTTP](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/echo/src/index.js:1) e [Echo package](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/echo/package.json:1) |
| E15 | [wiki eval runner](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/evals/wiki/run.mjs:1) |
| E16 | [drift checker](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/scripts/drift-check.ts:109) |
| E17 | [schema inicial/event/RLS](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/migrations/001_core_schema.sql:1), [harness schema](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/migrations/004_harness_v2.sql:1) |
| E18 | [grants da aplicação](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/migrations/002_app_role.sql:1) e [task transitions](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/migrations/006_task_status_transitions.sql:1) |
| E19 | [rollback de testes](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/test/helpers/tx.ts:1) e [protocolo real](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/test/protocol.test.ts:1) |
| E20 | [Handbook analisado como hipótese](model-router-handbook-v1-2026-10-01.md:558) |

Decisões lidas no banco: D-33 `1a8be17c-6d1c-48fd-aefb-4fad1a266b8c`; memória em duas metades `4c9cf806-1a45-4bc0-addd-4fea9c28ead2`; D-12 revista `5b0c7792-f697-4be1-ba7f-be834970439e`. Specs consultadas via read_document: FOUNDATION-SPEC-v0.1, HARNESS-SPEC-v0.2, MEMORY-SPEC-v0.1; playbooks orchestration e verify. Esses documentos foram usados como intenção e governança, confrontados com implementação e registros.

F1.5 **Verificação da F1: sessão real no Claude e no Codex**, `54de36d2-e3c3-4577-a7e3-0e4e7c0c0f13`, consultada como done. Sessão de evidência Codex `3114f4ca-5fba-45e6-8aad-7c92b61d5c57`: 19 chamadas, usage gpt-6.1-sol e cost_usd equivalente `0.4298`, verificados nesta investigação. A pesquisa anterior de custos serviu como ponteiro; o comportamento atual foi reconferido no código/DB.

Task existente **Permitir desfazer claim acidental de task no Core**, `67058658-23e8-411c-9350-3ce3fe8f609b`, já cobre parte de release/reclaim. **F3 decide() com Jev, worker assíncrono e triagem de captura**, `e9910f78-a6f6-4e3e-a649-a8e6ca28dc53`, e **F4 laço de evals: suíte multi-cliente, revisão semanal e lições**, `1ee95306-a4a9-4245-9893-e39e0733acf3`, são planejamento existente, não mecanismos implementados demonstrados por seus títulos.
