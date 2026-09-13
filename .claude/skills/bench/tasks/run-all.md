# Task: run-all — Executa todos os benchmarks pendentes em sequência

## Propósito

Rodar em sequência todo par/grupo marcado `pending` em `_bench/INDEX.md` (ou passado explicitamente). Diferente do `os-bench` original (que tinha uma lista fixa de 6 benchmarks de agent harnesses), aqui a lista é dinâmica — cresce conforme `sources.tsv` cresce e alguém marca um par como digno de comparação formal.

## Inputs

| Input | Required | Description |
|-------|----------|--------------|
| `--only <slug1,slug2>` | não | Rodar só esses slugs em vez de todos os pending |
| `--skip <slug>` | não | Pular um slug específico |
| `--profile <quick\|standard\|full>` | não | Default: `quick` (a maioria das entradas aqui são poucos itens, não precisa do pipeline pesado) |

## Passos

### Passo 1: Descobrir o que está pending

```
ACTION: ler _bench/INDEX.md
COLETAR: toda linha com status "pending"
```

### Passo 2: Para cada slug pending

```
Para cada slug:
  1. Ler _bench/{slug}/README.md pra saber quais subjects e (se já anotado) qual pack
  2. Rodar tasks/inventory.md pra cada subject (reusa cache em _bench/_inventories/{subject}/ se <7 dias)
  3. Rodar tasks/bench-matrix.md
  4. Rodar tasks/bench-score.md (se um pack fizer sentido — nem toda comparação informal precisa de score ponderado)
  5. Se 2-way: tasks/bench-gap.md + tasks/bench-battle-card.md
  6. tasks/bench-executive-report.md
  7. Validar quality gate (profile quick aceita menos artefatos — ver data/output-formats.yaml#profiles)
```

### Passo 3: Atualizar `_bench/INDEX.md`

Trocar status de `pending` para `done` (ou `FAIL` com o motivo) para cada slug processado.

### Passo 4: Relatório final

```
run-all report:
  [1/N] {slug} — OK (artifacts: X, quality_gate: PASS)
  ...

Total: X/N passed.
```

## Veto conditions

- Nenhum slug pending e nenhum `--only` passado → avisar e não fazer nada (não é erro)

## Verificação

- [ ] `_bench/INDEX.md` reflete o status real de cada slug processado
- [ ] Todo JSON gerado parseia
- [ ] Relatório final impresso

---

_bench / run-all task / v1.0 (adaptado de os-bench, oalanicolas/OS, CC0)_
