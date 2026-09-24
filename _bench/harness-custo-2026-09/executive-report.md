# Harness e custo do Infinitum — o que é, onde gasta, o que mudar (2026-09-24)

Pergunta do Pedro: o contexto de uma sessão nova está grande demais e queima tokens; o que o sistema é de fato, o que deveria ser, como ter respostas melhores e mais baratas melhorando a harness, o que os melhores fazem, e se Jev e Laya (os novos modelos "System One") servem ao ecossistema. Método: medição ao vivo (transcripts locais do Claude Code, banco do Core, código do MCP e dos hooks, spec) cruzada com pesquisa externa. Script de medição reproduzível em `measure-usage.py` nesta pasta.

## 1. Resumo

[FATO] Em 16 dias (09 a 24/09), as sessões abertas na raiz do Infinitum fizeram ~2.980 chamadas ao modelo e leram ~1,02 bilhão de tokens de entrada, o equivalente a ~US$ 568 a preço de lista da API (na assinatura isso vira cota de uso, não fatura, mas a proporção vale igual). 60% desse valor é releitura de cache, 27% é escrita de cache, 13% é output. O contexto médio por chamada foi de 343 mil tokens, e 74% de toda a entrada foi gasta em chamadas com mais de 300 mil tokens de contexto. Uma sessão nova já nasce com 88 a 111 mil tokens antes de qualquer trabalho, e esse prefixo relido a cada chamada responde por 28% da entrada. A parte do próprio Infinitum nesse boot (CLAUDE.md, whoami, get_context) é ~8 mil tokens, ~8% dele.

[INFERÊNCIA] O custo não vem do Core; vem de dois hábitos da harness: sessões que crescem até 500–700 mil tokens sem virar sessão nova, e um boot inflado por conectores, plugins e skills que não servem à maioria das sessões. Os dois também pioram a resposta, porque todo modelo degrada com contexto longo e com contexto irrelevante (Chroma, "context rot"). O Core é justamente a peça que torna barato recomeçar: `record_session` + sessão nova custa ~100 mil tokens por chamada em vez de 500 mil. Hoje ele não está sendo usado assim.

[FATO] O `get_context` viola o próprio contrato: a spec (§5) fixa ≤ ~2.000 tokens, e o critério de falsificação §14(c) diz que passar disso significa que o desenho falhou. Education dá ~3.700 tokens; Core dá ~5.000. Mais de 60% disso são textos de sessões.

## 2. O que o sistema é de fato × o que a spec diz que deveria ser

| Peça | Spec (DECIDED) | Medido hoje | Leitura |
|---|---|---|---|
| Core como estado multi-máquina, multi-modelo | "Um MCP, todos os modelos"; Mac, Codex, Gemini leem e escrevem | 57 sessões, **todas** de `claude-code@windows`; dia 13 (Mac) e dia 14 (teste do §14) abertos desde 13/09 | [INFERÊNCIA] Na prática é um diário de handoff entre sessões do Claude no Windows. Útil, mas a promessa central ainda não foi testada |
| `get_context` ponteiro antes de carga, ≤ 2k tokens | §5, §14(c) | 3,7k–5k tokens; sessões com média de 2.295 caracteres (resumo até 3.832, left_off até 2.246); 2 sessões de ecossistema de outro assunto em todo projeto | [FATO] Fora do contrato. O Core está virando depósito de prosa, contra a própria tabela de roteamento (§3 da constituição: prosa vive em markdown) |
| Sessão = uma sessão de trabalho | `record_session` ao fechar | Stop hook exige gravação a cada 8 turnos; Eidolon teve 13 registros em 23/09, quase todos checkpoints da mesma conversa | [INFERÊNCIA] O gate funciona (0 sessões perdidas), mas cada checkpoint vira linha nova e o `get_context` seguinte mostra 3 pedaços da mesma conversa, redundantes |
| Echo: captura → triagem sugerida → confirmação | §7, sugestão T1 por agente | 16 capturas, 15 em `inbox` desde 12–15/09, `suggested` vazio em todas | [FATO] A triagem nunca foi construída. Como `get_context` filtra capturas por `suggested.project`, **nenhuma captura aparece em nenhuma sessão**. O Echo hoje é um buraco negro |
| Uso/custo por sessão | §16: "v0 grava custo em session" | colunas `session.cost_usd` e `session.tokens` existem; 0 de 57 preenchidas | [FATO] Sem medida, D-30 (evals e ciclo de feedback) não tem matéria-prima para a própria harness |
| Tasks | abertas + claimed, máx 20 | 27 de 32 abertas; 4 são `[drift]` sem dono | [INFERÊNCIA] Tasks acumulam sem fechamento; ok por enquanto, vira ruído em ~1 mês |
| CLAUDE.md | constituição ~10 KB | 11,6 KB, 78 linhas | [FATO] Dentro do que a Anthropic recomenda (< 200 linhas); acima do que HumanLayer e o estudo da ETH sugerem (< 60 linhas, só o que carrega peso) |

