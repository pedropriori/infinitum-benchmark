# E1 — spec mínima de tentativa, resultado e aceite

> **Status (2026-10-03): proposta; execução adiada.** Ver [fluxo-de-trabalho-2026-10-03](../../../../infinitum-core/docs/fluxo-de-trabalho-2026-10-03.md) §3 — as specs ficam como referência técnica, não como fila.

Versão proposta 0.1, 2026-10-01. **Não aceita; implementação e delta de schema não autorizados nesta sessão.** Dono: Infinitum Core. Task de planejamento: `8b33a92a-6862-45bd-9344-13f4dd1ff13d`. Direção proposta: `7ebfa39d-1d04-4eba-9d51-c4499dce5ff2`.

Relacionada ao [plano](control-plane-execution-plan-2026-10-01.md), à [revisão fase 1, especialmente §18](core-control-plane-architecture-review-2026-10-01.md) e à [fase 2, especialmente §3/§14](ecosystem-control-plane-deep-dive-phase-2-2026-10-01.md). As [specs seguintes](control-plane-follow-on-specs-v0.1.md) não são pré-requisitos integrais de E1.

## 1. Problema, hipótese e consumidor

[FATO reconferido] `task` guarda trabalho e DoD textual; `session` guarda conversa. `eval_result.run_id` é texto de agrupamento de suíte, não FK de execução. `checkpoint` preenche `ended_at` enquanto a conversa continua. Custo de sessão pode ser parcial: o cálculo soma os modelos com preço conhecido. O resultado avaliado não tem vínculo obrigatório com revisão/digest nem com quem o aceitou.

**Problema:** não reconstruímos com um contrato confiável qual tentativa produziu uma revisão, quais checks/review a avaliaram, qual versão foi aceita e quão completo é seu custo. `done` e ponteiro sintaticamente válido são insuficientes para isso.

**Predição:** com um envelope de tentativa e avaliações ligadas ao resultado exato, um revisor consegue reconstruir o ciclo sem ler a conversa do autor; reenviar registros não duplica tentativas/custo e mudar resultado nunca herda aceite antigo. P1 mede essa predição, não a superioridade de um modelo.

Consumidores iniciais: agente no MCP local, humano no chat com gate de proveniência, revisor em outra conversa, consulta `read_run`. Hooks fornecem referências/observações disponíveis, sem spawn automático. Atlas continua consumidor legado de task/session e só exibe runs na E6; CLI entra na E4. Nenhuma venture precisa mudar seu schema.

## 2. Escopo fechado e exclusões

Entra: envelope `agent_run`; resultado imutável por tentativa; seleção explícita de resultado da task; avaliações/checks/review/aceite em `eval_result` com novos vínculos; chaves de idempotência; autorização das operações novas; leitura compacta; cobertura de telemetria; ciclo correto das **novas** sessões no MCP/hooks; piloto P1 serial. Uma execução pertence a uma task e uma conversa. Compaction na mesma conversa não inicia outra tentativa. Retomada em conversa diferente inicia nova tentativa, com `retry_of` quando continua o mesmo objetivo.

Fica fora: lifecycle novo para task, scheduler, router, parallel workers, heartbeat/lease, recovery automático, emissão de jobs por audit event, novo ORM, nova tabela de review/aceite/trace, coleta de toda tool, reprocessamento de transcripts históricos, deploy/merge/publicação, mudança da constituição ou instalação de runtime. `task.done` não passa a exigir aceite globalmente. E3 trata ownership de tasks existentes; E1 impõe ownership só às suas operações novas.

**Limite operacional:** um escritor assistido por task, sem uso concorrente do Atlas para mudar essa task durante P1. Esse é um limite do piloto, não uma garantia de exclusão que já exista. Escritores legados ainda podem modificar tasks; uma divergência de critério/claim precisa ser detectada e recusar seleção/aceite novo. Não chamar E1 de coordenação multiagente segura.

## 3. Vocabulário e autoridade

