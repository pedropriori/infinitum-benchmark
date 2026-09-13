# infinitum-benchmark — o que interessa para a nossa harness (4 eixos)

Data: 2026-09-13. Método: clone shallow real de 18 repos em `infinitum-benchmark/sources/` (gitignored por desenho, 1,2 GB, nada entrou em git) e leitura do mecanismo (código, schema, hooks, prompts) — não de README. `OS-main/_bench/CROSS-BENCH-SYNTHESIS.md` (abril/2026, opinião do autor) foi lido só como dado secundário. Base de comparação nossa: Core/MCP (10 tools), CLAUDE.md v2, D-30 (proposed, corpo lido do banco), migration 006 da CIS (`artifacts` + `scores`), superpowers instalado.

Não clonados de propósito (fora dos 4 eixos ou tamanho sem retorno): claude-code, codex, aider, OpenHands, autogen, openclaw, dify, langfuse, vercel/workflow, gh-aw, mcp-servers, Clawith, agent-governance-toolkit, huashu-design, ai-website-cloner-template.

Legenda de veredito: **CLONAR** = trazer código e rodar; **COPIAR MECANISMO** = importar a estrutura/regra/eval e reescrever no nosso contexto; **REFERÊNCIA** = ler quando chegar a hora, nada agora; **DESCARTAR**.

---

## Eixo 1 — Orquestração de agentes

### O que os projetos fazem de fato [FATO]

- **paperclip** (TS + Postgres, Drizzle): 136 arquivos de schema. O núcleo é `issues` (com `checkoutRunId`/`executionRunId` = claim por run, `statusVersion` monotônico, `monitor_*` para acordar), `heartbeat_runs` (cada "acordar" de agente é uma linha com `invocation_source`, `usage_json`, `exit_code`, `completion_contract_sha256`), `approvals` (payload JSONB + `decided_by_user_id`), `budget_policies` (escopo, métrica `billed_cents`, janela, `warn_percent`) e `cost_events` (tokens in/cached/out, `cost_cents`, modelo). Tem "task watchdog": agente verificador acordado quando uma subárvore de issues **para** (done/blocked/in_review) para checar se a parada é legítima, lendo evidência da thread — verificação, não re-execução (`doc/TASK-WATCHDOG.md`).
- **BMAD-METHOD**: 29 skills markdown (`skills/bmad-*`), config TOML em quatro camadas resolvida por script Python (`resolve_config.py`, `resolve_customization.py`), personas. "Party mode" = orquestrador com 4 modos (`session` inline / `auto` / `subagent` real por persona / `agent-team`) e **memória por party em `.memlog.md` append-only**, lida na entrada por um subagente leitor que devolve um brief de poucas centenas de tokens ("distill, don't dump"). Modo headless/interativo detectado (sem TTY, chamador programático) e erros como JSON `error_code`.
- **get-shit-done (GSD)**: 50+ comandos markdown, estado no filesystem `.planning/` (PROJECT.md, ROADMAP.md, STATE.md, `phases/*-PLAN.md`+`*-SUMMARY.md`), **12 tipos de subagente nomeados** (`gsd-executor`, `gsd-verifier`, `gsd-planner`, …), execução em ondas paralelas com worktrees, e um **SDK Node (`gsd-sdk query …`)** que responde consultas determinísticas em JSON para o LLM não parsear arquivos. `references/context-budget.md` define tiers de degradação de contexto (0-30% PEAK … 70%+ POOR) e a regra "orquestrador roteia, não executa". Regra fail-safe: se o subagente não devolver sinal, verificar por filesystem/git e seguir.
- **gsd-pi**: agente próprio (Pi SDK) com `.gsd/`, SQLite, milestones, worktrees, MCP mode; a parte de memória está no eixo 2.
- **gstack**: 72 diretórios de skills para Claude Code em pipeline de sprint (office-hours → plan reviews → build → review → qa → ship → retro); `/learn` grava learnings em `~/.gstack/projects/<slug>/` via binário `gstack-learnings-log` (JSON com `skill,type,key,insight,confidence,source`). Mecanismo browser próprio (daemon Chromium). Nota interna deles: "43 de 44 learnings vieram de /learn explícito" — extração implícita quase não produz.
- **claude-remote-manager**: launchd + tmux + Claude Code, `fast-checker` que injeta mensagens do Telegram no tmux, hook de permissão vira botão Approve/Deny no Telegram, soft-restart a cada ~71h com `--continue`. Bash, dependente de macOS.
- **crewAI**: framework Python (`Crew(agents, tasks, process=sequential|hierarchical)`, `Flow` com eventos, memória short/long/entity/user). É biblioteca para construir aplicações com API de LLM — não harness de sessão.

