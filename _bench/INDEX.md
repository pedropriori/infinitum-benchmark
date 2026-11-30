# infinitum-benchmark — Índice de comparações

| Slug | Type | Pack | Generated | Quality Gate |
|------|------|------|-----------|--------------|
| ggmax-vs-gamemarket | pair | marketplace | pending | pending |
| lifeos-segundo-cerebro | experimento isolado | (perfil CLAUDE_CONFIG_DIR próprio) | pending | protocolo + prompt em `README.md`; task 6faf2fae |
| ai-harness-4-eixos | 18-way (leitura de mecanismo) | orchestration · memory · spec-driven · self-improvement | 2026-09-13 | manual — clones reais em `sources/`, vereditos em [FATO]/[INFERÊNCIA]/[RECOMENDAÇÃO]/[ABERTO] |
| harness-custo-2026-09 | medição + pesquisa (eixo economia) | contexto · custo · harness · Jev/Laya | 2026-09-24 | manual — números de `measure-usage.py` sobre transcripts locais + banco do Core; vereditos em [FATO]/[INFERÊNCIA]/[RECOMENDAÇÃO]/[ABERTO] |
| agents-md-2026-10 | pesquisa + aplicação | AGENTS.md · CLAUDE.md · arquivos de instrução · repos-filhos | 2026-10-20 | manual — docs oficiais, 5 estudos no arXiv, 6 AGENTS.md de repos grandes e o carregamento real desta máquina; aplicado no Atlas; vereditos em [FATO]/[INFERÊNCIA]/[RECOMENDAÇÃO]/[ABERTO] |
| design-md-2026-10 | pesquisa + aplicação | DESIGN.md · contexto de design para agentes · Identity | 2026-10-20 | manual — spec e filosofia do Google, teste da Atlassian, skill da Anthropic, 7 arquivos reais anotados; proposta do DESIGN.md da Identity; vereditos em [FATO]/[INFERÊNCIA]/[RECOMENDAÇÃO]/[ABERTO] |
| agent-memory-2026-11 | pesquisa + mapa de decisão | memória · skills · agentes · Hermes · OpenBot · agentes.chat · LifeOS · Graphify | 2026-11-30 | parcial — docs e código dos clones em `sources/`, 4 fichas de subagente (2 conferidas no código); GBrain, Graphiti, Letta e memória nativa sem ficha |

Status `pending` = pasta criada, artefatos ainda não gerados (ver `_bench/ggmax-vs-gamemarket/README.md` pro que falta checar ao vivo). Rodar `*bench-pair ggmax gamemarket --pack marketplace` (skill `bench`) ou `./scripts/... ` — ver `.claude/skills/bench/README.md`.

Regenerar automaticamente (depois que algum benchmark tiver `metadata.json`): `.claude/skills/bench/scripts/bench.sh index`

---

Formato adaptado de `os-bench` (cured-harness, CC0-1.0).

Benchmarks copiados do cured-harness (não são nossos): [`../_cured-harness/INDEX.md`](../_cured-harness/INDEX.md).