| Objeto | Significa | Autoridade |
|---|---|---|
| Task | Trabalho, `why`, `done_when`, status, próximo passo | Core existente |
| Session | Conversa e checkpoints; pode produzir vários runs seriais | Core; transcript bruto no cliente |
| Run | Uma tentativa de worker ou reviewer, numa task/conversa | Core para envelope; host para execução |
| Resultado | Manifest de refs + revisão/digest produzido pelo run | Bytes no Git/armazenamento canônico; envelope no Core |
| Check | Execução determinística de comando sobre resultado identificado | Runner/log, resumo em `eval_result` |
| Review | Parecer sobre critérios e resultado específico | Avaliação no Core para review local; GitHub canônico se futuramente PR |
| Aceite | Humano confirma que esse resultado satisfaz a unidade combinada | Core; não equivale a decision governante nem a autorização externa |

```text
task de autor + critérios congelados → run worker → resultado identificado
                                                   │
                                     task de review + run reviewer
                                                   │
                             checks + parecer sobre o mesmo digest
                                                   │
                         confirmação humana sobre resultado e critérios
                                                   ▼
                            aceite efetivo da versão selecionada

outro resultado selecionado → avaliações anteriores continuam históricas
                           → aceite do novo = pendente, nunca herdado
```

Review não faz claim da task do autor. Tem task própria com `links` para a task e run-alvo, lê resultado e publica parecer; não altera status/outcome do autor. Assim o piloto respeita uma task por sessão sem mudar R-03. Não criar um actor novo para cada tentativa ou papel.

## 4. Dados mínimos e delta aditivo proposto

Os nomes abaixo são o contrato proposto para revisão de schema, **não DDL aplicado**. Todos os registros carregam `account_id`. Relações novas verificam mesma conta e projeto permitido tanto em gravação quanto em FK/constraint apropriada; UUID válido sozinho não demonstra isolamento.

### 4.1 `agent_run`

| Campo/grupo | Contrato v1 |
|---|---|
| `id`, `account_id`, `task_id`, `session_id`, `actor_id` | UUIDs; identidade/conta derivadas do contexto autenticado, nunca aceitas como autoridade de payload. Task e session existem na conta, pertencem ao projeto e ao actor permitidos. |
| `origin`, `idempotency_key`, `request_digest` | Origem controlada do adapter + chave do produtor; únicos por conta/origem/chave. Payload canônico hasheado pelo servidor; mesmo registro reenviado retorna mesmo ID, payload diferente com a mesma chave é conflito. |
| `role`, `runtime`, `client`, `host` | `worker` ou `reviewer` nesta versão; strings de runtime/cliente sem enum de fornecedor; host/máquina do contexto. Reviewer tem sua task própria. |
| `status`, `revision` | `running`, `submitted`, `failed`, `cancelled`; revisão inteira para compare-and-set. `submitted/failed/cancelled` terminais. |
| `retry_of` | Run anterior da mesma task/role, já terminal; nova chave e novo ID. Não há `parent_run_id` ou spawn nesta entrega. |
| `started_at`, `ended_at`, `recorded_at`, `time_source` | Tempo observado da execução + origem (`host` ou observação manual explícita); recebimento server-side separado. Final exige fim ≥ início. Não usar ended_at da session como relógio do run. |
| `claim_snapshot`, `criteria_snapshot` | Actor/claimed_at atuais, task kind + done_when + spec ref/revisão + SHA-256 dos critérios. Valores observados no início; escrita/seleção/aceite valida que não mudaram. Sem inventar epoch/fencing global em E1. |
| `context_manifest` | Lista pequena de refs realmente consultadas e suas revisões/digests, harness hash e policy efetiva relevante. Nada de prompts ou corpus inteiro. Fonte suja registra base SHA + dirty digest; não finge commit limpo. |
| `configuration` | Provider/model/effort solicitados e efetivos, origem da observação; campos não observáveis nulos com `unknown_reason`. Effort nativo preservado; não comparar high entre fornecedores como unidade comum. |
| `result` | Nulo enquanto running; manifest estrito e imutável ao submeter. Formato §4.2. Uma tentativa tem no máximo um resultado submetido; correção inicia nova tentativa. |
| `terminal_request` | Recibo nullable do finish: origin/key/request digest e resposta estável. A chave de criação do run não é reutilizada como chave de uma operação diferente. |
| `telemetry` | Observações tipadas opcionais, com IDs de origem/dedupe e coverage conforme §7. Zero só com observação explícita; ausência = unknown. Atualização tardia de telemetria não muda result digest. |