### O que já temos de equivalente [FATO]

Core: `task` com `claim_task` atômico (é o `checkoutRunId` do paperclip em versão mínima), `session` com `record_session`, `actor` por máquina, `decision` com trigger "só humano decide" (é a tabela `approvals` deles, mais restrita), `capture`, `event`. MCP fino com 10 tools = o nosso "SDK determinístico" no espírito do `gsd-sdk`. Subagentes nativos do Claude Code + superpowers instalado. O que **não** temos: registro de custo/uso por sessão (tokens, modelo), "acordar" de agente por evento (heartbeat), verificação de parada (watchdog).

### Leitura [INFERÊNCIA]

O paradigma que mais se parece com o nosso é o do paperclip (estado de coordenação em Postgres, agentes como atores com claim e run), não o do GSD/BMAD (estado em markdown no repo, ritual por comandos). A diferença de escala é brutal (136 tabelas vs 8) e é deliberada da nossa parte (Invariante 1, metadata-only). O que falta em nós e eles têm em comum é a **camada de custo** — e isso é exatamente o item 4(c) da D-30 (medir tokens do `get_context`). GSD e BMAD confirmam uma coisa que já decidimos por experiência (D-26, memória "no superpowers planning skills"): cerimônia de comandos é cara; o que vale deles são três regras operacionais, não os 50 comandos.

### Recomendação

- **COPIAR MECANISMO (pequeno, quando a migration seguinte abrir)**: campos de uso em `session` ou uma tabela `usage`/`cost_event` mínima — `model`, `input_tokens`, `cached_input_tokens`, `output_tokens`, `cost_cents` — alimentada pelo `record_session`. É o pré-requisito para a D-30 item 4(c) e para qualquer comparação entre modelos (D-27). Fonte: `paperclip/packages/db/src/schema/cost_events.ts`.
- **COPIAR MECANISMO (texto, em skill)**: as três regras do GSD `context-budget.md` — orquestrador roteia e não executa; nunca inlinar arquivo grande no prompt do subagente, mandar ler do disco; verificar conclusão de subagente por filesystem/git, nunca esperar sinal indefinidamente. Entram numa skill nossa de "trabalho com subagentes" quando ela existir; sem código.
- **REFERÊNCIA**: paperclip `TASK-WATCHDOG.md` para quando existirem tasks em árvore executadas por agentes (hoje não existem). BMAD "distill, don't dump" para a leitura de `core.session` pelo `get_context` se o histórico crescer.
- **DESCARTAR**: clonar paperclip/BMAD/GSD/gstack inteiros; crewAI/autogen como harness (reavaliar só se o Prism precisar de pipeline multi-agente em código Python); claude-remote-manager (macOS-only, e o Echo já cobre o caminho celular → Core; se um dia quisermos agente 24/7, a arquitetura "processo persistente + fila de mensagens + hook de permissão remota" é a referência).

### [ABERTO]

Se `claim_task` precisa de `run_id`/heartbeat (quem está executando agora, em qual máquina) além de `claimed_by` — hoje basta, mas é a primeira coisa que o paperclip resolve e nós não.

---

## Eixo 2 — Memória e conhecimento

### O que os projetos fazem de fato [FATO]

