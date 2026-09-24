#!/usr/bin/env python3
"""Mede o uso de tokens das sessões do Claude Code a partir dos transcripts locais.

Uso:
  python measure-usage.py <pasta-de-transcripts> [--since AAAA-MM-DD]

A pasta é ~/.claude/projects/<projeto-codificado> (ex.: C--Users-kadil-Documents-Projects-Infinitum).
Cada .jsonl é uma sessão; cada resposta do modelo traz `usage` com input, cache read,
cache write e output. Mensagens repetidas (mesmo message.id em forks) contam uma vez.

O que sai:
  - por sessão: chamadas, contexto no boot (1ª chamada), contexto máximo, primeiro prompt
  - total: tokens por tipo, % do input gasto relendo o prefixo de boot, % em contextos grandes
  - custo equivalente em API a preço de lista (assinatura não paga por token; serve como régua)

PRICES: US$/MTok (input, cache read, cache write 1h, output), preço de lista da API em
2026-09 (skill claude-api). Cache write de 1h = 2x input. Atualize aqui se mudar.
"""
import argparse, collections, glob, json, os, sys

PRICES = {
    'claude-opus-5-5': (4.0, 0.20, 8.0, 20.0),
    'claude-opus-5': (5.0, 0.50, 10.0, 25.0),
    'claude-sonnet-5': (2.0, 0.20, 4.0, 10.0),
    'claude-haiku-4-5': (1.0, 0.10, 2.0, 5.0),
}
BANDS = [(150_000, '<150k'), (300_000, '150-300k'), (500_000, '300-500k'), (float('inf'), '>500k')]


def band(ctx):
    for limit, name in BANDS:
        if ctx < limit:
            return name


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('folder')
    ap.add_argument('--since', default='')
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding='utf-8')

    seen = set()
    sessions = []
    tot = collections.Counter()
    by_band = collections.Counter()
    cost = collections.defaultdict(float)
    boot_reads = 0
    for f in sorted(glob.glob(os.path.join(a.folder, '*.jsonl'))):
        s = {'file': os.path.basename(f), 'start': None, 'calls': 0, 'boot': None, 'max': 0, 'prompt': '', 'models': set()}
        for line in open(f, encoding='utf-8', errors='ignore'):
            try:
                d = json.loads(line)
            except ValueError:
                continue
            s['start'] = s['start'] or d.get('timestamp')
            if d.get('type') == 'user' and not s['prompt']:
                c = (d.get('message') or {}).get('content')
                if isinstance(c, str) and not c.startswith('<'):
                    s['prompt'] = c[:60].replace('\n', ' ')
            m = d.get('message') or {}
            if d.get('type') != 'assistant' or not isinstance(m, dict) or not m.get('usage'):
                continue
            if m.get('id') in seen:
                continue
            seen.add(m.get('id'))
            u = m['usage']
            i, r, w, o = (u.get(k, 0) for k in ('input_tokens', 'cache_read_input_tokens', 'cache_creation_input_tokens', 'output_tokens'))
            ctx = i + r + w
            if s['boot'] is None:
                s['boot'] = ctx
            s['calls'] += 1
            s['max'] = max(s['max'], ctx)
            s['models'].add(m.get('model'))
            tot.update(input=i, cache_read=r, cache_write=w, output=o, calls=1)
            by_band[band(ctx)] += ctx
            boot_reads += min(s['boot'], ctx)
            p = PRICES.get(m.get('model'))
            if p:
                cost['input'] += i * p[0] / 1e6
                cost['cache_read'] += r * p[1] / 1e6
                cost['cache_write'] += w * p[2] / 1e6
                cost['output'] += o * p[3] / 1e6
        if s['calls'] and (s['start'] or '') >= a.since:
            sessions.append(s)

    print(f"{'início':10} {'chamadas':>8} {'boot':>8} {'máx':>8}  modelos | primeiro prompt")
    for s in sorted(sessions, key=lambda x: x['start'] or ''):
        mods = ','.join(sorted(x for x in s['models'] if x and x != '<synthetic>'))
        print(f"{(s['start'] or '?')[:10]:10} {s['calls']:8} {s['boot']:8} {s['max']:8}  {mods[:28]} | {s['prompt']}")
    input_side = tot['input'] + tot['cache_read'] + tot['cache_write']
    if not input_side:
        return
    print()
    print(f"chamadas: {tot['calls']}  input-side: {input_side:,}  output: {tot['output']:,}")
    print(f"contexto médio por chamada: {input_side / tot['calls']:,.0f}")
    print(f"relendo o prefixo de boot: {100 * boot_reads / input_side:.1f}% do input-side")
    for _, name in BANDS:
        print(f"  input em chamadas com contexto {name}: {100 * by_band[name] / input_side:.1f}%")
    total = sum(cost.values())
    print(f"custo equivalente em API (lista): US$ {total:,.2f}  " + '  '.join(f"{k} {100 * v / total:.0f}%" for k, v in cost.items()))


if __name__ == '__main__':
    main()