Constraints: unicidade de idempotência; status/transições; relação entre terminal/fim/resultado; retry sem ciclo e na mesma task/role; identidade/conta de vínculos; imutabilidade do resultado/critério; revisão esperada. Enum de role/status de execução pode ser tipo/check próprio sem alterar enum `task_status`.

### 4.2 Manifest de resultado

Obrigatórios: `schema_version`, `producing_run_id`, `artifact_refs[]`, `result_digest`, `criteria_digest`, `limitations[]`. Git: repo identificável, commit completo, paths de artefato e digest SHA-256 por arquivo/manifest. Documentos não commitados podem ser registrados como submissão provisória com `base_sha` e digest dos bytes, mas P1 só aceita versão commitada localmente. Branch/path sozinhos não identificam revisão. Não abrir automaticamente URI retornada pelo executor.

`result_digest` = SHA-256 da representação JSON canônica do manifest sem seu próprio digest; artefatos ficam ordenados por identidade/ref e carregam digests dos bytes. UTF-8, chaves ordenadas, arrays com ordem definida, sem timestamp volátil no digest. O módulo de canonização deve ser puro e compartilhado. Conteúdo de arquivo é validado pelo check runner, não consultado pelo banco.

Refs de logs/checks identificam armazenamento/revisão/digest; dados brutos continuam fora do Core. No piloto, docs/logs leves ficam no Git do Core junto da evidência; transcript local é diagnóstico opcional com `availability=local_cache`, não requisito para reconstruir aceite. Raw expirado pode ter ref preservada com `expired/unavailable`; resultado/review/aceite precisam continuar duráveis.

### 4.3 Seleção de resultado da task

Adicionar `task.current_result_run_id` nullable (FK para run da mesma task/conta) para escolher explicitamente a versão corrente; nenhuma coluna accepted/status nova na task. Na submissão worker, seleção inicial é atômica com resultado, verificando snapshot de claim/critérios e pointer esperado (`null` ou run anterior declarado). Reviewer não seleciona resultado na task do autor.

Aceite efetivo é projeção das avaliações humanas sobre `current_result_run_id + result_digest + criteria_digest`; o campo de task nunca guarda segunda cópia de verdict. Novo resultado selecionado deixa as avaliações antigas legíveis e a nova revisão pendente. Conflito de seleção exige ler o estado, não sobrescrever silenciosamente. Se critérios mudarem, criar tentativa com novo snapshot; avaliações anteriores não satisfazem a nova unidade.

### 4.4 `eval_result`: reutilizar sem quebrar suíte

Preservar `run_id text` com sua semântica de **suite run**; não converter nem reusar como FK. Adicionar campos nullable para novos registros: `execution_run_id` (run produtor avaliado), `evaluator_run_id` (reviewer quando houver), `evaluator_actor_id`, `result_digest`, `criteria_digest`, `evaluation_kind` (`check|review|acceptance`), `rubric_ref`, `rubric_digest`, `origin`, `idempotency_key`, `request_digest`. `details` recebe objeto estrito v1 validado; não é schema coringa.

Dados específicos: check = comando/runner/ambiente/status/log ref; review = critérios avaliados, findings com severidade/ref e verdict; acceptance = quote ou ref da ação humana, conversation/principal, verdict `accepted|rejected`, referências de checks/review e motivos. `passed`/`score` permanecem compatíveis e não substituem verdict. Check não executado = `not_run`, não passed. Aceite humano usa `evaluator=human`; o agente registrador e o humano são identidades distintas no audit da operação.

Avaliações novas são imutáveis via API; correção/supersession gera nova linha ligada à anterior em details tipado. Uma recusa humana pode ser superseded por novo aceite explícito **da mesma revisão**, com justificativa e trilha. Nova revisão requer novas avaliações. Labels Jev continuam em `judgment`, fora de E1.

Não há promessa de ledger criptograficamente imutável: a role existente pode escrever audit/eval por SQL. E1 registra eventos das novas operações e restringe APIs; reforço de grants/audit para serviço remoto entra na E2/E9, não fica implicitamente certificado pelo trigger.

