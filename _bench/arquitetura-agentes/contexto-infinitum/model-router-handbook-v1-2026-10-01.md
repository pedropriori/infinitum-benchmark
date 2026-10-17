# Model Router Handbook

> **Status (2026-10-03): proposta; execução adiada.** Ver [fluxo-de-trabalho-2026-10-03](../../../../infinitum-core/docs/fluxo-de-trabalho-2026-10-03.md) §3 — as specs ficam como referência técnica, não como fila.

## Como escolher, combinar e operar modelos de IA em workflows profissionais

**Versão:** 1.0  
**Atualizado em:** 1 de outubro de 2026  
**Escopo principal:** OpenAI GPT-6.x + Anthropic Claude 5.x  
**Objetivo:** transformar seleção de modelo em um sistema operacional, e não em preferência pessoal.

---

# 1. Princípio central

A pergunta errada é:

> “Qual é o melhor modelo?”

A pergunta útil é:

> “Qual é o modelo mais barato, rápido e previsível que consegue concluir esta etapa com o nível de qualidade exigido?”

A unidade de decisão real não é apenas o modelo.

```text
MODELO
+
EFFORT / THINKING
+
HARNESS
+
CONTEXTO
+
FERRAMENTAS
+
PAPEL NO WORKFLOW
+
CRITÉRIO DE ACEITAÇÃO
```

Um GPT-6.1 Sol `medium` em Codex, com ferramentas e contexto corretos, pode ser mais produtivo do que Astra `max` recebendo um prompt gigante e mal estruturado.

Da mesma forma, um Claude Sonnet 5.5 em uma tarefa bem especificada pode superar um modelo mais caro simplesmente porque termina em menos tempo e sem retrabalho.

---

# 2. Regra-mãe do router

Use a menor quantidade de inteligência necessária.

```text
tarefa simples e verificável
        ↓
modelo econômico
        ↓
falhou?
        ↓
aumentar effort
        ↓
falhou novamente?
        ↓
subir de modelo
        ↓
decisão crítica?
        ↓
revisar em contexto independente
        ↓
risco alto?
        ↓
segunda família / frontier model
```

Não comece em `max`.

Não use frontier model como “seguro psicológico”.

Escalone baseado em sinais objetivos:

- teste falhou;
- agente não conseguiu localizar causa;
- arquitetura continua ambígua;
- reviewer encontrou problema crítico;
- confiança baixa;
- tarefa excedeu número máximo de tentativas;
- custo do erro é alto.

---

# 3. Roster atual — outubro de 2026

## OpenAI

```text
GPT-6 Astra
GPT-6.1 Sol
GPT-6 Sol
GPT-6 Luna

GPT-5.6 Sol
GPT-5.6 Terra
GPT-5.6 Luna
```

Para projetos novos, GPT-6 Sol já deve ser tratado principalmente como modelo anterior do tier Sol.

A documentação atual da OpenAI recomenda:

```text
Astra       → trabalho mais exigente
GPT-6.1 Sol → equilíbrio inteligência / custo
Luna        → workloads focados e de alto volume
```

## Anthropic

```text
Claude Fable 5.1
Claude Opus 5.5
Claude Sonnet 5.5
Claude Sonnet 5
Claude Haiku 4.5
```

Além de Mythos 5.1 para workloads restritos especializados.

Sonnet 5.5 passa a ser o Sonnet atual.

A Anthropic anunciou que Haiku 5.5 virá posteriormente; portanto, ele não deve entrar no router de produção antes de estar efetivamente disponível e avaliado.

---

# 4. Snapshot econômico

Preços padrão de API por 1 milhão de tokens, contexto curto.

| Modelo | Input | Cached input | Output |
|---|---:|---:|---:|
| GPT-6 Astra | $10 | $1 | $50 |
| Claude Fable 5.1 | $10 | — | $50 |
| Claude Opus 5.5 | $4 | ~$0.40 | $20 |
| GPT-5.6 Sol* | $4 | $0.40 | $20 |
| GPT-6.1 Sol | $2 | $0.10 | $10 |
| GPT-6 Sol | $2 | $0.20 | $10 |
| Claude Sonnet 5.5 | $2 | $0.20 | $10 |
| Claude Sonnet 5 | $2 | $0.20 | $10 |
| Claude Haiku 4.5 | $1 | — | $5 |
| GPT-6 Luna | $0.10 | $0.01 | $0.50 |

\* A OpenAI mantém observações sobre pricing promocional do GPT-5.6 Sol em 2026. Para billing exato, verificar o modo de processamento utilizado.

## Insight

Preço por token não é custo por tarefa.

O custo real é mais próximo de:

```text
custo real =
tokens de entrada
+ tokens de reasoning
+ tokens de saída
+ tool calls
+ repetições
+ retrabalho do orchestrator
+ revisão humana
```

Um modelo 2× mais caro por token pode ser mais barato se completar a tarefa em metade dos turnos.

Isso já aparece em relatos reais de usuários de Claude Code: em um teste com subagentes, Opus 5.5 custava mais por token que Sonnet 5, mas terminou as execuções em menos tool calls e menor custo final.

---

# 5. GPT-6.1 Sol — onde entra

## Resposta curta

GPT-6.1 Sol deve substituir GPT-6 Sol como:

```text
DEFAULT OPENAI PARA TRABALHO PROFISSIONAL
```

Ele também reduz a quantidade de situações em que Astra é necessário.

## Preço

GPT-6.1 Sol:

```text
input:        $2 / MTok
cached input: $0.10 / MTok
output:       $10 / MTok
```

GPT-6 Sol:

```text
input:        $2 / MTok
cached input: $0.20 / MTok
output:       $10 / MTok
```

Portanto:

### 6.1 vs 6 Sol

Preço nominal normal:

```text
igual
```

Cache:

```text
6.1 é 50% mais barato
```

Na prática, benchmarks independentes também indicam menor custo por tarefa em vários níveis de esforço.

### 6.1 vs 5.6 Sol

Preço padrão publicado:

```text
GPT-5.6 Sol
$4 / $20

GPT-6.1 Sol
$2 / $10
```

Logo, 6.1 Sol custa aproximadamente metade por token no preço padrão.

Além disso, oferece capacidade substancialmente maior.

## Benchmark independente

Artificial Analysis:

```text
GPT-6.1 Sol max: 52
GPT-6 Sol max:   48
```

Mais interessante:

```text
GPT-6.1 Sol medium: 48
GPT-6 Sol max:      48
```

Isso significa que, no índice agregado utilizado, o 6.1 conseguiu atingir em `medium` o resultado que o 6 precisou de `max` para atingir.

No mesmo nível:

```text
GPT-6.1 Sol high: 50
GPT-6 Sol high:   43
```

Isso é extremamente relevante para custo operacional.

## Effort disponível

```text
low
medium [default]
high
xhigh
max
```

Diferentemente de GPT-6 Sol:

```text
GPT-6.1 Sol NÃO suporta none.
```

Portanto, para tarefas extremamente simples e sensíveis à latência:

```text
Luna
```

continua sendo mais adequado.

## Papel no Router

```text
GPT-6.1 Sol
=
Lead Engineer / General Professional Agent
```

Use para:

- features;
- debugging;
- backend;
- refactors;
- análise;
- pesquisas;
- tool use;
- computer use;
- agentes;
- integração;
- code review;
- planejamento técnico normal;
- automações complexas.

## Default recomendado

```text
medium
```

para trabalho bem especificado.

```text
high
```

para features, debugging e análise que exigem mais julgamento.

```text
xhigh
```

somente quando high demonstra insuficiência.

---

# 6. GPT-6 Astra — papel revisado

Astra não deixa de ser importante.

Mas GPT-6.1 Sol reduz seu território.

OpenAI descreve 6.1 Sol como desempenho próximo de Astra por um quinto do preço padrão de tokens.

Portanto Astra passa a ocupar principalmente:

```text
ESCALATION LAYER
```

Use quando:

- Sol high/xhigh não conseguiu resolver;
- arquitetura é realmente nova;
- investigação exige conexões não óbvias;
- problema é científico/matemático difícil;
- revisão crítica de alto risco;
- decisões têm grande custo de erro;
- é necessário explorar alternativas profundamente;
- computer use complexo exige máximo julgamento.

## Não use Astra automaticamente para

- CRUD;
- endpoints normais;
- testes;
- refactors delimitados;
- tickets bem especificados;
- classificação;
- transformação;
- pequenas features.

---

# 7. GPT-6 Luna — worker

Luna continua sendo uma das peças mais importantes do sistema.

Preço:

```text
$0.10 input
$0.50 output
```

## Papel

```text
WORKER
```

Use para:

- implementação delimitada;
- transformação;
- classificação;
- extração;
- testes simples;
- documentação;
- mudanças mecânicas;
- tarefas paralelas;
- processamento massivo;
- subtarefas delegadas.

Quanto menos Luna precisar descobrir “o que deveríamos fazer”, melhor.

---

# 8. Claude Sonnet 5.5 — onde entra

Sonnet 5.5 mudou bastante o mapa Claude.

## Preço

```text
$2 input
$10 output
$0.20 cache read
```

Mesmo preço nominal de Sonnet 5.

A Anthropic afirma:

- mais de 30% mais rápido;
- até 30% mais barato na maioria dos workloads;
- menos tokens necessários para o mesmo trabalho.