- **gsd-pi** (`memory-extractor.ts`, `memory-store.ts`): após cada unidade de trabalho, extração **em background** com o modelo mais barato disponível (prefere Haiku), a partir do log de atividade redigido de segredos (10 regexes), com prompt que devolve JSON de ações **CREATE / UPDATE / REINFORCE / SUPERSEDE / LINK** (relações `related_to`, `depends_on`, `contradicts`, `elaborates`), categorias `architecture, convention, gotcha, preference, environment, pattern`, `confidence` 0.6–0.95, regra "prefira poucas memórias boas", nunca segredos. Store SQLite com FTS5 + embeddings, ranking `confidence × (1 + hit_count × 0.1) × decay(last_hit_at)`. Mutex, intervalo mínimo 30 s, pula unidades pequenas (<1 KB) e tipos como `triage-captures`. Existe um scanner que prova a migração de `KNOWLEDGE.md`/`decisions` para `memories` antes de apagar tabela (ADR-013).
- **mem0** (`memory/main.py::_add_to_vector_store`): mesmo formato em uma chamada — busca top-10 memórias existentes, mapeia UUIDs para inteiros ("anti-hallucination"), um LLM decide ADD/UPDATE/DELETE/NONE, grava histórico por memória. Vector store + grafo opcional. Ecossistema cloud.
- **mempalace**: política **verbatim** (não resume, não parafraseia), Chroma local, índice por *wings* (pessoas/projetos) e *rooms* (tópicos), grafo temporal de entidades em SQLite, 45 tools MCP. O que interessa está em `hooks/`: um **Stop hook que bloqueia a parada** do Claude Code a cada N mensagens e devolve uma razão mandando salvar (a IA classifica, sem regex), liberando no próximo Stop com `stop_hook_active=true`; e um **PreCompact hook** que minera o transcript sincronamente antes da compactação. Scripts bash de ~100 linhas cada, lendo `session_id` e `transcript_path` do stdin.
- **gbrain**: Postgres/PGLite + pgvector, `pages` com `type`, `frontmatter` JSONB, e dois campos de texto separados — **`compiled_truth` (estado consolidado) e `timeline` (cronologia append)** — mais `links` (com `link_source`, `link_kind`, auto-link por menção), `page_versions`, `open_loops`, `timeline_entries`, `ingest_log`, `last_retrieved_at`. Markdown em git é a fonte; o banco é índice. Tem `evals/longmemeval` e `evals/brainbench` próprios.
- **LifeOS**: 60 hooks TypeScript (`install/hooks/`) e um diretório `USER/` de "arquivos constitucionais" (TELOS, ABOUTME, PROJECTS, OPINIONS, CONTACTS, TECHSTACKPREFERENCES…). `LoadMemory.hook.ts` injeta dois arquivos de memória quente (48 entradas × 256 chars cada) em **todo** prompt; pula em subagentes. `DriftReminder.hook.ts` carrega um dado medido pelo autor: quando a checagem de formato **bloqueava** no Stop, 0% de violação em 168 turnos; quando virou só observação/log, 61–91% de violação por dia em 2.608 turnos — a conclusão dele foi mover a exigência para **antes** da geração (UserPromptSubmit) como contrato por turno.
- **Memori**: infra de memória SQL-backed com quota cloud e SDKs; **hermes-agent**: memória via provedores e um **curador de skills** (`agent/curator.py`) que transiciona skills por uso (stale 14 d → archive 30 d, nunca delete, pinned imune) e um **ledger JSONL de mutação de skill com rollback** (`tools/skill_ledger.py`, blobs content-addressed).

### O que já temos de equivalente [FATO]

`core.session` (resumo + `left_off`) é a nossa memória de trabalho entre sessões e funciona; `capture` + Inbox do Atlas é o canal de entrada sem triagem; vault Obsidian em git é a memória de longo prazo em prosa; D-09/D-23 dizem que conhecimento só entra por proposta e onde cada tipo vive. O que **não** temos: extração automática de conhecimento durável a partir da sessão; garantia mecânica de que `record_session` acontece (hoje é regra em prosa, rule 4); página de entidade com "verdade compilada + cronologia".