## 5. Operações e invariantes

Superfície proposta compacta: `record_run` (start/finish/observation), `read_run`, `record_eval`, `accept_result`. Biblioteca de domínio implementa invariantes; MCP é adapter fino com schema de entrada/saída e erro estruturado. Não expor SQL arbitrário. `read_run` retorna envelope, refs e avaliações em leitura escopada; inclui pointer corrente da task e `acceptance_state=not_requested|awaiting_human|accepted|rejected|superseded`, derivado e nunca tratado como status de task.

| Operação | Pré-condição / transação | Saída |
|---|---|---|
| `record_run(start)` | Task ativa e reservada pelo actor da conversa; criteria/spec completos; reviewer reserva só sua task. RLS/contexto autenticado. | Run ID, revision, recorded/replayed, snapshot de critério/claim. |
| `record_run(finish)` | Próprio run running; revision esperada e mesma conversa. Submit exige manifest; failed/cancelled exigem classe/motivo. Dedupe por ID de operação; resultado + pointer worker na mesma transação. | Terminal + pointer + digest; ou erro explícito sem meia submissão. |
| `record_run(observation)` | Próprio run; ID de observação único, fonte e coverage validados. Pode chegar após finish sem editar manifest. | Observação incorporada/replayed; resumo de coverage. |
| `record_eval` | Alvo existe e foi submetido; digest/criteria conferem. Check vem de produtor autorizado; reviewer_run tem task própria e actor/contexto; nenhum autoaceite. | Avaliação ID/replayed, target e provenance. |
| `accept_result` | Resultado corrente; mesma revisão/critérios; checks/review requeridos presentes e sem blocker aberto; identidade humana ou delegação local comprovada. | Registro humano de aceitação/rejeição sobre o target exato; task.status não muda. |

`accept_result` não cria `decision`, não muda stage e não autoriza merge/deploy. Para o piloto no chat local, seguir o padrão já existente de human_quote + conversation_id e confirmação no transcript por G9, ampliando explicitamente o gate à nova operação. O domínio exige contexto de adapter confiável e registra registrador/humano/evidência; uma string de quote arbitrária não concede papel humano. **Sem hook/prova de proveniência ou origem remota, recusar essa delegação**. Cliente autenticado humano futuro é E2/E9. O mesmo actor de agente não pode assumir identidade humana por campo de entrada.

Contexto de conversa para escrita também precisa vir do binding verificado do adapter/host; receber qualquer `conversation_id` no payload não prova autoria da conversa. `read_run` pode usar refs fornecidas pelo chamador em seu escopo; operações de escrita usam identidade/binding do contexto. Limites de autenticação do MCP local ficam explícitos, sem certificar clientes remotos.

Na criação, idempotência usa o recibo do run. Finish usa seu próprio recibo terminal, persistido na mesma transação da transição/seleção; reenviar depois de nova seleção nunca repromove o resultado antigo. Telemetria usa source IDs únicos no objeto tipado, incorporados com lock/revision sem acumular observação repetida. Eval/aceite usam seus recibos de avaliação. Campos de recebimento gerados pelo servidor não entram no digest do pedido; timestamps observados do chamador são estáveis no reenvio. Aceite `accepted` exige os checks/review definidos; `rejected` pode ser registrado pelo humano mesmo com evidência incompleta, desde que identidade e alvo exato sejam válidos.

Máquina de execução:

```text
start ──→ running ──→ submitted (resultado fixo)
                ├──→ failed (classe + motivo)
                └──→ cancelled (solicitante + motivo)

nova tentativa ── retry_of ──→ tentativa anterior terminal
telemetria tardia ──→ observações deduplicadas; resultado não muda
```

Cancelamento em E1 é registro assistido após o host interromper; não pretende matar processo. Task pode continuar in_progress após failed/cancelled/submitted. `done` continua a semântica antiga de entrega; a task de review pode estar done com findings negativos. Nenhum executor antigo ganha licença para submeter por ter ainda o mesmo actor: operações novas conferem session, snapshot e revision do run.