## Benchmark independente

Artificial Analysis:

```text
Sonnet 5.5 max: 56
Opus 5.5 max:   58
```

Esse resultado não deve ser interpretado como Sonnet igual a Opus em qualquer tarefa.

Sonnet 5.5 em `max` usa muitos tokens.

O ponto operacional mais interessante é:

```text
medium / high
```

## Guidance oficial

Para coding agentic e tool use:

```text
tarefa bem especificada → medium
tarefa difícil/longo prazo → high
```

Use `xhigh` e `max` somente quando seus próprios evals demonstrarem ganho.

## Papel no Router

```text
Claude Sonnet 5.5
=
Fast Professional Executor
```

Muito bom para:

- implementação;
- bugs;
- frontend;
- design/UI;
- documentos;
- apresentações;
- planilhas;
- subtarefas;
- agentes;
- coding bem especificado.

---

# 9. Claude Opus 5.5 — orchestrator / judgment

Opus continua muito importante mesmo com Sonnet 5.5.

Papel:

```text
ORCHESTRATOR
ARCHITECT
REVIEWER
```

Especialmente quando precisamos de:

- julgamento;
- decomposição;
- planejamento;
- arquitetura;
- revisão;
- interpretação ambígua;
- coordenação de agentes;
- knowledge work complexo.

## Default prático

```text
medium
```

Subir para:

```text
high
```

quando a tarefa demanda.

Não assuma que Sonnet sempre sai mais barato. Se Sonnet precisar de muito mais turnos, Opus pode terminar com custo final menor.

---

# 10. Fable 5.1 — long-horizon specialist

Fable deve permanecer reservado para:

- codebase enorme;
- pesquisa extensa;
- root-cause analysis;
- tarefas de várias horas;
- dependências complexas;
- contexto grande e bagunçado;
- planejamento de sistemas extensos.

Seu papel:

```text
DEEP INVESTIGATOR / LONG-HORIZON ARCHITECT
```

Não é o default.

---

# 11. Router atualizado

| Tipo de tarefa | Primeira escolha | Escalonamento |
|---|---|---|
| Mecânica/repetitiva | GPT-6 Luna | 6.1 Sol |
| Implementação delimitada | Luna high / Sonnet 5.5 medium | 6.1 Sol |
| Feature normal | 6.1 Sol medium / Sonnet 5.5 medium | high |
| Daily driver profissional | GPT-6.1 Sol medium/high | Opus |
| Arquitetura | Opus 5.5 high / 6.1 Sol high | Astra/Fable |
| Debug difícil | 6.1 Sol high | Opus → Astra/Fable |
| Pesquisa normal | 6.1 Sol high / Opus high | Astra/Fable |
| Pesquisa long-horizon | Fable high | Astra/Fable xhigh |
| Review crítico | outra família | Astra/Opus |
| Alto volume | Luna | route exceptions upward |

---

# 12. O workflow avançado REAL

A ideia:

```text
modelo forte planeja
modelo barato executa
```

é correta, mas incompleta.

Os usuários avançados não ficam copiando prompt manualmente entre janelas.

O workflow maduro possui uma camada de **estado externo ao modelo**.

```text
                  HUMAN
                    │
                    ▼
           ISSUE / OBJECTIVE
         Linear / GitHub / Jira
                    │
                    ▼
              ORCHESTRATOR
            Opus / 6.1 Sol
                    │
          ┌─────────┴─────────┐
          ▼                   ▼
       Worker A            Worker B
     Luna/Sonnet          Luna/Sonnet
      worktree A           worktree B
          │                   │
          └─────────┬─────────┘
                    ▼
               CI / TEST GATE
                    │
                    ▼
             REVIEWER FRESH
          Opus / Sol / Astra
                    │
                    ▼
            INTEGRATOR / MERGE
                    │
                    ▼
          docs + task + telemetry
```

---

# 13. Etapa 1 — Intake

Tudo começa com uma unidade de trabalho:

```text
GitHub Issue
Linear issue
Jira ticket
PRD
task record no banco
```

O ticket deveria conter no mínimo:

```text
objective
why
scope
out of scope
acceptance criteria
constraints
links
owner
dependencies
```

Evite:

```text
“melhore o dashboard”
```

Prefira:

```text
Goal:
Reduce dashboard first-load latency.

Acceptance:
P95 < 1.2s.

Constraints:
No API breaking change.
No new database.
```

---

# 14. Etapa 2 — Recon

Antes de planejar:

```text
ler código
ler arquitetura
identificar dependências
identificar riscos
```

Isso pode ser delegado para agentes de exploração:

```text
Agent A → auth architecture
Agent B → database impact
Agent C → frontend dependencies
```

