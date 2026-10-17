# Otimização de custo, qualidade e eficiência: o que já se sabe (2026-10-06)

Ponto de partida para uma sessão de análise (Opus 5.5, esforço médio). Este documento reúne os dados levantados na conversa 6df59b8f (Windows) ao fechar «F0 cortar o boot do Claude no app e medir antes e depois» (4b4e1aaa). **Nada aqui foi implementado.** A sessão de análise não implementa; entrega um relatório priorizado.

Termo novo: **eco** = uma tool devolver de volta o texto que o próprio chamador acabou de enviar. Exemplo: `update_task` com `outcome` longo responde repetindo esse `outcome`.

## 1. Boot medido

Fonte: 1ª chamada do transcript e `systems/infinitum-benchmark/_bench/harness-custo-2026-09/measure-usage.py`.

| medição | boot (tokens) |
|---|---|
| 2026-09-27, sessão e0ecb2ce | 84.355 |
| 2026-10-05, 6 sessões (antes do corte dos conectores) | 74.647 a 77.427 |
| 2026-10-06, sessão 6df59b8f (Sonnet 5.5) | 69.389 (input 2 + cache write 25.091 + cache read 44.296) |

Queda de 14.966 tokens (-17,7%) contra 27/09. Ressalvas: a sessão nova rodou em Sonnet, e o boot já inclui o brief do hook (~2k) e as preferências (~1 a 2k).

Quebra do `/context` do Pedro (sessão em andamento, janela de 400k): Messages 41,7k (10,4%), System tools 21,4k (5,4%), MCP tools 19k (4,8%), Skills 9,8k (2,4%). Estimativa por diferença: os ~19k restantes do boot são prompt de sistema, `CLAUDE.md` com o `AGENTS.md` importado, memória, ambiente e brief. O `/context` não separa essas partes; **medir cada uma é item da análise**.

Configuração já aplicada: conectores ClickUp, Cloudflare, Google Calendar, Google Drive, Neon, Notion, Supabase e Vercel desligados (ficam infinitum-core, context7, Claude Docs, visualize, scheduled-tasks); plugins productivity e supabase off; 33 skills de marketing em `~/.claude/skills/_disabled`; `cleanupPeriodDays` 90; `autoCompactWindow` 400000. Opus 5.5 como padrão **não** foi aplicado (escolha do Pedro no app).

## 2. Uso agregado (measure-usage.py, 2026-10-05 e 06, esta pasta de projeto)

- 2.333 chamadas; input-side 476.031.066 tokens; output 2.245.217.
- Contexto médio por chamada: 204.042. Máximo de sessão: 307.589.
- Reler o prefixo de boot: 39,9% do input-side (é cache read, barato).
- Input por faixa de contexto: <150k 14,4%; 150–300k 66,0%; 300–500k 19,6%; >500k 0%.
- Custo equivalente em API a preço de lista: US$ 209,86 — cache read 44%, cache write 35%, output 21%. A assinatura não cobra por token; é só régua.
- Conta de cabeça (não medida): cortar 10k do boot economiza ~US$ 5, cerca de 2% do total, porque é cache read.

## 3. Tamanho das respostas do MCP `infinitum-core`

Medido nos transcripts de `~/.claude/projects/C--Users-kadil-Documents-Projects-Infinitum-systems-infinitum-core/` modificados desde ~2026-10-04: tamanho em caracteres do `tool_result` de cada tool (tokens ≈ caracteres ÷ 3,5). Total ≈ 1,3 milhão de caracteres (~370k tokens).

