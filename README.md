<div align="center">

# 📊 infinitum-benchmark

<h3>Índice curado e comparações lado a lado de ferramentas, marketplaces, produtos e agent harnesses de IA úteis para o ecossistema Infinitum.</h3>

<a href="#-marketplaces-digitais">Marketplaces</a> · <a href="#-compras--arbitragem">Compras/arbitragem</a> · <a href="#-ferramentas-de-ia">Ferramentas de IA</a> · <a href="#-ai-agent-harnesses-importado-de-os">AI agent harnesses</a> · <a href="#️-padrões-observados-nos-harnesses">Padrões observados</a> · <a href="#-comparações">Comparações</a> · <a href="#-espelho-local">Espelho local</a> · <a href="#-a-skill-bench">Skill bench</a> · <a href="#-status-das-entradas">Status</a> · <a href="#-como-contribuir">Contribuir</a>

</div>

---

> Estrutura inspirada em [`oalanicolas/OS`](https://github.com/oalanicolas/OS) ("cured-harness", CC0-1.0) — manifesto leve + espelho local descartável + skill de comparação estruturada. As seções **AI agent harnesses** e **Padrões observados** abaixo vieram de lá (importadas, triagem pendente — ver [status](#-status-das-entradas)); o resto (marketplaces, compras, ferramentas de IA, os 3 dimension packs novos) é curadoria própria.

## Conteúdo próprio (curadoria Infinitum)

### 🛒 Marketplaces digitais

| Site | O que é | Status | Observação |
|------|---------|--------|------------|
| [ggmax.com.br](https://www.ggmax.com.br/) | Marketplace de contas, jogos, gift cards, gold, itens digitais | unverified | Concorrente direto do gamemarket — ver [comparação](_bench/ggmax-vs-gamemarket/) |
| [gamemarket.com.br](https://gamemarket.com.br/) | Marketplace de produtos, contas, itens, serviços — mesma categoria do ggmax | unverified | Concorrente direto do ggmax — ver [comparação](_bench/ggmax-vs-gamemarket/) |

### 💸 Compras / arbitragem

| Site | O que é | Status | Observação |
|------|---------|--------|------------|
| [academy.sahilrguide.com](https://academy.sahilrguide.com/) | Marketplace indiano — comprar produtos/cursos por preço bem mais baixo | unverified | Verificar legitimidade e forma de pagamento antes de qualquer compra real |

### 🎨 Ferramentas de IA

| Site | O que é | Status | Observação |
|------|---------|--------|------------|
| [dola.com — create-image](https://www.dola.com/chat/create-image) | Geração de imagem via Seedream, possivelmente grátis | unverified — especulação | Confirmar se é de fato grátis e quais os limites antes de recomendar |

---

## 🤖 AI agent harnesses (importado de OS)

33 projetos, 11 categorias — índice de referência de mercado sobre coding agents, orquestração, memória e afins. Importado de [`oalanicolas/OS`](https://github.com/oalanicolas/OS) em 2026-09-13. **Triagem pendente**: nenhum destes foi checado ao vivo por nós ainda (status `imported`, não `verified`) — servem hoje só como catálogo de referência, não como recomendação.

<details>
<summary><b>Coding agents & CLIs</b> (8)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [anthropics/claude-code](https://github.com/anthropics/claude-code) | TS + Ink + Bun | CLI oficial da Anthropic; referência canônica de terminal-UI para coding agents. |
| [openai/codex](https://github.com/openai/codex) | TS + Rust | CLI coding agent oficial da OpenAI, com integrações IDE e foco em automação local. |
| [Aider-AI/aider](https://github.com/Aider-AI/aider) | Python | Pair programming CLI mais usado no open source; git-native e commits automáticos por iteração. |
| [All-Hands-AI/OpenHands](https://github.com/All-Hands-AI/OpenHands) | Python | Agente autônomo mais estrelado do GitHub (ex-OpenDevin); benchmark padrão em SWE-bench. |
| [open-gsd/gsd-pi](https://github.com/open-gsd/gsd-pi) | TS (Pi SDK) | Auto-milestones, worktrees, memória em `.gsd/`, runtime Agent Skills. |
| [garrytan/gstack](https://github.com/garrytan/gstack) | TS + Playwright | Software factory pessoal; 24 agentes especializados em workflow multi-role. |
| [obra/superpowers](https://github.com/obra/superpowers) | TS (Claude Code plugin) | TDD red/green puro com subagents paralelos; reporta 94% de PR rejection rate. |
| [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | Next.js + shadcn | Clonagem pixel-perfect via builder agents paralelos no comando `/clone-website`. |

</details>

<details>
<summary><b>Orquestração multi-agente</b> (5)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | TS | 12+ personas com "Party Mode" para múltiplas em uma sessão. |
| [crewAI-inc/crewAI](https://github.com/crewAI-inc/crewAI) | Python | Agentes role-playing colaborativos com objetivos compartilhados. |
| [microsoft/autogen](https://github.com/microsoft/autogen) | Python | Framework multi-agente conversacional da Microsoft. |
| [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | TS + React + Postgres | Gerencia agentes como empregados — org charts, budgets, goals. |
| [grandamenium/claude-remote-manager](https://github.com/grandamenium/claude-remote-manager) | Bash + TS | Claude Code 24/7 controlado por Telegram; cron persistente sobrevive restart. |

</details>

<details>
<summary><b>Memória & conhecimento</b> (4)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | Python | Memory layer líder em 2025; vector store nativo. |
| [milla-jovovich/mempalace](https://github.com/milla-jovovich/mempalace) | Python + Chroma | 96.6% R@5 com storage verbatim; local-first, sem API keys. |
| [garrytan/gbrain](https://github.com/garrytan/gbrain) | TS + PGLite + pgvector | 95.32% LongMemEval recall_all@5; self-wiring de entidades sem LLM. |
| [MemoriLabs/Memori](https://github.com/MemoriLabs/Memori) | Python | Memory infra LLM-agnóstica; 81.95% no LoCoMo, backing em SQL. |

</details>

<details>
<summary><b>Assistentes pessoais</b> (3)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [openclaw/openclaw](https://github.com/openclaw/openclaw) | TS + SwiftUI + Kotlin | 20+ canais (WhatsApp, Telegram, iMessage…) rodando on-device. |
| [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) | Python asyncio | Auto-cria skills; roda em VPS de $5 ou serverless com hibernação. |
| [danielmiessler/LifeOS](https://github.com/danielmiessler/LifeOS) | Skills + hooks | TELOS/ISA como spec viva, dashboard Pulse, releases com receipts. |

</details>

<details>
<summary><b>Spec-driven & metodologia</b> (2)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [github/spec-kit](https://github.com/github/spec-kit) | Python + TS | Specs executáveis que geram implementação; metodologia oficial do GitHub. |
| [gsd-build/get-shit-done](https://github.com/gsd-build/get-shit-done) | TS | Resolve "context rot" via spec discipline; em uso na Amazon, Google, Shopify. |

</details>

<details>
<summary><b>Self-improvement loops</b> (3)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [ShengranHu/ADAS](https://github.com/ShengranHu/ADAS) | Python | Automated Design of Agentic Systems (ICLR 2025). |
| [SakanaAI/AI-Scientist-v2](https://github.com/SakanaAI/AI-Scientist-v2) | Python | Descoberta científica autônoma via agentic tree search. |
| [gepa-ai/gepa](https://github.com/gepa-ai/gepa) | Python | Evolução reflexiva de prompts que supera RL (GRPO); ICLR 2026 Oral. |

</details>

<details>
<summary><b>Workflow & execução durável</b> (2)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [vercel/workflow](https://github.com/vercel/workflow) | TS + Next.js + PG | Replay determinístico via event log. |
| [github/gh-aw](https://github.com/github/gh-aw) | Go + Markdown | Agentic workflows em linguagem natural, sandboxed em GH Actions. |

</details>

<details>
<summary><b>Protocolo, avaliação & enterprise</b> (6)</summary>

| Projeto | Stack | Diferencial |
|---------|-------|-------------|
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | TS + Python | Repo oficial do MCP; 50+ servers de referência. |
| [langfuse/langfuse](https://github.com/langfuse/langfuse) | TS + Next.js | Observability OS mais popular para apps LLM. |
| [dataelement/Clawith](https://github.com/dataelement/Clawith) | TS | "OpenClaw para times": digital employees com `soul.md`+`memory.md`. |
| [microsoft/agent-governance-toolkit](https://github.com/microsoft/agent-governance-toolkit) | Multi-lang | Policy enforcement cobrindo 10/10 do OWASP Agentic Top 10. |
| [langgenius/dify](https://github.com/langgenius/dify) | Python + TS | Plataforma low-code mais popular (129k+ stars). |
| [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | Skill multi-agent | Design pronto (animações, protótipos, PPT) a partir de um prompt. |

</details>

Lista completa com URLs, tipo e categoria em [`sources.tsv`](sources.tsv) (linhas `type=repo`).

## 🗒️ Padrões observados (nos harnesses)

Eixo cruzado importado de OS, agrupando harnesses por técnica recorrente — útil como checklist ao avaliar qualquer ferramenta de IA nova, não só as 33 listadas:

| Padrão | Projetos | Observação |
|--------|----------|------------|
| **Memória first-class** | gbrain, mempalace, gsd-pi, hermes-agent, mem0, memori-labs, LifeOS | Memória como componente separado e medível, não bolt-on. |
| **Spec-driven** | spec-kit, get-shit-done, superpowers | Alternativa pragmática a "vibe coding". |
| **Multi-persona / party-mode** | BMAD-METHOD, crewAI, autogen, paperclip, gstack | Coordenação entre múltiplos roles em um harness. |
| **Subagents paralelos** | superpowers, ai-website-cloner-template, gstack | Fan-out de tarefas para agentes especializados. |
| **Durable / replay** | vercel/workflow, gh-aw | Event-sourced; sobrevive a crash; reproduzível. |
| **Local-first** | mempalace, openclaw, gbrain, hermes-agent, LifeOS | Sem dependência de cloud; on-device ou self-hosted. |
| **Governance / policy** | agent-governance-toolkit, Clawith | Runtime security e org chart de agentes. |
| **24/7 persistente** | claude-remote-manager, hermes-agent, gsd-pi | Cron, hibernação, retomada automática. |
| **Self-improvement / autoresearch** | ADAS, AI-Scientist-v2, gepa, superpowers | Loop que mede, muta e otimiza — código, prompts ou arquitetura. |

---

## 🗒️ Comparações

Comparações N-way ficam em `_bench/<slug>/`, cada uma com o set canônico de artefatos gerado pela skill `bench` (metadata, inventory, matrix, scorecard, gap-analysis, battle-card, executive-report). Ver [`_bench/INDEX.md`](_bench/INDEX.md).

## 🛠 Espelho local

Itens `type=repo` em `sources.tsv` podem ser clonados localmente pra inspeção/benchmark:

```bash
./sync.sh
```

Lê `sources.tsv`, clona o que falta em `sources/` (gitignored — nunca comitado), atualiza o resto com `pull --ff-only`. Itens `type=site` (a maioria dos nossos, hoje) não são clonáveis — o inventário deles vem de visita ao vivo, não de filesystem.

Legenda: `[+]` clonado · `[↑]` atualizado · `[=]` up-to-date · `[x]` erro

## 🧩 A skill `bench`

`.claude/skills/bench/` — pipeline de comparação estruturada (adaptado da skill `os-bench` de oalanicolas/OS, CC0-1.0), generalizado pra comparar sites/produtos além de repos de código. Ver [`.claude/skills/bench/README.md`](.claude/skills/bench/README.md) pra quick-start e `SKILL.md` pra detalhes.

Traz 3 dimension packs próprios (`marketplace`, `compras-arbitragem`, `ferramenta-ia`) + os 8 originais do os-bench (`coding-agent`, `memory`, `orchestration`, etc — úteis se algum dia compararmos os agent harnesses importados acima de verdade).

## 🏷 Status das entradas

| Status | Significado |
|--------|-------------|
| `unverified` | O que a pessoa que trouxe o link disse — ninguém do ecossistema checou ao vivo ainda |
| `imported` | Veio de uma curadoria externa de confiança (ex: OS), mas não foi checado por nós |
| `verified` | Alguém do ecossistema visitou/usou e confirmou os fatos anotados |

Regra 1 do ecossistema (`CLAUDE.md`): nada de achismo. Um item `unverified` ou `imported` nunca deve ser tratado como fato ao recomendar algo pro Pedro — só depois de virar `verified`.

## 🤝 Como contribuir

1. Link/repo novo → linha em [`sources.tsv`](sources.tsv) (`name<TAB>type<TAB>url<TAB>category<TAB>status<TAB>branch`; `type=site` usa `branch=-`).
2. Linha correspondente na tabela da categoria certa neste README (criar categoria nova se não existir nenhuma parecida).
3. Se dois ou mais itens competem diretamente, criar `_bench/<slug>/` e marcar `pending` em `_bench/INDEX.md` — ou rodar a skill `bench` direto.
4. Nada aqui é fato até ser checado ao vivo — trocar `status` só depois de confirmar.
