# AGENTS.md e CLAUDE.md — o que funciona, como carregam e o modelo do Infinitum (2026-10-20)

Pergunta do Pedro: o AGENTS.md é o coração que comanda os projetos e os arquivos de instrução do sistema estão ruins; quais são as melhores práticas, os melhores modelos e as fontes confiáveis para estruturar AGENTS.md, CLAUDE.md e afins, e como aplicar isso ao Infinitum, começando pelo Atlas. Task «Pesquisar boas práticas de AGENTS.md/CLAUDE.md e reescrever os do Atlas» (dca32726).

## O que tem nesta pasta

| Para | Abra |
|---|---|
| a conclusão e o modelo, em 5 minutos | este README |
| cada fonte: o que é, o que diz, com os números, e o grau de confiança | [referencias.md](referencias.md) |
| 32 arquivos reais de 31 repositórios grandes, classificados em 11 padrões, com o que copiar e o que evitar, e o Atlas antes e depois | [exemplos/README.md](exemplos/README.md) |
| os arquivos originais, sem alteração (os de licença MIT ou Apache) | [exemplos/originais/](exemplos/originais/) |
| o passo a passo para escrever ou revisar um AGENTS.md, com template | `playbooks/agents-md.md` na raiz do Infinitum |
| o resultado aplicado | `systems/infinitum-atlas/AGENTS.md` |

## 1. Resumo

[FATO] A evidência medida é mais modesta que o hype. O estudo da ETH Zurich (arXiv 2602.11988, v3 de 29/09/2026) mostra que arquivos de contexto, em média, não aumentam a taxa de sucesso e encarecem a inferência em mais de 20%; os gerados por LLM pioram um pouco (−2 a −3 pontos) e os escritos à mão ajudam pouco (+4). Outro estudo (Lulla et al., arXiv 2601.20404) mede o lado da eficiência: com AGENTS.md o tempo mediano caiu 28,6% e os tokens de saída 16,6%. Os dois concordam no que importa: o que o agente segue bem são instruções específicas e não deriváveis do código; visão geral do repositório não ajuda.

[FATO] As instruções desses arquivos são seguidas (ETH), mas a obediência cai ao longo da sessão, não com o tamanho ou a posição da instrução no arquivo (arXiv 2605.10039, 1.650 sessões de Claude Code). O ruído é o inimigo: o próprio Claude Code envolve o CLAUDE.md num aviso de que "pode não ser relevante", e quanto mais linhas não universais, mais o modelo ignora todas.

[RECOMENDAÇÃO] O modelo do Infinitum fica assim: **um AGENTS.md por repositório como fonte única**, curto (alvo ≤ 60 linhas no repo-filho), só com o que o agente não descobre lendo o código: comandos verificados, onde mexer para cada tipo de mudança, fronteiras em três níveis (sempre, pergunte antes, nunca), armadilhas reais e o que conta como pronto. O CLAUDE.md do repo vira só `@AGENTS.md`. Regra que precisa valer sempre vira mecanismo (hook, gate, lint, teste), não frase. Estado nunca entra (já é a R-04).

[FATO] O Atlas estava quebrado no ponto mais básico: as regras próprias dele moravam só no CLAUDE.md, que Codex e Gemini não leem. Para eles, o Atlas não tinha regra nenhuma além do bloco do Next. O CLAUDE.md ainda apontava a skill do banco num caminho que não existe (`../.claude/skills/infinitum-core-db/`), mandava chamar `whoami` antes do `get_context` (o MCP diz o contrário quando o brief já veio) e carregava estado ("projeto próprio desde 2026-10-03"). A reescrita está na seção 6.

## 2. Como os arquivos carregam no Infinitum (medido nesta máquina)

```
  sessão aberta em systems/infinitum-atlas/
  ────────────────────────────────────────────────────────────────────────────────────────
  Claude Code 2.1.282 (agents-md@builtin = claude-md-and-agents-md em ~/.claude/settings.json)
    raiz:  CLAUDE.md ──@AGENTS.md──►  AGENTS.md (constituição, 12,9 KB)
    atlas: CLAUDE.md ──@AGENTS.md──►  AGENTS.md (do repo)        ◄─ o plugin não lê o mesmo arquivo duas vezes
    + hook session.start: brief do Core + preferências do Pedro
  Codex (project root = raiz do Infinitum, task 45f04188)
    raiz AGENTS.md  +  atlas AGENTS.md, concatenados raiz → pasta, teto 32 KiB (project_doc_max_bytes)
    CLAUDE.md: nunca lido
  Gemini CLI (~/.gemini/settings.json sem contextFileName)
    lê só GEMINI.md: raiz tem GEMINI.md ──@AGENTS.md; atlas não tem GEMINI.md
```