Erros propostos, com mensagem e ação: `RUN_NOT_FOUND` (conferir ID/escopo); `RUN_IDEMPOTENCY_CONFLICT` (nova chave só para nova operação, não mascarar payload alterado); `RUN_INVALID_TRANSITION` (ler estado); `RUN_REVISION_CONFLICT` (reler e reconciliar); `RUN_OWNER_MISMATCH` (usar contexto autorizado); `RESULT_DIGEST_MISMATCH` (fixar e reavaliar revisão); `TASK_CONTEXT_CHANGED` (nova tentativa/spec); `RESULT_SELECTION_CONFLICT` (reler pointer); `EVAL_TARGET_MISMATCH` (avaliar digest correto); `ACCEPTANCE_REQUIREMENTS_MISSING` (produzir checks/review); `HUMAN_PROVENANCE_REQUIRED` (confirmar no cliente com gate ou identidade humana). Sem fallback silencioso para aceitar/outcome/default de policy.

## 6. Session: correção proporcional e compatibilidade

Novas sessions: checkpoint atualiza `checkpoint_at`/intenção; não preenche `ended_at`. Hook close define fim quando observado; cliente MCP sem hook fornece fechamento explícito autenticado ou fica `close_state=unknown`. Acrescentar indicador de origem do fechamento em facts tipado; não reclassificar sessões históricas por palpite. Retomada/compaction na mesma conversa preserva ID de sessão; não apagar encerramento real anterior ao receber observação atrasada. Nova reabertura depois de close gera erro de lifecycle ou conversa nova, conforme adapter, nunca falsifica duração.

`brief`/`list_sessions` precisam admitir sessão com checkpoint e ainda aberta: filtro por checkpoint/outcome apropriado, preservando ordenação/intenção atual. Consumers que usam ended_at como prova de encerramento devem exibir unknown no legado. Atlas continuará legível mesmo sem UI de run; `recordSession` legado do Atlas não deve ser removido na E1, mas é mapeado/classificado como observação humana pontual. Na E2 passa pelo comando comum.

Compatibilidade adicional reconferida no fechamento: decisão `d88ea36a-2222-47bc-a875-627c162e058f` e commit `8b758c4`, produzidos em outra conversa, preservam todas as open_questions sem criar tasks automaticamente; o brief mostra N e aponta read_session, e só deferred_questions com gatilho cria task. E1 deve preservar esse comportamento e suas provas ao alterar ended_at/filtros. O servidor MCP já aberto pode carregar revisão antiga; verificar versão efetiva no smoke, sem equiparar HEAD à versão carregada.

Migration futura aditiva: nova tabela run, vínculo nullable no task e novos campos nullable no eval; valores históricos permanecem nulos, sem backfill sintético. Índices para idempotência e leitura por task; RLS enable/force e grants mínimos; account igualdade nas relações. Não alterar policy global de DoD. Remover suporte legado só em contrato de adoção posterior.

## 7. Uso, custos e cobertura

Contrato mínimo de observação: `source_id`, `source_ref`, `observed_at`, `usage` tipado ou null, `configuration_ref`, `coverage=complete|partial|unknown`, `missing_components[]`, `estimated_cost` opcional com moeda/base/preço por revisão, `billed_cost_ref` opcional. Modelo não precificado não custa zero. Mudança de parser/preço gera nova revisão de observação, não soma de consumo repetido. IDs de resposta são unidade de dedupe quando disponíveis; observação manual não ganha precisão inventada.

Em E1 pode haver apenas unknown por run e rollup de session; não construir parser novo para inferir esforço/custo por run. Se uma conversa pertence só à task do autor, pode ser fonte de custo do ciclo, explicitando overhead e cobertura; sessão do reviewer pertence à sua task e contribui uma vez ao ciclo avaliado. Se sessão tocou várias tasks, consumo é `unallocated` até critério explícito. Não atribuir o custo inteiro a cada uma.

```text
IDs de consumo únicos → custos observados/estimados do ciclo
                                     │
                                     ├─ execução + retry + review + overhead declarado
                                     └─ session rollup é projeção, nunca parcela adicional
```

