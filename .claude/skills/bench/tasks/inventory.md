# Task: inventory — Fact-extraction de 1 subject

## Propósito

Produzir um inventário estruturado de um subject listado em `sources.tsv`. Serve como baseline reusável para qualquer `*bench-pair`, `*bench-nway` ou `*bench-absorb` que cite esse subject.

Se o inventário já existe em `_bench/_inventories/{subject}/inventory.json` E foi gerado há menos de 7 dias (ver `generatedAt`), **reusar** — não regerar. Caso contrário, regenerar.

**Diferença-chave em relação ao `os-bench` original:** lá todo subject era um repo git clonado localmente. Aqui a maioria dos subjects é um **site/produto** (marketplace, ferramenta, curso) sem código pra inspecionar — só existe via URL. O método de extração muda conforme o `type` declarado em `sources.tsv`:

| `type` em sources.tsv | Método de extração |
|---|---|
| `repo` | Filesystem-scan de `sources/{subject}/` (clonado via `sync.sh`) — método A abaixo |
| `site` | Visita ao vivo da URL (browser) — método B abaixo |

## Inputs

| Input | Required | Description |
|-------|----------|--------------|
| `subject` | sim | `name` da linha em `sources.tsv` |
| `profile` | não | `quick` (default, ~5min) ou `full` (gera também fact-database.yaml — só faz sentido pra `type=repo`) |

## Outputs

| File | Format |
|------|--------|
| `_bench/_inventories/{subject}/inventory.json` | JSON |
| `_bench/_inventories/{subject}/inventory.md` | MD |
| `_bench/_inventories/{subject}/fact-database.yaml` | YAML (apenas `type=repo` + `profile=full`) |

## Pré-condições

- Linha `{subject}` existe em `sources.tsv` (verificar com `grep`)
- `templates/inventory-tmpl.md` carregado

### Passo 1: Resolver subject

```
ACTION: grep "^{subject}\t" sources.tsv
FAIL_IF: não encontrado → HALT com erro "subject {subject} não encontrado em sources.tsv"
LER: type, url, category, status
```

---

## Método A — `type=repo` (código clonado em `sources/{subject}/`)

Idêntico ao `os-bench` original: filesystem-scan.

### A2: Validar clone local

```
ACTION: ls sources/{subject}/
FAIL_IF: diretório não existe → rodar `./scripts/sync.sh` primeiro (lê sources.tsv, clona o que falta) → HALT se ainda faltar
```

### A3: Detectar stack

Examinar manifests no root do subject:

| Manifest | Indica |
|----------|--------|
| `package.json` | Node.js/TS |
| `pyproject.toml` / `requirements.txt` | Python |
| `go.mod` | Go |
| `Cargo.toml` | Rust |
| Múltiplos | Monorepo/polyglot |

### A4: Métricas básicas

```
Bash: find sources/{subject} -type f -not -path '*/.git/*' -not -path '*/node_modules/*' | wc -l
Read: sources/{subject}/README.md (primeiras 100 linhas)
Bash: cd sources/{subject} && git log -1 --format='%ci %H %s' 2>/dev/null || echo "not a git repo"
```

### A5: Capabilities

Ler README/docs, extrair capabilities com evidence path real em `sources/{subject}/...`. **Regra:** sem evidence path, a capability não entra.

(Resto do fluxo A é igual ao `os-bench` original — módulos, entry points, quality signals, deps top 10.)

---

## Método B — `type=site` (produto/site/marketplace, sem código local)

### B2: Visitar a URL ao vivo

```
ACTION: navegar até {url} (Browser pane)
COLETAR:
  - O que o site vende/oferece (1–2 frases, direto da página, sem marketing próprio)
  - Categorias/catálogo principal
  - Preços/taxas visíveis (se houver)
  - Formas de pagamento aceitas (se visível sem cadastro)
  - Política de garantia/reembolso (se houver página de termos/FAQ)
  - Sinais de confiança ou de risco: HTTPS, CNPJ/empresa identificável, reviews externos (Reclame Aqui, Trustpilot — buscar separado, não inventar)
  - Screenshot da home (evidência)
FAIL_IF: site fora do ar / não carrega → inventário com confidence=LOW, nota explícita "site inacessível em {data}"
```

### B3: Nunca inventar

Regra igual ao Método A: **toda afirmação carrega a URL exata da página onde foi vista** (não só o domínio — o path específico: `/termos`, `/faq`, etc). Preço ou taxa sem fonte visível = não vai pro inventário.

### B4: Capabilities → "o que oferece"

Equivalente a "capabilities" do método A, mas em linguagem de produto: cada item é uma oferta/feature do site (ex: "vende gift cards de Steam", "aceita Pix", "garantia de 7 dias em contas").

Para cada item:
- Nome curto
- 1 frase
- Evidence — URL exata (não só domínio)
- Category: `catalogo | preco | garantia | pagamento | reputacao | risco`

### B5: Montar JSON + MD

JSON (`inventory.json`) — variante do schema original, mais enxuta pra sites:

```json
{
  "generatedAt": "{ISO-8601}",
  "subject": "{subject_slug}",
  "type": "site",
  "url": "{url}",
  "category": "{category em sources.tsv}",
  "tagline": "{1 frase do que é, direto da página}",
  "offerings": [
    { "name": "...", "evidence_url": "https://...", "category": "catalogo|preco|garantia|pagamento|reputacao|risco", "description": "..." }
  ],
  "pricing_visible": true,
  "trust_signals": ["..."],
  "risk_signals": ["..."],
  "unverified_claims": ["afirmações do próprio site que não têm confirmação externa"],
  "confidence": "HIGH | MEDIUM | LOW",
  "extraction_method": "live-site-visit",
  "visited_at": "{ISO-8601}",
  "skill_version": "1.0.0"
}
```

MD (`inventory.md`) — renderizar a partir de `templates/inventory-tmpl.md`, seção "capabilities" renomeada pra "offerings".

---

## Veto conditions

- Subject não existe em `sources.tsv` → HALT
- `type=repo` mas `sources/{subject}/` não existe e sync falhou → HALT
- `type=site` mas URL não carrega → inventário mínimo, confidence=LOW, nunca HALT (site fora do ar é um fato registrável)

## Confidence tagging

| Level | Critério (repo) | Critério (site) |
|-------|------|------|
| HIGH | Stack detectada, 5+ capabilities com evidence, README rico | Visitado ao vivo, 5+ offerings com URL exata, termos/FAQ lidos |
| MEDIUM | Stack detectada, 2–4 capabilities com evidence | Visitado ao vivo, 2–4 offerings, termos não encontrados |
| LOW | Stack inferida, <2 capabilities | Não visitado ao vivo (dado de segunda mão) ou site inacessível |

Um item com `status=unverified` em `sources.tsv` **nunca** pode virar inventário `confidence=HIGH` sem visita ao vivo primeiro — regra 1 do ecossistema (nada de achismo).

## Verificação final

- [ ] `_bench/_inventories/{subject}/inventory.json` existe e parseia
- [ ] `_bench/_inventories/{subject}/inventory.md` existe
- [ ] Toda entrada (`capability` ou `offering`) tem evidence path/URL real
- [ ] `generatedAt`/`visited_at` em ISO-8601
- [ ] Confidence declarado
- [ ] Nenhum placeholder `{...}` restou no output

---

_bench / inventory task / v1.1 — método A adaptado de os-bench (oalanicolas/OS, CC0), método B novo para subjects sem código_