### Leitura [INFERÊNCIA]

Três projetos independentes (gsd-pi, mem0, gstack `/learn`) convergiram no mesmo formato de memória — item curto, categoria, confiança, ações de reconciliação — e dois deles (gsd-pi e gstack) admitem que extração implícita rende pouco e que o valor está em (a) rodar barato e em background e (b) reconciliar contra o que já existe em vez de acumular. Isso casa com a D-09 de um jeito conveniente: a extração produz **propostas com confiança < 1**, e a triagem humana na Inbox do Atlas é o "REINFORCE/SUPERSEDE" final. O dado do LifeOS sobre bloquear vs. observar é a evidência mais forte que vi hoje de que a nossa rule 4 ("record_session sem exceção") não vai se sustentar em prosa — precisa de hook com dente. O `compiled_truth + timeline` do gbrain é a forma que o nosso vault já quase tem (nota + histórico) sem ter decidido.

### Recomendação

- **COPIAR MECANISMO — prioridade máxima, custo mínimo**: dois hooks de Claude Code em `infinitum-core/hooks/` (bash ou node, um script, sem `if windows/mac`, D-27): **Stop hook** que lê `transcript_path`, procura `mcp__infinitum-core__record_session` (e `claim_task` sem `update_task` correspondente) e, se a sessão passou de N turnos sem gravar, devolve `decision: block` com a razão "grave record_session antes de encerrar" (libera com `stop_hook_active`); **PreCompact hook** que dispara `create_capture` com o estado atual antes de perder contexto. Fonte: `mempalace/hooks/mempal_save_hook.sh` e `mempal_precompact_hook.sh` (estrutura), `LifeOS/install/hooks/DriftReminder.hook.ts` (justificativa medida). Registrar nos dois escopos de usuário (Windows/Mac) junto do MCP. Esse é o único item que eu recomendo construir **antes** do dia 13.
- **COPIAR MECANISMO — desenhar antes (D-26), construir depois do dia 14**: extrator pós-sessão no formato gsd-pi — roda barato (Haiku) sobre `core.session` novas, redige segredos, devolve ações CREATE/UPDATE/REINFORCE/SUPERSEDE/LINK com `confidence`, e grava como **`capture` do tipo memória** (não como conhecimento) para triagem. Fonte a portar: o prompt `EXTRACTION_SYSTEM` e os regexes de redação de `gsd-pi/src/resources/extensions/gsd/memory-extractor.ts`; o ranking com decay de `memory-store.ts`. Isso é o embrião honesto do "Mind" sem prometer Mind.
- **COPIAR MECANISMO (forma, não código)**: adotar em páginas de entidade do vault (pessoas, projetos, fontes) a divisão gbrain **"Verdade atual" + "Linha do tempo"**, com data e método de verificação ao lado de cada afirmação de estado (é a D-30 item 3 em formato de página).
- **REFERÊNCIA**: `LifeOS/install/USER/` como inventário de perguntas para a estrutura do "corpus pessoal do Pedro" (capture 39b9d4e2), quando ele quiser — sem importar LifeOS. hermes `curator.py` + `skill_ledger.py` para o dia em que as skills da CIS tiverem versão e uso medidos (eixo 4).
- **DESCARTAR**: mem0, Memori, mempalace como store (cloud/quota, ou verbatim de conversa — não é o nosso problema; nosso verbatim vive em git e R2), gbrain como sistema (centenas de módulos; o índice Postgres do vault, se um dia precisar, nasce da nossa migration), LifeOS como sistema.

### [ABERTO]

Onde a memória extraída mora depois de aceita: linha em Core (nova tabela `memory`, metadata-only, com `confidence`/`hit_count`) ou nota no vault (`Behmerli/...`, prosa em git). Pela regra das 5 vias, "afirmação que precisa de fonte" é registro com evidência — aponta para Core com ponteiro para a sessão de origem. Decisão do Pedro.