Custo equivalente de lista, desembolso API e consumo de assinatura são bases distintas. Só publicar CPA comparável na E6, com cohort e quantidade de unidades aceitas previamente definidas. Se não houver unidade aceita ou coverage suficiente, valor comparativo é indisponível; publicar limites/observações, sem preencher zero.

## 8. P1: roteiro assistido e régua

Artefato: **correção da seção Codex em `hooks/README.md`**, mantendo instalação/retenção e demais seções. Autor não corrige globalmente README/specs/F1.5. Evidência inicial: task F1.5 `54de36d2-e3c3-4577-a7e3-0e4e7c0c0f13`, `mcp/src/hook/store.ts`, `transcript.ts`, configuração de preço vigente local. Nenhuma consulta paga de catálogo é necessária para reproduzir o comportamento do código; claims de preços atuais exigiriam pesquisa fora desse escopo.

Antes de começar: E1 operante e autorização do escopo/schema; criar tasks P1a autor, P1b revisor, P1c humano conforme plano. Snapshot do repo/diffs; commits seletivos, preservando estas pesquisas/specs e `_bench/`. Um escritor, nenhum update pelo Atlas dessa task.

```text
P1a: claim → read → checkpoint → run de ensaio
       → cancelamento assistido antes de editar → nova tentativa retry_of
       → corrigir trecho → checks → commit seletivo local → submit
       → reenviar submit idêntico (mesmo run/resultado)
P1b: claim de task própria → contexto limpo → review do digest
       → registrar findings/verdict + checks do alvo → fechar entrega de review
P1c: humano lê artefato/parecer → accepted/rejected do digest
relatório: reconstruir sem conversa do autor + casos de erro do contrato
```

Cancelamento inicial é ensaio declarado de protocolo, não falha atribuída ao modelo. Nova tentativa começa só depois de o host confirmar encerramento da anterior. O piloto não usa release/reclaim nem exige executor remoto; duas tentativas podem ocorrer serialmente na mesma conversa do autor. Caso o host não possa observar interrupção, omitir ensaio real e registrar lacuna; a entrega E1 ainda precisa dos testes de retry, e P1 fica parcial nesse critério.

Régua P1, versão `codex-hook-documentation-v1`, **seis critérios**:

1. Afirmações sobre origem de uso e dedupe correspondem ao código observado e têm refs.
2. Custo é explicado como estimativa equivalente com cobertura; preço ausente/partial/auto-review não vira total/fatura/zero.
3. F1.5 aparece como concluída com evidência; Mac/Gemini não são declarados verificados por extensão.
4. Instalação, retenção, config e parser permanecem fora do diff autoral; pesquisa/specs preexistentes preservadas.
5. Links/UTF-8/diff e suíte existente passam; logs apontam a revisão submetida, com qualquer skip explicado.
6. Pedro consegue usar o trecho para interpretar o custo de uma sessão e aceita/rejeita a clareza sobre esse digest.

Revisor avalia 1–5, reporta blockers e limitações; critério 6 é humano. Checks verdes não preenchem 6. Dado de uso ainda não coletado aparece unknown. Falha de requisito de contrato gera tarefa de correção; dúvida factual exige verificar a fonte, não simplesmente trocar executor.

Logs/checks produzidos antes do commit documental registram tree/manifest digest dos bytes; após commit, conferir que artefatos correspondem ao mesmo digest e amarrar ao SHA final. Qualquer mudança de bytes exige novo alvo/check/review. Verificações de rejeição de digest antigo ficam em fixtures/rollback, nunca alteram o documento aprovado só para simular falha.

## 9. Critérios de aceite da E1 e verificação

Separar entrega técnica E1 de aceite de P1. Os seis critérios E1 agrupam checks observáveis; não são score de utilidade de documento.

