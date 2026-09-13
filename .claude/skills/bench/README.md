# bench — Quick Start

Skill autocontida para benchmarkar qualquer coisa catalogada em `sources.tsv` (sites, marketplaces, ferramentas de IA) ou repos clonados em `sources/`.
Produz um set canônico de 7 artefatos por comparação, comparando 2 ou mais itens.

Adaptado de `os-bench` ([oalanicolas/OS](https://github.com/oalanicolas/OS), CC0-1.0) — o original só comparava repos de código; aqui o método de inventário também sabe extrair de um site ao vivo (ver `tasks/inventory.md`).

## Instalação

Nada a instalar — a skill já está montada em `.claude/skills/bench/`.
O Claude executa as tasks diretamente lendo os arquivos desta pasta.

## Quick start

### 1) Comparar dois itens (2-way)

No Claude Code:

```
Rode *bench-pair ggmax gamemarket --pack marketplace
```

Resultado: `_bench/ggmax-vs-gamemarket/` com 7 artefatos.

### 2) Comparar N itens

```
Rode *bench-nway marketplaces-brasil ggmax gamemarket outromarketplace --pack marketplace
```

Resultado: `_bench/marketplaces-brasil-Nway/` com matrix/scorecard/executive para N colunas.

### 3) Absorver ofertas de um no outro

Depois de ter um `bench-pair`:

```
Rode *bench-absorb ggmax gamemarket
```

Gera `deep/absorption-roadmap.md` com o que um faz melhor que o outro, priorizado.

### 4) Rodar todos os benchmarks pendentes

```
Rode *run-all
```

Executa todo par/grupo marcado `pending` em `_bench/INDEX.md` (ver `tasks/run-all.md`).

## Dimension packs (`data/dimension-packs.yaml`)

Escolha o pack baseado no tipo de item:

| Pack | Use pra |
|------|---------|
| `marketplace` | ggmax, gamemarket e equivalentes |
| `compras-arbitragem` | sites de compra por preço reduzido |
| `ferramenta-ia` | geração de imagem/texto/código de uso direto |
| `coding-agent` | claude-code, codex, aider, OpenHands, gstack, superpowers (se algum dia comparar harnesses reais) |
| `memory` | gbrain, mempalace, mem0 |
| `orchestration` | BMAD-METHOD, crewAI, autogen, paperclip |
| `mcp` | mcp-servers e forks |
| `observability` | langfuse e equivalentes |
| `spec-driven` | spec-kit, get-shit-done, superpowers |
| `personal-assistant` | openclaw, hermes-agent |
| `workflow-infra` | workflow, gh-aw |

Os últimos 8 vieram prontos do `os-bench` original — não fazem sentido pros nossos itens atuais (marketplaces/ferramentas), mas ficam disponíveis caso um dia a gente compare agent harnesses de verdade.

## Output

Tudo em `_bench/`. Nunca fora.

```
_bench/
├── INDEX.md
├── _inventories/{subject}/           # cache reusável
├── {a}-vs-{b}/                       # 2-way
│   ├── metadata.json
│   ├── inventory-{a,b}.{json,md}
│   ├── comparison-matrix.{json,md}
│   ├── scorecard.{json,md}
│   ├── gap-analysis.{json,md}
│   ├── battle-card.md
│   ├── executive-report.md
│   └── deep/
└── {topic}-Nway/                     # n-way
```

## Quality gate

Antes de declarar "benchmark pronto":

- 7 artefatos canônicos presentes
- JSONs válidos (`scripts/bench.sh validate {slug}`)
- Scores 90+ com 2+ signals
- Claims sempre com path `sources/{subject}/...` (repo) ou URL exata (site)
- Gaps bidirecionais
- `INDEX.md` atualizado

## Script CLI (`scripts/bench.sh`)

Orquestrador standalone (bash puro, sem deps):

```bash
./scripts/bench.sh list                        # lista benchmarks em _bench/
./scripts/bench.sh validate <slug>             # valida quality gate
./scripts/bench.sh init <a> <b>                # cria pasta + metadata stub
./scripts/bench.sh init-nway <topic> <a> <b>…  # idem pra n-way
./scripts/bench.sh index                       # regenera INDEX.md
./scripts/bench.sh clean <slug>                # remove com confirmação
./scripts/bench.sh packs                       # lista dimension packs disponíveis
./scripts/bench.sh subjects                    # lista subjects em sources.tsv
```

## Princípios

1. **No invented claims** — todo claim tem path/URL exata
2. **Evidence-based** — score 0–100 precisa de 2+ signals
3. **Bidirectional gaps** — sempre A↔B
4. **Confidence disclosure** — HIGH/MEDIUM/LOW por dimensão
5. **Live-visit-first pra sites, filesystem-first pra repos** — nunca confiar só no que o próprio site diz de si
6. **Deterministic paths** — slug `{a}-vs-{b}` sem data

## Troubleshooting

| Sintoma | Causa | Fix |
|---------|-------|-----|
| "subject X não existe" | typo no slug ou falta cadastrar | conferir em `sources.tsv` |
| Score alto sem signal | violou princípio #2 | rebaixar pra < 90 ou adicionar signals |
| Inventário desatualizado | cache antigo em `_inventories/` | rodar `*inventory {subject}` de novo |
| Pack não bate com subject | tipo detectado errado | passar `--pack <pack>` explicitamente |

## Arquivos da skill

Ver `SKILL.md` para a lista completa e instruções de ativação.