## 3. Onde vai o custo (medido)

```
  sessão típica do Infinitum hoje
  ─────────────────────────────────────────────────────────────────────────►  chamadas
  boot 88–111k ─┬─ cresce a cada tool call ─────────────────────────── 500–720k
                │
  a CADA chamada o modelo relê tudo que está atrás (cache read, 1/10–1/20 do preço)

  input-side por faixa de contexto            custo equivalente (US$ 568, 16 dias)
  <150k      ██                     4%        cache read   ██████████████████  60%
  150–300k   ██████████            22%        cache write  ████████            27%
  300–500k   █████████████████     37%        output       ████                13%
  >500k      █████████████████     37%
                                              releitura do prefixo de boot ≈ 28% da entrada
```

O que compõe os ~100 mil tokens de boot [INFERÊNCIA, por inspeção do contexto desta sessão; confirmar com `/context` num `claude` interativo]: prompt-base e ferramentas nativas do app (fixo), lista de ~650 nomes de ferramentas MCP adiadas com prefixo UUID (Vercel sozinho passou de 37 para ~250 nomes nesta semana), ~150 skills com descrição (packs de vendas, finanças, marketing, design, engenharia, produto, brand-voice, obsidian, supabase, superpowers…), agentes de plugin com exemplos longos, instruções de ~10 servidores MCP, o hook do superpowers que injeta a skill inteira em toda sessão, e por fim CLAUDE.md + memória + whoami + get_context (~8k). O boot cresceu de 84k (09/09) para 111k (23/09) sem nenhuma mudança no Infinitum.

Cache write em 27% é alto. [INFERÊNCIA] Três causas visíveis: pausas maiores que o TTL do cache (1 h na assinatura), compactações, e troca de modelo no meio da sessão — várias sessões misturam Opus 5 e Sonnet 5, e cache é por modelo, então cada troca reescreve o contexto inteiro a 2× o preço de entrada.

## 4. O que os melhores fazem

| Quem | Prática | Relevância aqui |
|---|---|---|
| Anthropic — context engineering | Menor conjunto de tokens de alto sinal; recuperação *just-in-time* por identificadores leves (caminho, id); compactação e notas estruturadas para horizonte longo | É o §5 da spec. Falta aplicar ao conteúdo das sessões |
| Anthropic — harness para agentes longos | Sessão nova começa lendo um arquivo de progresso + git log; uma feature por sessão; lista de features em JSON (o modelo altera menos JSON que markdown); verificação ponta a ponta antes de seguir | O Core já é o "progress file". Falta o hábito "uma coisa por sessão" |
| Claude Code — custos | MCP adiado por padrão (só nomes entram); preferir CLI a MCP; desligar servidores não usados; `/clear` entre tarefas; instruções específicas de fluxo em skills, não no CLAUDE.md; subagentes para leitura volumosa; `/usage` com atribuição por skill/plugin/MCP; `/insights` | Tudo aplicável sem código |
| OpenAI — harness engineering | AGENTS.md de ~100 linhas como índice, não enciclopédia; docs versionados como fonte única; regra mecânica (lint, teste) em vez de regra em prosa; agentes de "jardinagem" periódica de docs e dívida | Confirma: gate > prosa (já fizemos no Stop hook) |
| HumanLayer — "skill issue" | CLAUDE.md < 60 linhas; instalar skills/MCP especulativamente piora; subagente como firewall de contexto; verificação silenciosa no sucesso, só erro volta | Nosso boot é o anti-padrão "instalar tudo" |
| ETH Zürich (138 repos, 5.694 PRs) | Arquivo de contexto gerado por LLM: −3% de sucesso, +20% de custo; escrito à mão: +4% de sucesso, +19% de custo; visão geral do repo e listagem de pastas não ajudam | Cada linha do CLAUDE.md precisa carregar peso |
| Manus | Taxa de acerto de KV-cache é a métrica nº 1; prefixo estável e só-append; entrada:saída ~100:1; sistema de arquivos como memória externa (observação grande vira arquivo, no contexto fica o ponteiro) | Nossa proporção é ~270:1; trocar modelo e mudar ferramentas no meio quebram o cache |
| Chroma — context rot | Os 18 modelos testados pioram com contexto maior; conteúdo parecido mas irrelevante atrapalha ativamente | Sessões de 500–700k pioram a resposta, não só o custo |