---

## Eixo 3 — Spec-driven e metodologia

### O que os projetos fazem de fato [FATO]

- **spec-kit**: comandos `specify → clarify → plan → tasks → analyze → implement` (+ `checklist`, `converge`, `constitution`), templates que **restringem** o LLM: separar WHAT/WHY de HOW, marcadores obrigatórios `[NEEDS CLARIFICATION: …]` em vez de adivinhar, checklists como "testes unitários da spec" ("nenhum NEEDS CLARIFICATION restante", "critérios mensuráveis"), *Phase -1 gates* (simplicidade: ≤3 projetos, sem future-proofing; anti-abstração) que exigem justificativa escrita quando falham. `constitution.md` é **não-negociável** dentro do `/analyze`: conflito com ela é CRITICAL e se resolve ajustando spec/plan, nunca diluindo o princípio. `analyze` é estritamente read-only e cruza spec/plan/tasks. Scripts `check-prerequisites` em sh/ps/py.
- **GSD**: spec como ritual de arquivos (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, fases com PLAN/SUMMARY/VERIFICATION/UAT), `must_haves.truths` verificáveis por plano, `extract-learnings` que lê PLAN+SUMMARY+VERIFICATION e produz `LEARNINGS.md` em 4 categorias (decisions, lessons, patterns, surprises) com atribuição de fonte.
- **BMAD `bmad-spec`**: kernel de cinco campos (Why, Capabilities com `CAP-N` estável, Constraints, Non-goals, Success signal) em `SPEC.md`, que é **derivado** de um `.memlog.md` append-only — "bmad-spec é o único escritor; edição manual de SPEC.md é sobrescrita". `memlog.py` (229 linhas): append-only, escrita cega atômica (tmp + fsync + rename), sem status de lifecycle (o "done" é um evento).
- **superpowers** (instalado): TDD, brainstorming, planos, `verification-before-completion`. Pedro já descartou a cerimônia de brainstorming/planning por custo (memória e D-26).

### O que já temos de equivalente [FATO]

CLAUDE.md v2 **é** a constituição (D-28) — mesmo papel do `constitution.md`. `[FATO]/[INFERÊNCIA]/[RECOMENDAÇÃO]/[ABERTO]` (rule 3) cumpre a função do `[NEEDS CLARIFICATION]`. D-26 diz "spec mínima na conversa, sem skill formal". A regra das 5 vias já é "evento → projeção reconstruível" — o memlog do BMAD é o mesmo princípio em arquivo. O que **não** temos: um checklist curto de "spec pronta" e um comando read-only que cruze estado (Core) × documentos × repos — que é precisamente a "checagem de deriva por comando" pendente do dia 12.

### Leitura [INFERÊNCIA]

Os três chegaram a "spec derivada de log, nunca editada na mão" e "verificação cruzada read-only antes de implementar". Nós já decidimos o princípio (5 vias, D-30 item 3), mas o dia 12 rodou na mão e ficou sem comando. O `/analyze` do spec-kit é o desenho mais próximo do que falta: não escreve nada, lista inconsistências por severidade, e trata conflito com a constituição como CRITICAL. Instalar spec-kit ou GSD inteiros seria trocar a D-26 por ritual — não.

### Recomendação