Cada agente retorna um relatório curto.

---

# 15. Etapa 3 — Planning

Um modelo forte transforma:

```text
objective
+
recon
+
constraints
```

em plano executável.

O plano deve conter:

```text
tasks
dependencies
files / subsystems
invariants
acceptance checks
rollback strategy
risk
```

O formato pode estar em `.md`, GitHub Issues, Linear ou banco.

O princípio é:

```text
estado precisa existir FORA da conversa.
```

---

# 16. Etapa 4 — Task DAG

Projetos avançados usam implicitamente ou explicitamente um DAG:

```text
A ──► C ──► E
│
└──► D

B ──► D
```

Assim o orchestrator sabe:

- o que pode rodar em paralelo;
- o que precisa esperar;
- quais tarefas alteram os mesmos arquivos;
- onde existe risco de conflito.

Checklist basta para projeto pequeno.

Task tracker ou banco começa a valer a pena quando existem dependências, múltiplos agentes ou execução recorrente.

---

# 17. Etapa 5 — Routing

Exemplo conceitual:

```python
if task.type == "mechanical":
    model = "gpt-6-luna"
    effort = "medium"

elif task.type == "implementation" and task.spec_quality == "high":
    model = "claude-sonnet-5-5"
    effort = "medium"

elif task.type in ["integration", "debug"]:
    model = "gpt-6.1-sol"
    effort = "high"

elif task.type in ["architecture", "review"]:
    model = "claude-opus-5-5"
    effort = "high"

elif task.risk == "critical":
    reviewer = "gpt-6-astra"
```

---

# 18. Etapa 6 — Isolamento

Uma prática importante dos workflows multi-agent:

```text
1 writer agent
=
1 branch
=
1 worktree
```

Não coloque vários agentes escritores editando o mesmo checkout.

Use `git worktree` ou sandbox separado.

```text
.worktrees/
  task-auth/
  task-billing/
  task-ui/
```

Cada worker ganha:

```text
task
contexto mínimo
branch
worktree
tools
modelo
acceptance tests
```

---

# 19. Etapa 7 — Worker execution loop

Worker recebe algo como:

```text
Task AUTH-17

Read:
- AGENTS.md
- architecture/auth.md
- ADR-014

Allowed scope:
- token.ts
- token.test.ts

Do:
- implement rotation logic

Do not:
- modify public API
- modify DB schema

Verify:
npm test -- token

Return:
- summary
- files changed
- tests run
- open risks
```

Loop:

```text
read
→ edit
→ test
→ inspect failure
→ fix
→ test
→ commit
```

---

# 20. Etapa 8 — Close-out report

Cada worker devolve um artefato compacto:

```yaml
task: AUTH-17
status: completed
commit: abc123
files_changed:
  - src/auth/token.ts
  - tests/auth/token.test.ts
tests:
  - npm test -- token: pass
decisions:
  - retained old public interface
risks:
  - no load test executed
```

O orchestrator não precisa ingerir a conversa inteira do worker.

---

# 21. Etapa 9 — Reviewer independente

Evite:

```text
mesmo contexto
mesmo modelo
mesma conversa
“revise seu próprio trabalho”
```

Melhor:

```text
fresh context
+
diff
+
requirements
+
tests
```

Exemplos:

```text
Worker: Sonnet 5.5
Reviewer: GPT-6.1 Sol
```

ou:

```text
Worker: GPT-6.1 Sol
Reviewer: Opus 5.5
```

---

# 22. Etapa 10 — CI é juiz

O modelo não deveria ser a única entidade que decide que terminou.

Definition of Done programática:

```text
unit tests
integration tests
typecheck
lint
security checks
benchmark
snapshot
visual diff
contract tests
```

Regra:

```text
LLM proposes
tests decide
```

Isso permite usar modelos menores com muito mais segurança.

---

# 23. Etapa 11 — Integration

Quando vários workers terminam, um integrator faz:

- escolher ordem de merge;
- rebase;
- resolver conflito;
- rodar suíte combinada;
- verificar regressões;
- atualizar documentação;
- criar PR final.

Muitos workflows multi-agent falham não na geração, mas no merge.

---

# 24. Então são apenas arquivos .md?

Não.

Markdown é uma camada.

Um workflow avançado tem quatro tipos de estado.

## Knowledge state

Conhecimento durável:

```text
architecture
ADRs
coding rules
domain rules
runbooks
```

Melhor lugar:

```text
Git + Markdown/code/schema
```

## Work state

Estado operacional:

```text
todo
in-progress
blocked
dependencies
owner
priority
```

Melhor lugar:

```text
Linear
GitHub Issues
Jira
task database
```

## Runtime state

Telemetria da execução:

```text
agent run
model
effort
tokens
cost
duration
tool calls
result
```

Melhor lugar:

```text
Postgres
observability / tracing
```

## Retrieval state

Grandes volumes de informação:

```text
milhares de documentos
tickets históricos
support logs
research corpus
```

Melhor lugar:

```text
search index
vector store
database
object storage
```

---

# 25. Banco de dados + MCP é melhor?

## Resposta curta

Para projeto pequeno:

```text
não necessariamente.
```

Para sistema multi-agent recorrente:

```text
sim, parcialmente.
```

Mas o banco NÃO deveria substituir arquivos versionados.

A arquitetura que eu adotaria:

```text
Git
=
fonte de verdade técnica

Task system / DB
=
fonte de verdade operacional

MCP
=
interface de acesso dos agentes

Vector/search
=
recuperação de conhecimento volumoso
```

---

# 26. O papel do MCP

MCP não é banco.

MCP é uma camada de ferramentas.

Ele permite que o agente faça:

```text
linear.get_task()
linear.update_task()

github.get_pr()
github.create_issue()

db.query()

docs.search()

sentry.get_trace()
```

A implementação interna fica escondida do agente.

---

# 27. Skills vs MCP

Distinção crítica:

```text
MCP
=
O QUE o agente pode acessar/fazer

SKILL
=
COMO o agente deve executar um workflow
```

Exemplo:

MCP fornece:

```text
get_task
create_pr
query_db
run_test
```

Skill define:

```text
1. leia o ticket
2. leia architecture.md
3. crie worktree
4. implemente
5. rode testes
6. abra PR
7. atualize ticket
```

---

# 28. Arquitetura recomendada

```text
repo/
│
├── AGENTS.md
├── CLAUDE.md
│
├── docs/
│   ├── architecture.md
│   ├── domain.md
│   ├── runbooks/
│   └── adr/
│
├── plans/
│   └── active/
│
├── skills/
│   ├── implement-feature/
│   │   └── SKILL.md
│   ├── review-pr/
│   │   └── SKILL.md
│   └── debug/
│       └── SKILL.md
│
├── src/
├── tests/
└── .agent/
    └── routing.yaml
```

Externamente:

```text
Linear / GitHub
=
tasks

Postgres
=
runs / evals / cost / routing telemetry

MCP
=
access to Linear/GitHub/Postgres/Sentry/etc.
```

---

# 29. Exemplo routing.yaml

```yaml
routes:

  mechanical:
    model: gpt-6-luna
    effort: medium
    max_attempts: 2

  implementation:
    primary:
      model: claude-sonnet-5-5
      effort: medium
    fallback:
      model: gpt-6.1-sol
      effort: high

  integration:
    model: gpt-6.1-sol
    effort: high

  architecture:
    primary:
      model: claude-opus-5-5
      effort: high
    fallback:
      model: gpt-6-astra
      effort: xhigh

  deep_investigation:
    model: claude-fable-5-1
    effort: high

review:
  cross_vendor: true
```

---

# 30. Banco recomendado

Se for construir o router:

```text
Postgres
```

é suficiente para começar.

Tabelas possíveis:

```text
projects
tasks
task_dependencies
agent_runs
tool_calls
model_usage
evaluations
routing_decisions
artifacts
lessons
```

Exemplo `agent_runs`:

```text
id
task_id
model
effort
provider
started_at
finished_at
input_tokens
output_tokens
reasoning_tokens
cached_tokens
tool_calls
cost
status
retry_count
```

Exemplo `evaluations`:

```text
run_id
test_pass_rate
review_score
human_corrections
bugs_introduced
latency
accepted
```

---

# 31. Preciso de vector database?

Provavelmente não no começo.

Erro comum:

```text
“temos IA → precisamos de embeddings”
```

Use vector/search quando houver:

- milhares de documentos;
- recuperação semântica;
- conhecimento espalhado;
- corpus grande;
- busca textual insuficiente.

Para um repositório:

```text
grep
file search
code search
Git
```

frequentemente são melhores e mais atuais.

A Anthropic descreve Claude Code como híbrido:

```text
CLAUDE.md upfront
+
grep/glob/files just-in-time
```

---

# 32. Quando DB vira necessário

Use DB quando você precisa responder:

```text
Quais tarefas estão bloqueadas?
Qual agent está trabalhando nelas?
Quanto gastamos?
Qual modelo falha mais?
Qual modelo é mais barato por tarefa aprovada?
Quais runs precisam de review?
Quem depende de quem?
```

Isso é estado operacional.

Markdown começa a ficar ruim aqui.

---

# 33. Maturidade

## Nível 0 — chat

```text
prompt → model → resposta
```

## Nível 1 — repo agent