## 5. Jev e Laya — "System One"

**O que são.** [FATO] Modelos de *decisão*, não de texto: recebem um estado (texto) e perguntas tipadas e devolvem, numa passada só, uma escolha (`choice`), uma nota ordinal (`score`) ou uma probabilidade de sim/não (`boolean`/"noul"), com probabilidades calibradas. Não geram texto, então não inventam fora do esquema. O nome vem do "Sistema 1" (rápido, intuitivo) do Kahneman: a ideia é tirar do LLM caro as decisões repetitivas que cercam o trabalho dele.

| | Jev (TypeSafe AI) | Laya (Convai Innovations) |
|---|---|---|
| Forma | API hospedada; lançada em 15/09/2026 | Pesos abertos, Apache 2.0 (`convaiinnovations/laya`, `pip install laya`) |
| Preço | US$ 0,042 por milhão de tokens de entrada; saída grátis; US$ 5 de crédito inicial | Zero de API; você roda (GPU recomendada) |
| Latência | 70–500 ms ponta a ponta (independente: mediana 0,35 s vs 8,8 s do Fable 5.1) | ~33–40 ms por pergunta numa T4; ~7 ms em lote |
| Limites | 64k tokens por requisição (32k de estado); até 255 opções; 2–10 níveis de nota | 512–1.024 tokens; degrada acima de ~20 opções (0,425 no Banking77 com 77 rótulos) |
| Idiomas | Não documentado — português **[ABERTO]** | Checkpoint multilíngue (mmBERT, 322M) em 51 línguas; o inglês colapsa fora do alfabeto latino |
| Zero-shot | Funciona sem treino (61,4% num teste independente de roteamento RAG) | Base perto do acaso (0,362 vs 0,318 aleatório); precisa de fine-tuning (notebook de ~4 h em GPU grátis) |
| Onde roda | API própria, Vercel AI Gateway (`typesafe-ai/jev`, AI SDK `experimental_evaluate`) e **Cloudflare Workers AI** (`env.AI.run('typesafe/jev', …)`) | Seu servidor, local, air-gapped |
| Onde erra | Leitura literal, aritmética e contagem, datas, raciocínio em vários passos, instrução injetada no estado | Alta cardinalidade, línguas não cobertas (com confiança alta mesmo errando), tarefas sem fine-tuning |

Benchmarks são majoritariamente autodeclarados. Os independentes que existem: Every pôs Jev para achar 7 defeitos plantados em textos — achou 6, o Fable 5.1 achou 7, a um custo ~580× menor; LargitData, roteamento zero-shot: Jev 61,4%, Laya base 0%.

**Onde servem no Infinitum** [RECOMENDAÇÃO]. Importante: Jev e Laya **não reduzem o custo do Claude Code em si** — a harness do Claude Code é fechada e não dá para terceirizar as decisões internas dela. Eles servem para as decisões que *nós* fazemos em volta: as que hoje ou custam uma chamada de LLM, ou nem são feitas porque um LLM seria caro demais para isso.

```
  captura (celular, chat, sessão)
        │
        ▼
  Echo (Cloudflare Worker) ── env.AI.run('typesafe/jev') ──►  choice: projeto (14 slugs + "nenhum")
        │                                                     choice: vira task | decisão | nota | swipe | arquivo
        │                                                     score:  urgência 0–3
        ▼
  capture.suggested = {project, as, p}   ── p ≥ limiar ──► aparece no get_context daquele projeto
        │                                 ── p < limiar ──► fica para o Pedro no Atlas
        ▼
  Pedro confirma em um toque (T1, nunca vira decisão sozinho — §7)
```