- **COPIAR MECANISMO**: a "checagem de deriva por comando" nasce com a forma do `spec-kit /analyze` — read-only, lista por severidade (CRITICAL = contradiz CLAUDE.md/decisão vigente), cruza `core.project/task/decision/session` × docs canônicos do vault × estado ao vivo (Neon, Supabase, repos), e **abre `capture`/`task` quando falha** (D-30 item 3). Um script (node, no `infinitum-core`), rodável no Windows e no Mac. Fonte de forma: `spec-kit/templates/commands/analyze.md` (seções Goal, Operating Constraints, Constitution Authority).
- **COPIAR MECANISMO (texto)**: checklist de 5 linhas para a "spec mínima na conversa" da D-26 — nenhum `[ABERTO]` que bloqueie implementação; critério de sucesso mensurável; o que **não** é escopo; qual eval verifica (D-30); onde o estado vai morar (roteamento §3). Entra na skill/constituição só se o Pedro quiser formalizar; hoje pode ser hábito.
- **REFERÊNCIA**: GSD `extract-learnings.md` (4 categorias + atribuição de fonte) como formato do extrator do eixo 2 aplicado a fim de milestone; BMAD kernel de 5 campos como esqueleto de `propose_decision` se quisermos padronizar corpo de decisão.
- **DESCARTAR**: instalar spec-kit, GSD, BMAD; `memlog.py` como script (o Core já é o log).

### [ABERTO]

Se a checagem de deriva deve rodar por hook (SessionStart, automática, custo de compute do Neon a cada sessão) ou por comando explícito/cron semanal — recomendo comando + cron, pelo custo (skill `infinitum-core-db`: vigiar compute acordado à toa).

---

## Eixo 4 — Self-improvement / autoresearch

### O que os projetos fazem de fato [FATO]

- **GEPA** (`core/engine.py`, `core/adapter.py`): candidato = `dict[nome_componente → texto]` (prompts, instruções, skills). Contrato do adapter em duas funções: `evaluate(batch, candidate, capture_traces) → EvaluationBatch{outputs, scores[float], trajectories}` e `make_reflective_dataset(...)` que transforma traços e scores em exemplos textuais de falha; um `ProposalFn` (LLM) lê o dataset reflexivo e devolve novos textos para os componentes escolhidos. Aceitação em dois estágios: melhora no minibatch → avaliação completa → **frente de Pareto por exemplo do valset** (não só média), mais um `MergeProposer` que cruza candidatos. Estado por iteração em disco (`iterations/<id>/`, `parent_iteration_id`). `gskill/` aplica isso a **arquivos de skill de coding agent**: tarefas verificáveis (SWE-smith), agente roda com skill vN, pass/fail + traces → reflexão → skill vN+1, saída `best_skills.txt`.
- **gbrain skillopt** (`src/core/skillopt/`, TypeScript, 22 módulos): o mesmo laço para `SKILL.md`, com `Benchmark{tasks, judges: rule|llm|qrels}`, `rollout → score → reflect ×2 → rank_and_clip (orçamento de edição com decaimento cosseno, agressivo cedo) → validation_gate (mediana + ε no held-out) → commit em version-store com receipt` ou `rejected_buffer`; lock, checkpoint, preflight, `bundled-skill-gate`.
- **ADAS** (`_arc/search.py`, ~450 linhas): arquivo JSON de agentes (nome, código `forward()`, pensamento, fitness); meta-agente recebe o arquivo inteiro como prompt, propõe agente novo em código, duas passadas de "reflexion", avalia em held-out, anexa ao arquivo. Loop: arquivo → propor → refletir → avaliar → anexar.
- **AI-Scientist-v2** (`treesearch/`): árvore de `Node{plan, code, exec_result, metric, parent, children}` em um `journal`, estágios com `num_drafts`, seleção do melhor nó por LLM com `reasoning`. Específico de experimentos de ML.
- **hermes curator / skill_ledger**: telemetria de uso por skill → transições automáticas (stale → archive, nunca delete) + ledger de toda mutação com rollback fail-closed.
- **superpowers** e **gstack** (`/retro`, `/learn`): loops humanos, não automáticos.

### O que já temos de equivalente [FATO]

CIS migration 006: `artifacts{kind: fonte|contexto|sintese|lens|eval|frames|raw, producer{skill, version, model}, content_hash}` e `scores{name, value, passed, source: eval|human|usage, detail}`. Isso é exatamente a metade `evaluate` do contrato GEPA: cada artefato tem produtor versionado e scores por critério com evidência, e `source=usage` já prevê o sinal de uso que o hermes coleta. D-30 (proposed) formula o loop em três partes: medir → registrar → alterar; e deixa **[ABERTO]** se agente pode alterar skill a partir de eval sem proposta (D-09 diz não).

