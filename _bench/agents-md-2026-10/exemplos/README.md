# Exemplos reais de AGENTS.md e CLAUDE.md, anotados

32 arquivos de instrução de 31 repositórios grandes, baixados pelo `gh` em 2026-10-20. Os de licença permissiva (MIT ou Apache-2.0) estão guardados sem alteração em [originais/](originais/), para estudo; os de licença restritiva ou não declarada ficam só no link. Cada um foi lido e classificado pelo padrão que segue, com o que vale copiar e o que evitar. O modelo do Infinitum que saiu disso está no fim (Atlas antes e depois) e no playbook `playbooks/agents-md.md` da raiz.

## Mapa dos padrões

```
  curto ◄──────────────────────────────────────────────────────────────────────► longo
  ponte      lista de regras   quickstart        fronteiras      portão de        hub que roteia     manual
  (1–11 l)   (46 l)            (59–82 l)         em 3 níveis     processo         p/ skills e rules  (300–535 l)
  VS Code    uv                Temporal          Cal.com         Biome            Prisma             Next.js
  Svelte                       LangGraph         Airflow         OpenAI Agents    Supabase           Deno
  Excalidraw                   Supabase          tldraw          Pydantic AI      Gemini CLI         Vercel AI
  CLAUDE.md=@AGENTS.md                                                                               n8n
  ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  + escopo local aninhado (Codex sandbox_integrity) · + regra com o mecanismo que a impõe (claude-code)
  + blocos injetados por ferramenta (Next.js, Corridor no LangGraph)
```

[INFERÊNCIA] Os mais fortes não são os mais longos. Os melhores combinam três coisas: comandos exatos, limites claros e ponteiros para onde mora o detalhe (skills, rules, docs). Os longos (Next.js, Deno, n8n) funcionam porque são monorepos enormes com muitos colaboradores, e mesmo eles empurram o detalhe para skills.

## Os arquivos