1. **Triagem do Echo (maior valor, primeiro).** Fecha o buraco negro: hoje 15 capturas nunca aparecem em sessão nenhuma. O Echo já roda num Worker da Cloudflare, onde o Jev é um binding. Custo: frações de centavo por mês no volume atual. É exatamente a "sugestão T1" que a spec §7 desenhou e ninguém construiu. As 16 capturas existentes, rotuladas pelo Pedro, viram o primeiro conjunto de avaliação (e respondem o [ABERTO] do português).
2. **Juiz barato para evals (D-30).** Rubricas por `score`/`boolean`: aderência ao tom de voz no Creator, "tela tem exemplo de nicho?" no deck da mentoria, relevância de um item de swipe, categoria de um prompt no Eidolon. Contagem e medição continuam em código (Jev erra aritmética), o juízo vai para o Jev, e o LLM caro só entra quando a confiança é baixa.
3. **Gates em hooks** (depois). Um `PreToolUse` que pergunta "esta ação é irreversível?" antes de comandos destrutivos, alinhado às classes da D-31; ou um `UserPromptSubmit` que escolhe o projeto do prompt e injeta o brief sem o modelo precisar chamar `whoami` + `get_context`.
4. **Laya: não agora.** Só compensa com volume alto ou dado que não pode sair da máquina — o caso natural seria categorizar transações do Vault localmente, com fine-tuning no histórico do Pedro, quando o Vault voltar a ser usado.

## 6. Propostas, por retorno

```
  hoje (Pedro, sem código)        Core (código, dentro da spec)        spike com prazo (labs/)
  ────────────────────────        ─────────────────────────────        ───────────────────────
  A. boot 110k → ~50k        ──►  C. get_context ≤ 2k (§5)       ──►   F. Jev na triagem do Echo
  B. higiene de sessão            D. sessão com teto + checkpoint       G. Jev como juiz nos evals
                                  E. tokens/custo por sessão (D-30)
                                     + gate de orçamento de contexto
```

**A. Cortar o boot (Pedro, no app; estimativa −40 a −60k tokens por chamada).** Deixar ligados por padrão só `infinitum-core` e context7; ligar Vercel, Figma, Cloudflare, ClickUp, Notion, Drive, Calendar, Apify, Miro e Neon por sessão quando a sessão for sobre eles (Neon já é coberto pelas skills do repo e pela conexão direta). Desabilitar os packs de plugin que não são usados (vendas, finanças, marketing, design, engenharia, produto, brand-voice) e o superpowers (o hook dele injeta a skill inteira em toda sessão, e as skills de planejamento dele já foram descartadas). Medir antes e depois com `/context` e `/usage` num `claude` interativo. **[ABERTO]** Os packs não estão em `~/.claude/settings.json`; devem vir do painel de plugins do app.

**B. Higiene de sessão (Pedro + agentes; ataca os 74% da entrada gastos acima de 300k).** Uma sessão, um objetivo. Ao passar de ~250–300k de contexto: `record_session`, `/clear` e recomeçar pelo `get_context` — é para isso que o Core existe. Rede de segurança: `/autocompact 400k`, para nunca chegar a 700k. Não trocar de modelo no meio de uma sessão (cache é por modelo). Opus 5.5 como padrão (cache read a US$ 0,20/MTok contra US$ 0,50 do Opus 5 — como releitura é 60% do custo, só essa troca corta ~⅓ do total equivalente); Sonnet 5 ou `opusplan` para sessões mecânicas (edição de deck, scraping, cópia de arquivos).

**C. `get_context` dentro do contrato (código no `infinitum-core`; é conformidade com a §5, que já está DECIDED).** Última sessão do projeto com `left_off` inteiro; as duas anteriores em uma linha (data + ~160 caracteres); sessões de ecossistema fora do padrão, só as decisões de ecossistema por título; ferramentas novas `list_sessions(slug, n)` e `read_session(id)` para o corpo sob demanda; teste que falha se o JSON passar de ~8.000 caracteres.

**D. Sessão com teto e checkpoint (código).** `summary` ≤ 800 e `left_off` ≤ 600 caracteres, constantes nomeadas com o motivo (D-27); prosa longa vai para markdown no repo do projeto e a sessão guarda o ponteiro. Checkpoints da mesma conversa atualizam a mesma linha (chave = id da conversa do Claude Code, que o hook já lê do transcript) em vez de criar linha nova.