[FATO] Claude Code lê `AGENTS.md` direto desde a 2.1.277, mas por padrão só quando não há `CLAUDE.md` na pasta ou acima; como a raiz tem `CLAUDE.md`, sem a opção `claude-md-and-agents-md` (ligada nesta máquina) o AGENTS.md do repo só entraria pelo import. O import `@AGENTS.md` dentro do CLAUDE.md funciona em qualquer configuração e nunca duplica (docs de memória do Claude Code). Por isso o padrão seguro é CLAUDE.md = `@AGENTS.md`, que é também o que o `create-next-app` e o `next dev` geram.

[FATO] O Next 16 mantém um bloco gerenciado entre `<!-- BEGIN:nextjs-agent-rules -->` e `<!-- END:nextjs-agent-rules -->` e o `next dev` o reescreve se sumir (`node_modules/next/dist/server/lib/generate-agent-files.js`). Ele só substitui o que está entre os marcadores; o resto do arquivo é nosso.

[FATO] Codex junta raiz + repo até 32 KiB. A raiz tem 12,9 KB; sobra espaço, mas um AGENTS.md de repo-filho longo pode ser cortado sem aviso.

[INFERÊNCIA] Gemini numa sessão aberta dentro do Atlas provavelmente não recebe as regras do Atlas (não há GEMINI.md lá e `contextFileName` não inclui AGENTS.md). Não verifiquei ao vivo.

## 3. O que a evidência diz

| Fonte | Tipo | Achado que muda o que escrevemos |
|---|---|---|
| ETH Zurich, Gloaguen et al., arXiv 2602.11988 (v3, 2026-09-29) | estudo controlado, SWE-bench + repos com arquivo real | sucesso não sobe em média; custo +20%; instruções são seguidas; visão geral do repo não ajuda; útil para "práticas não padrão" |
| Lulla et al., arXiv 2601.20404 (ICSE JAWs 2026) | 124 PRs pareados, Codex e Claude Code | −28,6% tempo mediano, −16,6% tokens de saída; não mede acerto |
| Khatri, arXiv 2607.27250 (2026-07) | ablação, 288 execuções, Claude Code e Codex | nenhum efeito mensurável em acerto (limite de ±10–15 pp); falhas são de implementação, não de contexto ausente |
| arXiv 2605.10039 (2026-05) | 1.650 sessões de Claude Code, desenho fatorial | tamanho, posição, arquitetura do arquivo e contradição vizinha: sem efeito detectável; obediência cai ~5,6% a cada função gerada na sessão |
| Agent READMEs, arXiv 2511.12884 | 2.303 arquivos de 1.925 repos | 76% falam de teste, 68% de arquitetura; só 15% de segurança; arquivos mudam como config, por pequenas adições |
| GitHub, "lessons from over 2,500 repositories" | análise de repos | falha por vagueza; comandos com flags cedo; exemplo real vale mais que prosa; fronteiras em três níveis; "never commit secrets" é a mais útil |
| Vercel, "AGENTS.md outperforms skills" (2026-01) | eval própria, Next.js 16 | índice comprimido de docs (8 KB) no AGENTS.md: 100%; skill: 53% sem instrução, 79% com; skill não foi chamada em 56% dos casos |
| Claude Code docs: memória e best practices | oficial Anthropic | < 200 linhas; "removê-la faria Claude errar?"; o que deve valer sempre é hook, não instrução; ênfase (IMPORTANT) só numa linha; procedimento vai para skill; regra de parte do código vai para `.claude/rules/` com `paths` |
| Codex docs (agents-md) | oficial OpenAI | raiz → pasta, uma por pasta, override, 32 KiB; lint e formato ficam no CI |
| agents.md (Agentic AI Foundation / Linux Foundation) | padrão aberto | sem campo obrigatório; o mais próximo do arquivo editado vence; o pedido no chat vence tudo |
| HumanLayer, "Writing a good CLAUDE.md" | prática | ~150–200 instruções é o teto dos modelos de fronteira e o system prompt já gasta ~50; raiz deles < 60 linhas; WHY/WHAT/HOW; ponteiro em vez de cópia; não use LLM como linter; não gere com `/init` |
| Addy Osmani, "Stop using /init for AGENTS.md" | prática, cruza os estudos | o arquivo é a "lista viva dos cheiros do código que você ainda não consertou"; o filtro é "o agente acharia isso lendo o código?"; mencionar uma tecnologia ancora o modelo nela; corrija a causa antes de escrever a regra |
| Augment, "Your agent's context is a junk drawer" | prática | cada linha disputa atenção; manter só o que é baseado em falha, imposto por ferramenta, que registra decisão ou que dispara em situação clara |
| Repos grandes: Airflow (251 linhas), Vercel AI SDK (324), Cloudflare workers-sdk (157), Biome (88), VS Code (5, aponta para outro arquivo), Next.js (longo, hub de skills) | arquivos reais | os bons abrem por comandos e um mapa "quero X → mexo em Y"; fecham com fronteiras; o Biome põe um portão de implementação e revisão final; Cloudflare diz "prefira a configuração autoritativa a copiar detalhe aqui" |
| Fóruns (HN sobre o estudo da ETH, X/Boris Cherny, blogs e comentários) | anedota | o time do Claude Code mantém o CLAUDE.md em git e o atualiza na revisão de PR; o pessoal dele tem 2 linhas; quando inchar, apague e recomece; regra condicional e workflow longo em arquivo de memória raramente funcionam |