| Repo | Arquivo | Linhas | Padrão | Licença | Commit | Cópia |
|---|---|---|---|---|---|---|
| microsoft/vscode | AGENTS.md | 5 | ponte | MIT | 1099972 | [sim](originais/microsoft_vscode__AGENTS.md) |
| excalidraw/excalidraw | AGENTS.md + CLAUDE.md | 4 + 34 | ponte + quickstart | MIT | 854d00c, cc571c4 | [sim](originais/excalidraw_excalidraw__AGENTS.md) · [CLAUDE](originais/excalidraw_excalidraw__CLAUDE.md) |
| sveltejs/svelte | AGENTS.md | 11 | ponte | MIT | 656dae6 | [sim](originais/sveltejs_svelte__AGENTS.md) |
| n8n, sentry, goose, tldraw, mastra, supabase | CLAUDE.md | 1 | `@AGENTS.md` | vários | — | não (uma linha) |
| astral-sh/uv | AGENTS.md | 46 | lista de regras | Apache-2.0 | 213e6de | [sim](originais/astral-sh_uv__AGENTS.md) |
| openai/codex | codex-rs/exec-server/src/sandbox_integrity/AGENTS.md | 48 | escopo local | Apache-2.0 | c2eb1f4 | [sim](originais/openai_codex__AGENTS.md) |
| temporalio/sdk-java | AGENTS.md | 59 | quickstart | Apache-2.0 | 2dfa505 | [sim](originais/temporalio_sdk-java__AGENTS.md) |
| langchain-ai/langgraph | AGENTS.md | 65 | quickstart | MIT | 3803173 | [sim](originais/langchain-ai_langgraph__AGENTS.md) |
| supabase/supabase | AGENTS.md | 75 | hub | Apache-2.0 | b13d6c2 | [sim](originais/supabase_supabase__AGENTS.md) |
| anthropics/claude-agent-sdk-python | CLAUDE.md | 82 | quickstart | MIT | db750b2 | [sim](originais/anthropics_claude-agent-sdk-python__CLAUDE.md) |
| humanlayer/humanlayer | CLAUDE.md | 88 | quickstart | Apache-2.0 | 6014ccf | [sim](originais/humanlayer_humanlayer__CLAUDE.md) |
| biomejs/biome | AGENTS.md | 88 | portão de processo | Apache-2.0 | 0651f3a | [sim](originais/biomejs_biome__AGENTS.md) |
| google-gemini/gemini-cli | GEMINI.md | 96 | hub | Apache-2.0 | c7b9207 | [sim](originais/google-gemini_gemini-cli__GEMINI.md) |
| prisma/prisma | AGENTS.md | 130 | hub | Apache-2.0 | 0c3b8fc | [sim](originais/prisma_prisma__AGENTS.md) |
| block/goose | AGENTS.md | 132 | regras + nunca | Apache-2.0 | 3a17633 | [sim](originais/block_goose__AGENTS.md) |
| cline/cline | AGENTS.md | 34 | ambiente de nuvem | Apache-2.0 | 4a60215 | [sim](originais/cline_cline__AGENTS.md) |
| cloudflare/workers-sdk | AGENTS.md | 157 | hub + mapa de tarefas | Apache-2.0 | 6c93333 | [sim](originais/cloudflare_workers-sdk__AGENTS.md) |
| withastro/astro | AGENTS.md | 165 | princípios + referência | MIT | 882dd98 | [sim](originais/withastro_astro__AGENTS.md) |
| pydantic/pydantic-ai | AGENTS.md (= CLAUDE.md) | 166 | portão de processo | MIT | 494b1e9 | [sim](originais/pydantic_pydantic-ai__AGENTS.md) |
| sst/opencode | AGENTS.md | 187 | estilo detalhado | MIT | 17229d2 | [sim](originais/sst_opencode__AGENTS.md) |
| openai/openai-agents-python | AGENTS.md (= CLAUDE.md) | 214 | portão de processo | MIT | 770721b | [sim](originais/openai_openai-agents-python__AGENTS.md) |
| calcom/cal.com | AGENTS.md (= CLAUDE.md) | 244 | fronteiras em 3 níveis | MIT | ab21c7f | [sim](originais/calcom_cal.com__AGENTS.md) |
| apache/airflow | AGENTS.md | 251 | fronteiras em 3 níveis | Apache-2.0 | fb67528 | [sim](originais/apache_airflow__AGENTS.md) |
| vercel/ai | AGENTS.md | 324 | manual | Apache-2.0 | d0887ce | [sim](originais/vercel_ai__AGENTS.md) |
| denoland/deno | CLAUDE.md | 433 | manual | MIT | c439c90 | [sim](originais/denoland_deno__CLAUDE.md) |
| vercel/next.js | AGENTS.md | 535 | manual + hub de skills | MIT | 0b3693d | [sim](originais/vercel_next.js__AGENTS.md) |
| anthropics/claude-code | CLAUDE.md | 40 | regra + mecanismo | sem licença | — | não · [link](https://github.com/anthropics/claude-code/blob/main/CLAUDE.md) |
| tldraw/tldraw | AGENTS.md | 228 | fronteiras + onde mexer | própria | — | não · [link](https://github.com/tldraw/tldraw/blob/main/AGENTS.md) |
| getsentry/sentry | AGENTS.md | 129 | comandos + carregamento por contexto | FSL | — | não · [link](https://github.com/getsentry/sentry/blob/master/AGENTS.md) |
| n8n-io/n8n | AGENTS.md | 438 | manual | Sustainable Use | — | não · [link](https://github.com/n8n-io/n8n/blob/master/AGENTS.md) |
| zed-industries/zed | AGENTS.md (= CLAUDE.md = GEMINI.md) | 190 | guia de estilo do framework | GPL/AGPL | — | não · [link](https://github.com/zed-industries/zed/blob/main/AGENTS.md) |
| mastra-ai/mastra | AGENTS.md | 18 | ponte | não declarada | — | não · [link](https://github.com/mastra-ai/mastra/blob/main/AGENTS.md) |

"(= CLAUDE.md)" quer dizer que o repositório tem os dois arquivos com o mesmo tamanho: um é cópia ou link do outro.

## Os padrões, com o que copiar e o que evitar

### 1. Ponte: CLAUDE.md = `@AGENTS.md`, e AGENTS.md que aponta

**Quem:** Sentry, n8n, goose, tldraw, Mastra e Supabase têm CLAUDE.md de uma linha, `@AGENTS.md`. Zed, Cal.com, Prisma, Pydantic AI e OpenAI Agents mantêm os dois iguais. VS Code tem um AGENTS.md de 5 linhas que só aponta para `.github/copilot-instructions.md`. Svelte (11 linhas) manda ler o `CONTRIBUTING.md` e o modelo de PR.

**Copiar:** uma fonte só, e cada ferramenta apontando para ela. É o que o `create-next-app` e o `next dev` geram, e o que a doc do Claude Code recomenda no Windows. Mantém Claude, Codex e Gemini lendo a mesma coisa.

**Evitar:** a ponte de VS Code e Svelte que só diz "leia o outro arquivo". A doc do Claude Code avisa: frase que manda ler só funciona se o agente decidir abrir; `@arquivo` é carregado sempre.

### 2. Lista de regras imperativas (uv, 46 linhas)

**Como é:** sem título nem seção, só linhas que começam com ALWAYS, NEVER, PREFER, AVOID, DO NOT. Exemplo: "NEVER assume clippy warnings or test failures are pre-existing, it is very rare that `main` has warnings".

**Copiar:** cada linha é testável e nasce de um erro que o agente comete de verdade (rodar build de release, atualizar o lockfile inteiro, achar que o teste já falhava antes). O verbo no começo deixa a força da regra clara (sempre, prefira, evite, nunca).

**Evitar:** em caixa alta tudo é ênfase, e a doc do Claude Code diz que ênfase em toda linha não destaca nenhuma. Funciona no uv porque o arquivo inteiro é curto e só tem regra.

### 3. Quickstart do contribuidor (Temporal 59, LangGraph 65, Claude Agent SDK 82, HumanLayer 88, Excalidraw 34)

**Como é:** onde fica cada pacote, como formatar, testar e montar, e o que o PR precisa ter. O Temporal fecha com uma checklist de revisão; o LangGraph desenha o mapa de dependências entre bibliotecas ("mudar uma biblioteca afeta as que dependem dela"); o HumanLayer desenha o fluxo entre os componentes.

**Copiar:** o comando de teste com a forma de rodar só um teste (`./gradlew :temporal-sdk:test --offline --tests "<package.ClassName>"`, `TEST=path/to/test.py make test`); o mapa de dependências quando mudar um pedaço quebra outro; a checklist curta do que precisa passar.

**Evitar:** a lista de pastas com uma frase cada (Temporal, Excalidraw, Gemini CLI). É exatamente a "visão geral do repositório" que o estudo da ETH mostrou não ajudar: o agente vê a árvore sozinho.

### 4. Fronteiras em três níveis (Cal.com 244, Airflow 251, tldraw 228)

**Como é:** Cal.com tem `Always do`, `Ask first` e `Never do` (nunca: "Expose `credential.key` in any query", "Use `as any` type casting", "Force push or rebase shared branches"). Airflow fecha com `Ask first` (refatoração entre pacotes, dependência nova, migração destrutiva) e `Never` (segredo, arquivo gerado editado à mão, git destrutivo sem pedido).

**Copiar:** é o formato que a análise de 2.500 repositórios do GitHub achou mais útil, e casa com a R-07 do Infinitum (faz e relata, propõe antes, só humano). Os "nunca" bons são específicos do repo (o campo `credential.key`, o arquivo gerado), não genéricos.

**Evitar:** "pergunte antes de rodar a suíte inteira de E2E" sem dizer quanto tempo ela leva ou por quê. O nível só ajuda se o agente entende o custo.

### 5. Portão de processo (Biome 88, OpenAI Agents 214, Pydantic AI 166)

**Como é:** o arquivo descreve as etapas que toda mudança atravessa. O Biome tem `Implementation Gate` (menor mudança, teste que falha sem o conserto, `just f` e `just l` antes do commit) e `Final Review` com um subagente novo, a quem se passa "só o escopo e os requisitos, sem defeitos suspeitos nem dicas". O OpenAI Agents liga cada etapa a uma skill obrigatória (`$implementation-strategy`, `$implementation-final-review`, `$code-change-verification`) e define as palavras de status do fim (`COMPLETE`, `NEEDS_DECISION`). O Pydantic AI abre dizendo que o agente trabalha para o projeto e seus usuários, não só para quem o está dirigindo, e manda conversar com o usuário até a tarefa estar pronta para implementar.

**Copiar:** o portão do Biome é a melhor tradução do nosso "pronto é" (R-22); a revisão por subagente sem dica é uma boa prática independente. A ligação "etapa → skill obrigatória" do OpenAI Agents resolve o problema medido pela Vercel (a skill que o agente não chama).

**Evitar:** o tamanho do OpenAI Agents. Ele é um manual de processo inteiro no arquivo que carrega em toda sessão; o Infinitum já tem isso em playbooks e gates, e duplicar no AGENTS.md do repo-filho só gasta contexto.

### 6. Hub que roteia para skills, rules e docs (Prisma 130, Supabase 75, Gemini CLI 96, Next.js 535)

**Como é:** o arquivo é um índice. O Prisma abre com `Start Here` (links para docs, regras, ADRs, onboarding), tem `Golden Rules` curtas e uma seção que explica a "casa canônica" de cada coisa: skills em `skills-contrib/` e rules em `.agents/rules/`, com `.claude/skills/` e `.cursor/rules/` como links gerados pelo `pnpm install` e checados no CI. O Supabase lista cada skill com o gatilho ("`safe-sql-execution` — qualquer código que monta ou executa SQL contra banco de usuário") e manda ler o AGENTS.md do app antes de mexer nele. O Gemini CLI diz quando rodar a verificação pesada: "only run this at the very end".

**Copiar:** a skill com o gatilho em meia linha, no AGENTS.md (resolve o "skill não chamada"); a casa canônica com links gerados, que é o mesmo desenho do nosso `machine/manifest.json` ligando `skills/` em `~/.claude/skills`; "nunca edite arquivo gerado" com a lista dos arquivos.

**Evitar:** a seção "Project Overview" com o pitch do produto (Prisma, Gemini CLI); não muda nenhuma decisão do agente.

### 7. Escopo local aninhado (Codex, `sandbox_integrity/AGENTS.md`, 48 linhas)

**Como é:** um AGENTS.md dentro de uma pasta funda, que só vale para quem mexe ali. Diz o contrato daquela fase ("These checks currently emit telemetry only"), as aproximações aceitas ("accepted limitations of this phase, not requests to duplicate backend implementations") e como revisar contra esse escopo.

**Copiar:** é o melhor exemplo de arquivo que carrega o que o código não diz: as limitações aceitas e o porquê. Evita que o agente "conserte" o que é decisão. No Infinitum, serve para pastas com contrato próprio (por exemplo, `packages/core-domain/` do Atlas, se um dia precisar de mais que uma linha).

### 8. Regra com o mecanismo que a impõe (anthropics/claude-code, 40 linhas)

**Como é:** o CLAUDE.md do próprio Claude Code fala só de uma coisa, a segurança dos workflows do GitHub que chamam o Claude: três proteções e, logo depois, o workflow que falha quando uma delas é quebrada ("`.github/workflows/workflow-hardening.yml` fails when…"), com a tabela de exceções e "Do not skip or weaken the check".

**Copiar:** é a forma do Infinitum (R-21: toda regra tem mecanismo) aplicada a um repo: a regra na linha, o gate que a cobra logo depois, e o que fazer quando não dá para cumprir.

### 9. Ambiente de nuvem (Cline, 34 linhas)

**Como é:** instruções para o agente que roda numa VM: o display virtual em `DISPLAY=:1`, o que já está instalado, qual teste falha por causa do ambiente e não do código ("This is an environment artifact, not a code bug").

**Copiar:** dizer quais falhas são do ambiente economiza sessões inteiras de caça a um bug que não existe. No Atlas, o equivalente é o `next dev` único por pasta e o `.next/dev/lock`.

### 10. Manuais longos (Next.js 535, n8n 438, Deno 433, Vercel AI 324)

**Como é:** tudo num arquivo: comandos para cada modo, testes, git, PR, anti-padrões, segurança. O Next.js ainda delega o fluxo pesado para skills (`$pr-status-triage`, `$create-pr`) e coleciona "gotchas" aprendidos.

**Copiar:** as seções de anti-padrões e armadilhas aprendidas ("Use `retry()` from `next-test-utils` instead of `setTimeout`"), que são exatamente o tipo de linha que o filtro "o agente erraria sem isso?" aprova.

**Evitar:** o tamanho em repo-filho pequeno. Esses arquivos servem a centenas de colaboradores e milhares de tarefas diferentes; num repo como o Atlas, 500 linhas são 450 linhas de ruído por sessão.

### 11. Blocos injetados por ferramenta (Next.js, LangGraph)

**Como é:** o Next.js 16 mantém seu bloco entre marcadores e o `next dev` o recria; o AGENTS.md do próprio repositório do Next.js fecha com um bloco do Turborepo, gerenciado do mesmo jeito. O LangGraph tem um bloco `<corridor>` de um fornecedor de segurança que manda usar a ferramenta dele antes de gerar código.

**Copiar:** marcadores claros para o que é gerado, e o resto do arquivo nosso.

**Evitar:** aceitar sem ler um bloco de terceiro no arquivo que comanda o agente. É instrução de outra empresa entrando em toda sessão; trate como dependência: leia, decida, registre. O AGENTS.md do Next.js também traz, na linha 336, um comentário HTML que manda o agente pôr um marcador em toda descrição de PR, issue e commit, o tipo de instrução escondida que só se vê lendo o arquivo cru.

## Atlas: antes e depois

**Antes** (commit `4aca832`): o AGENTS.md tinha só o bloco do Next, e o CLAUDE.md tinha nove linhas, com o conteúdo num parágrafo denso:

```markdown
@AGENTS.md

# Infinitum Atlas — parte do ecossistema Infinitum

> Este repositório é **a página** do ecossistema (D-13/D-17): cliente fino do Core, zero lógica própria. A constituição (…) está em `../../CLAUDE.md` (…); leia-a primeiro (…).

**Antes de agir neste repo:** `whoami` → `get_context('infinitum-atlas')` no MCP `infinitum-core` (projeto próprio desde 2026-10-03: …). (…)

**Antes de tocar qualquer tela:** leia `../infinitum-identity/DESIGN.md` (…) consulte `../.claude/skills/infinitum-core-db/` antes de qualquer SQL. Auth v0: um humano, um segredo (`ATLAS_TOKEN`); escritas usam `ATLAS_ACTOR_ID` (pedro).
```

Problemas, pela ordem do filtro do playbook: Codex e Gemini não leem CLAUDE.md (as regras não existiam para eles); o ponteiro da skill não existe; `whoami` contradiz o MCP; "desde 2026-10-03" é estado; não tinha comando de verificação nem o que conta como pronto; tudo num parágrafo.

**Depois:** [AGENTS.md do Atlas](../../../../infinitum-atlas/AGENTS.md), com CLAUDE.md = `@AGENTS.md`. O que veio de cada padrão:

| Seção do Atlas | De onde veio |
|---|---|
| CLAUDE.md = `@AGENTS.md` | padrão 1 (Sentry, n8n, goose, tldraw, Supabase; gerado pelo próprio Next) |
| Antes de começar: "antes de X, leia Y" | padrão 6 (Supabase: skill com gatilho) e eval da Vercel |
| Comandos em tabela, com o tempo e a pegadinha | padrão 3 (Temporal, LangGraph) e Gemini CLI ("only run this at the very end") |
| Onde mexer: "quero → lugar" | Cloudflare (Repository Map por tarefa), tldraw (Where to work) |
| Sempre · pergunte antes · nunca | padrão 4 (Cal.com, Airflow) e R-07 |
| "nunca editar as cópias vendoradas" com o porquê | Supabase e Airflow (nunca editar arquivo gerado) |
| Pronto é | padrão 5 (portão do Biome) e R-22 |
| Bloco do Next intacto no fim | padrão 11 |