| tool | chamadas | total (car.) | média | máximo |
|---|---|---|---|---|
| list_tasks | 48 | 489.864 | 10.205 | 49.061 |
| read_task | 114 | 263.037 | 2.307 | 20.605 |
| checkpoint | 139 | 157.566 | 1.133 | 14.283 |
| update_task | 188 | 105.452 | 560 | 2.855 |
| get_context | 8 | 79.865 | 9.983 | 15.763 |
| read_decision | 9 | 58.918 | 6.546 | 17.174 |
| read_story | 11 | 41.803 | 3.800 | 6.899 |
| read_session | 16 | 30.259 | 1.891 | 4.561 |
| list_projects | 4 | 27.091 | 6.772 | 8.041 |
| create_task | 95 | 26.966 | 283 | 311 |
| whoami | 21 | 26.242 | 1.249 | 1.611 |
| claim_task | 55 | 21.031 | 382 | 1.960 |

Os quatro primeiros (list_tasks, read_task, checkpoint, update_task) são ~1 milhão dos 1,3 milhão de caracteres.

Hipóteses de causa (a confirmar, não verificadas na leitura do código):
1. `list_tasks` sem limite prático nem formato compacto: todos os campos, `next_action` inteiro (nesta sessão despejou 100 tasks).
2. Eco nas escritas (`update_task`, possivelmente `checkpoint`; o máximo de 14k no checkpoint pede explicação).
3. `read_task` devolve body, outcome, links e lista de sessões mesmo quando só se precisa de `done_when` e `next_action`.
4. Sequências que poderiam ser uma chamada: `claim_task` seguido de `read_task`; vários `read_task` seguidos.
5. `get_context` chamado 8 vezes apesar de o hook já injetar o brief no início.

Efeito esperado: contexto mais limpo, menos latência, menos chamadas, possível ganho de qualidade em sessão longa. Em dinheiro o efeito é pequeno (leitura de cache).

## 4. Script usado na medição do item 3

```python
import json,glob,collections,os
names={}; size=collections.defaultdict(list)
for f in glob.glob('*.jsonl'):          # dentro da pasta de transcripts do projeto
    if os.path.getmtime(f)<1759600000: continue
    for l in open(f,encoding='utf8'):
        try: d=json.loads(l)
        except: continue
        c=(d.get('message') or {}).get('content')
        if not isinstance(c,list): continue
        for b in c:
            if b.get('type')=='tool_use' and b['name'].startswith('mcp__infinitum-core__'):
                names[b['id']]=b['name'].split('__')[-1]
            if b.get('type')=='tool_result' and b.get('tool_use_id') in names:
                x=b.get('content')
                if isinstance(x,list): x=''.join(i.get('text','') for i in x if isinstance(i,dict))
                size[names[b['tool_use_id']]].append(len(str(x)))
```

## 5. O que a análise deve entregar

Relatório em `docs/` (este mesmo diretório), sem implementar:
1. **Desperdício por causa**, com números dos transcripts: respostas grandes ou com eco; leituras repetidas do mesmo arquivo ou task; chamadas que poderiam ser uma; sessões acima de ~250k de contexto e o motivo.
2. **Contexto × qualidade**: retrabalho, correções do Pedro (cadernos de feedback em `Behmerli/Contexts/pedro-priori/feedback/`), gates disparados e falhas aparecem mais em sessões longas? Usar o modelo e esforço gravados por turno.
3. **Modelo e esforço por tipo de task**, ligando com a task «Escrever o guia de modelo e esforço por tipo de trabalho (Claude e Codex)» (019a37c3) e com `docs/model-router-handbook-v1-2026-10-01.md`.
4. **Boot por componente**: `AGENTS.md`, `CLAUDE.md`, memória, brief, preferências, skills, MCP tools (cada um em tokens).
5. **Contrato novo proposto para o MCP** (compacto por padrão, sem eco, `fields` no `read_task`, `claim_task` com o essencial, leitura em lote), com compatibilidade para Codex e Mac.
6. **Lista priorizada por ganho e esforço**, cada item com medição de antes, de depois e critério de sucesso. Dizer o que é medido e o que é estimativa.

Limites: autocompact fica em 400k salvo evidência; mudar o padrão de modelo é decisão do Pedro. Implementar vira tasks próprias depois da revisão do relatório.