**E. Medir de verdade (código; fecha a task 681dc119 e dá chão à D-30).** O Stop hook já lê o transcript: somar `usage` e gravar `tokens` e `cost_usd` na sessão (as colunas existem e estão vazias). Mais um gate de orçamento: quando a última chamada passar de `INFINITUM_CONTEXT_SOFT_LIMIT` (padrão sugerido 300k), bloquear uma vez pedindo `record_session` e sugerindo `/clear` ao Pedro. `measure-usage.py` vira relatório semanal (e um card no Atlas): boot médio, % da entrada acima de 300k, custo por sessão.

**F. Spike: Jev na triagem do Echo (`labs/`, prazo de uma semana).** Rotular as 16 capturas; rodar Jev pelo binding da Cloudflare; medir acerto de projeto e de destino, e português. Se acertar ≥ 80% com confiança calibrada, entra no Echo com limiar; se não, fica registrado e descartado.

**G. Spike: Jev como juiz** (depois de F), começando pelo deck da mentoria (o `audit-deck.py` já mede o mecânico; o Jev julga o que é juízo).

Classes (D-31): A e B são do Pedro (configuração do app e hábito). C, D e E são código em repo de escopo decidido, mas mudam o contrato do MCP que Codex e Gemini também leem — proponho e aguardo o sim. F e G são experimentos em `labs/` com task e prazo — faz e relata depois do sim para o custo (Jev tem US$ 5 de crédito grátis; custo recorrente previsto ≈ zero).

## 7. [ABERTO]

- Jev em português: não documentado; o spike F responde.
- Composição exata do boot: só `/context` interativo mostra a quebra por categoria; a estimativa acima é por inspeção.
- Se o Pedro está em assinatura (cota) ou API (fatura): muda a urgência, não a ordem das propostas.
- CLAUDE.md abaixo de 60 linhas: a evidência (ETH, HumanLayer) sugere ganho, mas o arquivo atual já está dentro da recomendação da Anthropic e a D-28 o fixou; só vale reabrir com um eval antes/depois.

## Fontes

- Anthropic — [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents); [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents); [Advanced tool use / tool search](https://www.anthropic.com/engineering/advanced-tool-use)
- Claude Code — [Manage costs effectively](https://code.claude.com/docs/en/costs); [Model configuration](https://code.claude.com/docs/en/model-config); [MCP](https://code.claude.com/docs/en/mcp)
- OpenAI — [Harness engineering](https://openai.com/index/harness-engineering/) (lido via [resumo de Alex Lavaee](https://alexlavaee.me/blog/openai-agent-first-codebase-learnings/); o original bloqueou a leitura automática)
- HumanLayer — [Skill issue: harness engineering for coding agents](https://www.humanlayer.dev/blog/skill-issue-harness-engineering-for-coding-agents)
- ETH Zürich sobre AGENTS.md — [InfoQ](https://infoq.com/news/2026/03/agents-context-file-value-review/); [MarkTechPost](https://www.marktechpost.com/2026/02/25/new-eth-zurich-study-proves-your-ai-coding-agents-are-failing-because-your-agents-md-files-are-too-detailed/)
- Manus — [Context engineering for AI agents](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus)
- Chroma — [Context rot](https://www.trychroma.com/research/context-rot)
- Jev — [Vercel AI Gateway: Jev](https://vercel.com/ai-gateway/models/jev); [guia Jev + AI SDK](https://vercel.com/kb/guide/typesafe-jev-and-ai-sdk); [Cloudflare Workers AI: Jev](https://developers.cloudflare.com/ai/models/typesafe/jev/); [Firecrawl: What is Jev](https://www.firecrawl.dev/blog/what-is-jev)
- Laya — [AI Weekly: Convai ships Laya](https://aiweekly.co/alerts/convai-ships-laya-a-421m-modernbert-decision-model-apache-20); [eesel: Laya AI](https://www.eesel.ai/blog/laya-ai); [DEV: Jev vs Laya](https://dev.to/jamilxt/jev-vs-laya-the-same-ai-idea-one-closed-and-one-open-3c6e); [tomrochette: Laya](https://tomrochette.com/agents/hybrid-execution/laya/)
- Interno — `FOUNDATION-SPEC-v0.1.md` §5, §7, §14, §16; `systems/infinitum-core/mcp/src/tools.js`; `hooks/session-gate.js`; `_bench/ai-harness-4-eixos/executive-report.md` (o eixo "mecanismos"; este relatório é o eixo "economia")