### Leitura [INFERÊNCIA]

Nós já construímos, sem nomear, o adapter de avaliação; o que falta para fechar o laço da D-30 são três peças que GEPA e skillopt implementam de forma quase idêntica: (1) **dataset reflexivo** — dos scores que falharam, montar exemplos textuais "fonte × trecho × critério × por que falhou" (as 5 fabricações do benchmark de 13/09 são o primeiro dataset reflexivo, só não estão nesse formato); (2) **proposta** — um passo que lê esse dataset e propõe uma versão nova da skill (`infinitum-watch` v2.1) como **`propose_decision`/task**, não como edição direta — resolve o [ABERTO] da D-30 respeitando D-09; (3) **gate em held-out** — a nova versão roda nos mesmos itens + itens não vistos, compara por critério (Pareto por item, não média), e só o Pedro aceita. `pip install gepa` hoje seria prematuro: nosso "programa" é uma skill markdown executada pelo Claude Code, não uma função Python chamável em batch; o valor está no contrato, não na biblioteca. ADAS e AI-Scientist são autoresearch de outra natureza (buscar arquitetura de agente / experimento de ML) — o conceito de "arquivo de candidatos com fitness" é útil, o código não.

### Recomendação

- **COPIAR MECANISMO (é o desenho da D-30 em código nosso)**: fechar o laço da CIS com o contrato GEPA/skillopt em três adições pequenas ao que a migration 006 já tem — `scores.detail` passa a carregar o exemplo reflexivo padronizado (`{source_span, output_span, criterion, why_failed}`); um comando `cis eval reflect <skill@version>` que agrega falhas e **propõe** uma versão nova (arquivo `SKILL.md` em branch + `propose_decision` ou task com o diff); um comando `cis eval compare <vA> <vB>` que roda ambas no mesmo conjunto + held-out e imprime a frente por item. Fonte a ler ao construir: `gepa/src/gepa/core/adapter.py` (contrato, 100 linhas), `gbrain/src/core/skillopt/orchestrator.ts` (diagrama da máquina de estados e o gate mediana+ε), `gbrain/src/core/skillopt/types.ts` (`Judge = rule|llm|qrels`, `RunReceipt`).
- **COPIAR MECANISMO (para a fundação, não só a CIS)**: `Judge` tipado — `rule` (determinístico: schema válido, contagem, hash bate), `llm` (rubric), `qrels` (humano marcou) — vira o vocabulário do `scores.source` e do futuro eval do `get_context` (tokens ≤ 2.000 é um `rule`).
- **REFERÊNCIA**: hermes `curator.py` para lifecycle de skills por uso quando houver mais de uma versão viva; ADAS para o formato "arquivo de candidatos" se um dia otimizarmos lentes/prompts em lote.
- **DESCARTAR**: AI-Scientist-v2 inteiro; instalar `gepa`/`gskill` agora (revisitar quando a CIS tiver ≥ 20 itens avaliados e um conjunto held-out estável — aí `optimize_anything` pode rodar de fato sobre a skill como texto).

### [ABERTO]

(1) Quem executa a "rollout" da skill vB no `compare` — Claude Code interativo (caro, manual) ou `claude -p` headless em worktree (gstack `/spec --execute` e GSD já fazem isso) — precisa de decisão porque define custo por eval. (2) Formato canônico do resultado de eval no Core (D-30 já abre): `event` com ponteiro para `scores` da casa, ou nada no Core e só na casa.

---

## Síntese