```text
AGENTS.md
docs
tests
git
```

## Nível 2 — structured workflow

```text
spec
plan
task
worker
review
CI
```

## Nível 3 — multi-agent

```text
orchestrator
workers
worktrees
reviewer
integrator
```

## Nível 4 — agent platform

```text
router
task DB
MCP
skills
observability
evals
cost telemetry
automatic escalation
```

---

# 34. Como usuários avançados operam

Padrões encontrados repetidamente:

1. **Plan mode primeiro.** Explorar antes de editar.
2. **Especificações pequenas.** Grandes projetos são quebrados em unidades verificáveis.
3. **External state.** Planos, tickets e decisões vivem fora da conversa.
4. **Context reset.** Novo agente recebe estado útil, não 300 mensagens.
5. **Independent review.** Reviewer entra com contexto limpo.
6. **Worktrees.** Writers paralelos trabalham isolados.
7. **Tests como contrato.**
8. **Orchestrator não faz tudo.**
9. **Models são roles:** architect, worker, reviewer, investigator, integrator.
10. **Evals:** equipes maduras medem resultado em vez de confiar em sensação.

---

# 35. Workflow multi-model recomendado hoje

## Planejamento

```text
Claude Opus 5.5 high
```

ou:

```text
GPT-6.1 Sol high
```

## Investigação paralela

```text
GPT-6.1 Sol medium
Sonnet 5.5 medium
```

## Implementação simples

```text
GPT-6 Luna
```

## Implementação normal

```text
Sonnet 5.5 medium
ou
GPT-6.1 Sol medium
```

## Integração

```text
GPT-6.1 Sol high
```

## Review

Se worker foi Claude:

```text
GPT-6.1 Sol
```

Se worker foi GPT:

```text
Opus 5.5
```

## Escalation

```text
Astra
Fable
```

---

# 36. Novo fluxo Claude

```text
Opus 5.5
orchestrator / architect

      ↓

Sonnet 5.5 medium
worker agents

      ↓

Opus 5.5
review / integration
```

Esse padrão ganhou força imediatamente após o lançamento.

Mas deve ser medido: quando Sonnet exige muito mais turnos, Opus pode acabar mais barato por tarefa.

---

# 37. Novo fluxo OpenAI

GPT-6.1 Sol suporta multi-agent em beta.

Arquitetura possível:

```text
GPT-6.1 Sol high
root agent

├── Luna worker
├── Luna worker
├── Sol medium investigator
└── Sol medium test agent
```

Depois:

```text
Sol high integration
Astra only on escalation
```

Relatos recentes da comunidade já mostram setups parecidos:

```text
Astra manager
→ 6.1 Sol lead
→ Luna workers
```

ou:

```text
6.1 Sol orchestration/review
→ Luna implementation
→ Astra escalation
```

---

# 38. Não paralelize tudo

Subagents têm custo.

Paralelização é boa quando tarefas são:

```text
independentes
```

Ruim quando:

```text
todas dependem do mesmo estado
todas editam o mesmo arquivo
resultado de B depende de A
```

Nesses casos, sequencial é melhor.

---

# 39. Context budget

Contexto deve ser tratado como RAM.

## Upfront

Somente:

```text
rules
task
important constraints
index / pointers
```

## Just-in-time

Agente busca:

```text
file
ADR
schema
ticket
log
```

quando precisar.

---

# 40. AGENTS.md / CLAUDE.md

Esses arquivos devem conter regras estáveis:

```text
test commands
architecture boundaries
coding conventions
forbidden patterns
definition of done
tool usage rules
```

Não coloque:

```text
status diário
todo atual
transcript
história extensa
```

OpenAI e Anthropic alertam contra instruction bloat.

---

# 41. ADRs

Arquitetura não deve existir apenas no prompt.

Use:

```text
docs/adr/001-auth-token.md
docs/adr/002-event-bus.md
```

Formato:

```text
Context
Decision
Alternatives
Consequences
Status
```

---

# 42. Fonte de verdade

| Informação | Fonte de verdade |
|---|---|
| Código | Git |
| Arquitetura | Git / ADR |
| Regras | AGENTS.md |
| Workflow | Skills |
| Tasks | Linear/GitHub/Jira |
| Agent runtime | DB |
| Custos | DB |
| Evals | DB |
| Artefatos | object storage/Git |
| Logs | observability |
| Large knowledge | search/vector |
| Tool access | MCP |

---

# 43. Model Router como serviço

No futuro:

```text
POST /route
```

Entrada:

```json
{
  "task_type": "implementation",
  "complexity": 0.62,
  "risk": "medium",
  "spec_quality": 0.91,
  "latency_priority": 0.3,
  "cost_priority": 0.8
}
```