[INFERÊNCIA] As fontes não se contradizem tanto quanto parece: os estudos negativos medem arquivos inchados ou gerados em repos já bem documentados; os positivos medem arquivos focados. O que se mantém em todas é a mesma regra: o arquivo vale pelo que o agente não acharia sozinho e pelo que impede um erro concreto.

## 4. O modelo para um repo-filho do Infinitum

Ordem, conteúdo e o teste de cada seção. Seção vazia some.

```
  AGENTS.md (repo-filho, alvo ≤ 60 linhas)
  ├─ 1 o que é, em 2 linhas + "a constituição ../../AGENTS.md vale e vence"   ← sem repetir regra da raiz
  ├─ 2 antes de começar: slug do Core, o que ler antes de cada tipo de mudança (ponteiros que existem)
  ├─ 3 comandos: tabela "para / rode / nota", todos rodados ao vivo antes de entrar
  ├─ 4 onde mexer: tabela "quero → lugar" só para o que não é óbvio pela árvore
  ├─ 5 fronteiras: sempre · pergunte antes · nunca (cada "nunca" com o porquê em meia linha)
  ├─ 6 pronto é: a verificação deste repo (testes + o que se olha ao vivo)
  └─ 7 blocos gerenciados por ferramenta (Next etc.) intactos, no fim
  CLAUDE.md = @AGENTS.md   (nada mais; regra só do Claude vai para hook, mod ou .claude/rules/)
```

Critérios para cada linha, em ordem:

1. **Não derivável.** Se o agente acha lendo `package.json`, a árvore ou o código, sai. Stack, lista de pastas e descrição de módulo saem (a ETH mostrou que visão geral não ajuda).
2. **Baseada em falha ou em risco.** Entra o que já deu errado numa sessão, numa revisão ou num commit de fix, e o que é caro ou irreversível (deploy, dado real, cópia vendorada).
3. **Verificada.** Todo comando foi rodado; todo caminho existe. Ponteiro quebrado é pior que nenhum.
4. **Ponteiro, não cópia.** Spec, design system, skill e playbook ficam onde estão; o arquivo diz quando ler.
5. **Mecanismo antes de frase.** Se dá para impor (tsc, ESLint, teste, hook, gate do Core), impõe e o arquivo só cita o comando. Isso já é a ordem da `change-the-harness`: contrato > gatilho > medida > playbook.
6. **Sem estado.** Data, próximo passo e "desde quando" ficam no Core (R-04).
7. **Uma ênfase no máximo.** Se tudo é IMPORTANTE, nada é.

## 5. Diagnóstico dos arquivos do Infinitum hoje

| Arquivo | Linhas | Problema | Ação |
|---|---|---|---|
| raiz `AGENTS.md` | 98 | denso mas dentro do teto da própria R-21 (≤ 100) e das docs (< 200); mistura regra, fato e mapa; parte das regras é "só playbook" | fora do escopo desta task; candidato a uma passada com o filtro da seção 4 (proposta à parte, é "propõe antes") |
| `infinitum-atlas/CLAUDE.md` | 9 | regras do repo num arquivo que Codex e Gemini não leem; ponteiro da skill quebrado; `whoami` contra a instrução do MCP; estado ("desde 2026-10-03"); parágrafo denso | reescrito (seção 6) |
| `infinitum-atlas/AGENTS.md` | 9 | só o bloco do Next | reescrito (seção 6) |
| `infinitum-identity/CLAUDE.md` e os outros repos-filhos com só CLAUDE.md (prism, research, transcriptum, education, mantic, v-infinitum) | 3–136 | mesmo defeito do Atlas: Codex e Gemini não veem; vários repetem `whoami` | aplicar o modelo, um repo por vez |
| `infinitum-core/AGENTS.md` | 7 | já no formato certo de fonte única; ainda em parágrafo denso | aplicar o modelo |
| Gemini sem `contextFileName` | — | provavelmente não lê AGENTS.md de repo-filho | verificar ao vivo; se confirmar, `contextFileName: ["AGENTS.md", "GEMINI.md"]` via `machine/manifest.json` |

## 6. Aplicação no Atlas