| Projeto | Veredito | O quê, concretamente |
|---|---|---|
| mempalace (só `hooks/`) + evidência LifeOS `DriftReminder` | **COPIAR MECANISMO — agora** | Stop hook que bloqueia parada sem `record_session`; PreCompact hook → `create_capture` |
| spec-kit `/analyze` | **COPIAR MECANISMO — dia 12 pendente** | Checagem de deriva por comando, read-only, severidade, abre capture/task |
| GEPA adapter + gbrain skillopt | **COPIAR MECANISMO — D-30 v0 na CIS** | dataset reflexivo → proposta de versão → compare em held-out → Pedro aceita |
| gsd-pi memory-extractor/store | **COPIAR MECANISMO — desenhar antes, pós-dia 14** | Extrator pós-sessão barato → captures de memória com confiança para triagem |
| paperclip `cost_events` | **COPIAR MECANISMO — próxima migration** | Uso/custo por sessão (tokens, modelo, cents) |
| GSD `context-budget.md` | **COPIAR (texto)** | 3 regras para skills que usam subagentes |
| gbrain `compiled_truth + timeline` | **COPIAR (forma)** | Páginas de entidade do vault: verdade atual + linha do tempo com data/método |
| BMAD memlog/kernel, GSD extract-learnings, paperclip watchdog, hermes curator/ledger, LifeOS `USER/`, ADAS | **REFERÊNCIA** | Ler quando o problema correspondente chegar |
| crewAI, autogen, BMAD/GSD/gstack inteiros, claude-remote-manager, mem0, Memori, gbrain/LifeOS/mempalace como sistemas, AI-Scientist-v2, `pip install gepa` hoje | **DESCARTAR / NÃO CLONAR PARA DENTRO** | Ficam em `sources/` (gitignored) como catálogo; nada entra nos nossos repos |

Nada foi copiado para dentro de repo nosso nesta sessão — só clones descartáveis em `infinitum-benchmark/sources/`, que é o desenho do próprio benchmark.

### O laço que os quatro eixos desenham, no nosso vocabulário

```
              ┌──────────────── sessão Claude Code / Codex / Gemini ────────────────┐
              │  whoami → get_context → [claim_task] → trabalho → update_task       │
              │                                                                     │
              │  PreCompact hook ──► create_capture(estado)      (eixo 2, mempalace) │
              │  Stop hook ──► bloqueia até record_session       (eixo 2, LifeOS)    │
              └───────────────────────────────┬─────────────────────────────────────┘
                                              ▼
                                    core.session (+ uso/custo, eixo 1 paperclip)
                                              │
                        ┌─────────────────────┼──────────────────────┐
                        ▼                     ▼                      ▼
              extrator pós-sessão     checagem de deriva      eval da casa (CIS)
              (eixo 2, gsd-pi)        por comando             artifacts + scores
              CREATE/UPDATE/          (eixo 3, spec-kit       (eixo 4, GEPA/skillopt)
              REINFORCE/SUPERSEDE      /analyze read-only)      │
                        │                     │                  ▼
                        ▼                     ▼           dataset reflexivo
              capture(memória,        capture/task         → proposta vN+1
              confidence)             quando falha         → compare held-out
                        │                     │                  │
                        └──────────┬──────────┴──────────────────┘
                                   ▼
                     Inbox do Atlas / propose_decision  ──►  só o Pedro decide (D-09)
                                   │
                                   ▼
                  conhecimento (vault: verdade atual + linha do tempo, eixo 2 gbrain)
                  regra / skill versionada  ──► próxima sessão lê via get_context
```

### Ordem sugerida (para o Pedro decidir)

1. Hooks Stop/PreCompact no `infinitum-core` (meio dia; antes do dia 13, porque o teste do §14 depende de sessões gravadas).
2. Checagem de deriva por comando com forma do `/analyze` (fecha o dia 12).
3. D-30 decidida → `cis eval reflect` / `compare` sobre a migration 006 (v0 do laço).
4. Migration com uso/custo por sessão.
5. Spec mínima do extrator de memória (pós-dia 14), e a decisão do [ABERTO] "Core ou vault".


---

Referência interna adicional: `archive/ALBEDO-2026-09-03.md` §4 (guarda-chuva `infinitum`) — leitura mecanismo-por-mecanismo do closed learning loop do Hermes feita em set/2026, complementar ao eixo 4 deste benchmark.