Saída:

```json
{
  "model": "claude-sonnet-5-5",
  "effort": "medium",
  "review_model": "gpt-6.1-sol",
  "max_attempts": 2
}
```

Depois seus evals atualizam o router.

---

# 44. Two-strike escalation

Regra prática:

```text
tentativa 1
modelo econômico

falhou

tentativa 2
mesmo modelo com feedback

falhou novamente

ESCALATE
```

Não faça dez retries baratos.

---

# 45. Critério de escalonamento

```python
if tests_fail_twice:
    escalate()

if reviewer_blocker:
    escalate()

if architecture_unknown:
    escalate_to_architect()

if task_risk == "critical":
    require_cross_model_review()

if worker_context > threshold:
    summarize_and_restart()

if overlapping_write_paths:
    serialize()
```

---

# 46. Benchmark interno

Crie uma bateria:

```text
evals/
├── backend/
├── frontend/
├── debugging/
├── refactor/
├── research/
├── docs/
└── data/
```

Para cada execução:

```text
model
effort
harness
time
tokens
cost
tool calls
tests
human corrections
review blockers
accepted/rejected
```

---

# 47. Métrica principal

Não use apenas benchmark público.

Use:

```text
COST PER ACCEPTED TASK
```

Uma aproximação:

```text
CPA =
model cost
+
retry cost
+
review cost
+
human correction cost
/
accepted tasks
```

---

# 48. Arquitetura inicial recomendada

Não construa a plataforma inteira no primeiro dia.

Comece:

```text
1. Git repo
2. AGENTS.md
3. docs/architecture
4. docs/adr
5. GitHub Issues ou Linear
6. workflow skills
7. workers em worktrees
8. review independente
9. CI
```

Depois:

```text
10. Postgres para telemetry
11. model router
12. MCP para task system
13. MCP para observability
14. eval dashboard
```

Vector DB:

```text
somente quando necessário.
```

---

# 49. Stack conceitual

```text
                HUMAN
                  │
                  ▼
          Linear / GitHub
                  │
                  │ MCP
                  ▼
           ORCHESTRATOR
         Opus / GPT-6.1
                  │
          ┌───────┼────────┐
          ▼       ▼        ▼
       Worker   Worker   Research
       Luna     Sonnet   Sol
          │       │        │
          ▼       ▼        ▼
       Worktree Worktree Sandbox
          │       │
          └───┬───┘
              ▼
             CI
              │
              ▼
           REVIEWER
              │
              ▼
          INTEGRATOR
              │
              ▼
             Git
              │
       ┌──────┴──────┐
       ▼             ▼
      Docs        Postgres
   knowledge      telemetry
```

---

# 50. O papel do Postgres

Postgres consegue armazenar:

- tasks;
- dependency graph;
- runs;
- routing decisions;
- evals;
- costs;
- metadata;
- JSON payloads.

Se embeddings forem necessários depois:

```text
pgvector
```

pode ser adicionado.

Você não precisa começar com uma infraestrutura específica de vector DB.

---

# 51. MCPs por domínio

Exemplo:

```text
project-mcp
  get_task
  update_task
  get_dependencies
  submit_run
  get_project_rules

github-mcp
  get_issue
  get_pr
  create_pr
  comment

observability-mcp
  get_error
  get_trace

eval-mcp
  record_result
  compare_models
```

---

# 52. Skills vendor-neutral

Exemplo:

```text
skills/
  implement-ticket/
  diagnose-production-incident/
  review-pr/
  architecture-decision/
  research/
```

O mesmo workflow pode ser adaptado para:

```text
Claude
GPT
DeepSeek
Gemini
```

O estado fundamental permanece fora do fornecedor.

---

# 53. Vendor-neutral memory

O estado não deveria depender de:

```text
“Claude lembra”
```

ou:

```text
“ChatGPT tem esse chat”
```

Deveria estar em:

```text
Git
Task system
DB
Artifacts
```

Assim:

```text
Claude → GPT → DeepSeek
```

é uma troca de executor, não uma migração de projeto.

---

# 54. Decisão final sobre arquivos vs DB

## Arquivos

Use para:

```text
knowledge
rules
specs
architecture
decisions
skills
```

## DB

Use para:

```text
dynamic state
telemetry
routing
cost
evals
task graph
agent runs
```

## MCP

Use para:

```text
access
actions
integration
```

## Vector search

Use para:

```text
large unstructured corpus
```

---

# 55. Model map final — outubro de 2026