| ID | Critério | Prova necessária |
|---|---|---|
| A1 | Idempotência e retry corretos | Mesmo start/finish/eval/observação retorna IDs existentes; chave com payload diferente rejeitada; duas tentativas ligadas sem duplicar contagens. Unitário + integração com rollback + reenvio MCP real P1. |
| A2 | Resultado/avaliação/aceite exatos | Digest alterado não aceita review antigo; critério mudado recusa seleção/aceite; parecer e aceitação humana distintos; done legado não implica aceite. Fixtures adversariais e resultado P1 reconstruído. |
| A3 | Autorização e isolamento das novas operações | Outra conta, outro actor, outra conversa do mesmo actor e quote sem prova não escrevem run/aceite; reviewer lê alvo e só escreve seu parecer. Testes RLS negativos/rollback e caminho real com gate. |
| A4 | Lifecycle e compatibilidade | Session com checkpoint permanece aberta até close observado; brief continua incluindo intenção; eval suite run_id preservado; dados antigos legíveis, sem aceites inventados. Testes domínio/protocolo/hooks e leitura Atlas legado. |
| A5 | Telemetria honesta | Unknown/partial/modelo sem preço e origem visíveis; replay sem dupla soma; custos de sessão/run não somados duas vezes; falhas/retries preservadas. Testes de projeção + relato P1. |
| A6 | Fluxo assistido útil e recuperável por referências | `read_run` reconstrói task→tentativas→resultado→checks/review→estado de aceite sem abrir transcript; repo e protocolo real passam; limites de exclusão/recuperação relatados. Execução P1, parecer independente e verificação humana de clareza. |

Testes de implementação: `mcp/npm test` (tsc, ESLint, unitários/protocolo/integrados); integração de escrita sempre rollback ou fixtures autorizadas. Depois de migration aprovada e aplicada, conferir catálogo/RLS/constraints e executar um run/eval reais. Testar queda depois do commit antes de resposta: reenvio resolve pelo mesmo ID. Erro de rede fica distinguível de payload inválido; não mudar modelo ou provider.

Casos adicionais obrigatórios nas famílias acima: finish duplo; retry apontando run running/outra task; resultado sem artefato verificável; seleção concorrente com pointer esperado; time invertido; review na mesma conversa/run do autor apresentado como independente; cliente sem hook tentando human_quote; telemetria tardia; raw ausente. Mesmo actor pode revisar em conversa/task separadas com contexto novo; fornecedor diferente não é requisito de independência. Verificação de URL/bytes é do runner; servidor só valida formato/escopo de refs e contratos.

P1 pode estar **entregue/aguardando humano**. Nessa situação publicar resultado, checks e parecer; criar/manter P1c humana, não marcar acceptance_state=accepted. É suficiente para encerrar a task técnica de implementação se A1–A5 e a parte operacional de A6 passaram, com essa limitação explícita; não é suficiente para declarar a direção validada/C1 aceito.

## 10. Rollout, recuperação e limites

Expand: schema aditivo aprovado → domínio/testes → MCP/hook local → smoke legado → P1. Deploy/instalação de novos clientes não integra E1. Campos antigos continuam aceitos nos caminhos antigos, exibindo “evidência estruturada não disponível”. Novos records exigem versão v1 e falham explicitamente para versão desconhecida.

Reversão: parar novos comandos/consumidores e voltar ao caminho legado; preservar run/eval e refs já registrados. Não dropar tabelas/dados para reverter código. Migration de reversão destrutiva exigiria aprovação própria. Evidência em Git permite voltar o trecho de P1 por commit seletivo.

Core offline: não iniciar run/reserva nova; preservar resultado/observação local como cache, com chave persistente para reenvio manual; nenhum aceite é presumido. Não acrescentar spool genérico nesta entrega: reenvio por payload idempotente é suficiente no piloto. Perda total da máquina sem artefato durável é lacuna declarada, não recovery automático prometido.

Ficam para E3/E7: exclusão de todos os escritores de task, release/reclaim de in_progress, epochs/leases/fencing, readiness geral, múltiplos workspaces e testes de integração de patches. Ficam para E9: autorização remota, callback/outbox, efeitos externos, cancelamento real durável e budgets recorrentes.

## Rastreio

Spec entregue pela task de planejamento `8b33a92a-6862-45bd-9344-13f4dd1ff13d`. Rascunhos E1/P1a/P1b/P1c estão no plano; não criados/assumidos como implementação. Aceite da direção e aprovação concreta do delta de schema continuam pendentes. Não renomear `eval_result.run_id`, não atribuir aceite ao status da pesquisa e não mudar a constituição por consequência deste documento.