[FATO] Antes: Claude via 9 linhas de regra num parágrafo; Codex e Gemini viam só o bloco do Next. Depois: um `AGENTS.md` de ~55 linhas com comandos rodados ao vivo em 2026-10-20 (`npx tsc --noEmit` limpo, `npm run check:core` ok em rollback, `npm run e2e`), mapa "quero → lugar", fronteiras em três níveis tiradas do código e dos fixes do repo (cópias vendoradas, erro como `WriteResult`, `-pooler`, push que publica na Vercel) e o "pronto é" do Atlas; `CLAUDE.md` = `@AGENTS.md`.

Predição (formato da `change-the-harness`): nas próximas 10 sessões no Atlas, zero edições em `packages/ui/` ou `packages/core-domain/`, zero leituras do caminho quebrado da skill e zero chamadas a `whoami` com brief presente; uma sessão de Codex no Atlas consegue dizer os comandos de verificação sem abrir o `package.json`. Como medir: transcripts das sessões (`list_sessions` do projeto) e um teste com Codex perguntando "resuma suas instruções". Desfazer: reverter o commit do Atlas.

## 7. Próximos passos

- Pedro aprova o diff do Atlas (editar AGENTS.md/CLAUDE.md é "propõe antes", D-31).
- Catalogar `playbooks/agents-md.md`: entrar na lista de playbooks do AGENTS.md da raiz e em `lint.playbook_catalog` da `harness.config.json` (o harness-lint avisa `playbook-uncataloged`); as duas são edição da harness, então vão como proposta.
- Aplicar o modelo nos outros repos-filhos, um por sessão, com a mesma verificação de comandos.
- Verificar o Gemini dentro de um repo-filho e, se confirmar, ajustar o `contextFileName` pelo manifesto.
- Passada na raiz com o filtro da seção 4, como proposta medida.
- [ABERTO] Um lint que confira ponteiros e comandos dos AGENTS.md de repo-filho (caminho existe, script existe no `package.json`) transformaria o critério 3 em mecanismo.

## 8. Método

Leitura das docs oficiais (agents.md, Claude Code memória e best practices, Codex agents-md), de cinco estudos no arXiv, de três guias de prática muito citados e de 32 arquivos reais de 31 repositórios grandes, procurados entre 34 candidatos e baixados pelo `gh` com commit e licença (lista e análise em `exemplos/`). Fóruns (Reddit, HN, X) entraram só por cobertura secundária: as buscas não trouxeram as threads originais, então o que veio delas está marcado como anedota. Do lado do Infinitum: configuração real desta máquina (`~/.claude/settings.json`, `~/.codex/config.toml`, `~/.gemini/settings.json`, versão do Claude Code), o gerador do bloco do Next em `node_modules`, e os comandos do Atlas rodados ao vivo. Não testei Gemini nem Codex numa sessão real dentro do Atlas.

## 9. Fontes

- agents.md — https://agents.md/
- Claude Code, memória (CLAUDE.md, AGENTS.md, imports, rules) — https://code.claude.com/docs/en/memory
- Claude Code, best practices — https://code.claude.com/docs/en/best-practices
- Codex, AGENTS.md — https://learn.chatgpt.com/docs/agent-configuration/agents-md
- Gloaguen et al., Evaluating AGENTS.md — https://arxiv.org/abs/2602.11988
- Lulla et al., On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents — https://arxiv.org/abs/2601.20404
- Khatri, Do Context Files Help Coding Agents? — https://arxiv.org/abs/2607.27250
- Instruction Adherence in Coding Agent Configuration Files — https://arxiv.org/abs/2605.10039
- Agent READMEs: An Empirical Study of Context Files — https://arxiv.org/abs/2511.12884
- GitHub Blog, How to write a great agents.md — https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/
- Vercel, AGENTS.md outperforms skills in our agent evals — https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals
- HumanLayer, Writing a good CLAUDE.md — https://www.humanlayer.dev/blog/writing-a-good-claude-md
- Addy Osmani, Stop using /init for AGENTS.md — https://addyosmani.com/blog/agents-md/
- Augment, Your agent's context is a junk drawer — https://www.augmentcode.com/blog/your-agents-context-is-a-junk-drawer
- Daniel Vaughan, What the ETH Zurich paper gets wrong (and right) — https://codex.danielvaughan.com/2026/04/13/what-eth-zurich-paper-gets-wrong-right-about-agents-md/
- Cobertura de Boris Cherny (InfoQ) — https://infoq.com/news/2026/01/claude-code-creator-workflow/
- Arquivos reais: https://github.com/apache/airflow/blob/main/AGENTS.md · https://github.com/vercel/ai/blob/main/AGENTS.md · https://github.com/cloudflare/workers-sdk/blob/main/AGENTS.md · https://github.com/biomejs/biome/blob/main/AGENTS.md · https://github.com/microsoft/vscode/blob/main/AGENTS.md · https://github.com/vercel/next.js/blob/canary/AGENTS.md