```text
                ┌───────────────┐
                │ FRONTIER      │
                │ Astra / Fable │
                └───────┬───────┘
                        │ escalation
                        ▼
          ┌─────────────────────────┐
          │ ARCHITECT / ORCHESTRATE │
          │ Opus 5.5 / 6.1 Sol     │
          └────────────┬────────────┘
                       │
                       ▼
          ┌─────────────────────────┐
          │ PROFESSIONAL EXECUTION  │
          │ 6.1 Sol / Sonnet 5.5   │
          └────────────┬────────────┘
                       │
                       ▼
             ┌────────────────┐
             │ CHEAP WORKERS  │
             │ Luna / Haiku   │
             └────────────────┘
```

---

# 56. Defaults de hoje

## General work

```text
GPT-6.1 Sol medium
```

## Coding — well specified

```text
Sonnet 5.5 medium
ou
GPT-6.1 Sol medium
```

## Coding — difficult

```text
GPT-6.1 Sol high
ou
Opus 5.5 high
```

## Architecture

```text
Opus 5.5 high
```

com segunda opinião:

```text
GPT-6.1 Sol high
```

## Cheap worker

```text
GPT-6 Luna
```

## Frontier escalation

```text
GPT-6 Astra
Claude Fable
```

## Independent reviewer

```text
provider diferente do implementador
```

---

# 57. Próximos módulos

Expansão recomendada:

```text
DeepSeek
Gemini
Grok
Qwen
GLM
Kimi
```

E principalmente:

```text
benchmark próprio
```

Depois disso, o router deixa de ser baseado em opinião externa e passa a ser baseado em dados reais do workflow.

---

# 58. Fontes principais

## OpenAI

GPT-6.1 Sol:
https://developers.openai.com/api/docs/models/gpt-6.1-sol

GPT-6 Sol:
https://developers.openai.com/api/docs/models/gpt-6-sol

Model catalog:
https://developers.openai.com/api/docs/models

GPT-6.1 launch:
https://openai.com/index/introducing-gpt-6-1-sol/

Pricing:
https://developers.openai.com/api/docs/pricing

Multi-agent:
https://developers.openai.com/api/docs/guides/responses-multi-agent

Agents API:
https://developers.openai.com/api/docs/guides/agents-api/overview

Agent runtimes:
https://developers.openai.com/api/docs/guides/agents

Sandbox agents:
https://developers.openai.com/api/docs/guides/agents/sandboxes

Skills:
https://developers.openai.com/api/docs/guides/tools-skills

## Anthropic

Sonnet 5.5:
https://www.anthropic.com/claude-sonnet-5-5

Sonnet 5.5 docs:
https://platform.claude.com/docs/en/models/sonnet-5-5/overview

Effort:
https://platform.claude.com/docs/en/build-with-claude/effort

Claude Code best practices:
https://www.anthropic.com/engineering/claude-code-best-practices

Context engineering:
https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents

Agent Skills:
https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills

## Independent

GPT-6.1 Sol vs GPT-6 Sol:
https://artificialanalysis.ai/models/releases/comparisons/gpt-6-1-sol-vs-gpt-6-sol

Sonnet 5.5:
https://artificialanalysis.ai/articles/claude-sonnet-5-5

## Community / field reports

AGENTS.md + cheap worker MCP:
https://www.reddit.com/r/codex/comments/1t3ffxe/

Claude Code plan mode:
https://www.reddit.com/r/ClaudeAI/comments/1lopnx4/

Linear as task source of truth via MCP:
https://www.reddit.com/r/ClaudeCode/comments/1pqagr7/

Cross-tool repo handoff:
https://www.reddit.com/r/ClaudeCode/comments/1u4vpy7/

Sonnet vs Opus subagent cost:
https://www.reddit.com/r/ClaudeCode/comments/1wowv2s/

Sonnet 5.5 workflow:
https://www.reddit.com/r/ClaudeCode/comments/1wsml1b/

Sonnet 5.5 multi-agent example:
https://www.reddit.com/r/ClaudeCode/comments/1wtapu5/

GPT-6.1 Sol community usage:
https://www.reddit.com/r/codex/comments/1wtvwvl/

Parallel worktrees:
https://www.reddit.com/r/ClaudeAI/comments/1qzduim/

---

# 59. One-page doctrine

1. **Use o menor modelo que passa o teste.**
2. **Effort é variável de custo; não deixe em max por reflexo.**
3. **GPT-6.1 Sol é o novo default OpenAI profissional.**
4. **Sonnet 5.5 é executor forte; Opus continua excelente como orchestrator/judge.**
5. **Luna deve executar trabalho mecânico.**
6. **Astra/Fable são escalation, não default.**
7. **Estado importante vive fora do chat.**
8. **Arquivos/Git guardam conhecimento; task system/DB guardam estado operacional.**
9. **MCP dá acesso; Skills ensinam o processo.**
10. **Meça custo por tarefa aceita e construa seu próprio router.**
