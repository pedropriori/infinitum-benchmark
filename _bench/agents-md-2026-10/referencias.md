# Referências — AGENTS.md, CLAUDE.md e arquivos de instrução

Catálogo de tudo o que a pesquisa leu, por grau de confiança: o que cada fonte é, o que ela diz de fato (com os números) e o que tiramos dela para o Infinitum. A síntese está no [README](README.md); os arquivos reais anotados estão em [exemplos/](exemplos/README.md); o passo a passo está no playbook `playbooks/agents-md.md` da raiz.

Legenda de confiança: **A** documentação oficial de quem faz a ferramenta · **B** estudo com método publicado · **C** análise de muitos repositórios ou eval de empresa · **D** guia de praticante conhecido · **E** fórum, rede social ou cobertura secundária.

```
  A oficial ──► como a ferramenta carrega o arquivo (fato, não opinião)
  B estudos ──► o que muda resultado e custo (medido, com limites)
  C/D prática ─► como os bons escrevem (padrão, não prova)
  E fóruns ───► sinais e anedotas (só confirmam o que A–D já dizem)
```

## A. Documentação oficial

### Claude Code — memória (CLAUDE.md, AGENTS.md, imports, rules)
https://code.claude.com/docs/en/memory · lida em 2026-10-20

- O CLAUDE.md entra como mensagem de usuário depois do system prompt, não como system prompt; o modelo tenta seguir, mas não há garantia, sobretudo com instrução vaga ou contraditória.
- Alvo: menos de 200 linhas por arquivo. Import (`@caminho`) organiza, mas não economiza contexto: o importado também carrega no início. Profundidade máxima de import: 4.
- Arquivos da pasta e de cima carregam no início, concatenados da raiz para a pasta (o mais próximo é lido por último). Arquivos de subpasta carregam sob demanda, quando o agente lê um arquivo ali.
- Comentário HTML de bloco (`<!-- … -->`) é removido antes de entrar no contexto: serve para nota de mantenedor que não gasta token.
- `.claude/rules/*.md` com `paths:` no frontmatter só carrega quando o agente toca arquivo que casa com o glob. Sem `paths`, carrega sempre.
- AGENTS.md é lido direto desde a 2.1.277, mas por padrão só quando não há CLAUDE.md na pasta ou acima. A opção `claude-md-and-agents-md` (plugin `agents-md@builtin`; a partir da 2.1.285 o id é `cc-plugin-agents-md@builtin`) lê os dois e não duplica um AGENTS.md que o CLAUDE.md já importa.
- No Windows, use `@AGENTS.md` no CLAUDE.md em vez de symlink: symlink exige admin ou modo desenvolvedor e o git pode trazê-lo como arquivo de texto de uma linha.
- `/doctor prompt-audit` (2.1.283+) procura instrução desatualizada, referência a arquivo ou comando que não existe e contradição entre arquivos.
- Para o Infinitum: é a fonte de como nossos arquivos chegam ao Claude; justifica CLAUDE.md = `@AGENTS.md` e o uso de comentário HTML para nota de mantenedor.

### Claude Code — best practices
https://code.claude.com/docs/en/best-practices · lida em 2026-10-20

- "Para cada linha, pergunte: removê-la faria Claude errar? Se não, corte." CLAUDE.md inchado faz o modelo ignorar as instruções que importam.
- Tabela do que entra (comandos que ele não adivinha, estilo que difere do padrão, como testar, etiqueta do repo, decisões de arquitetura, peculiaridades de ambiente, armadilhas) e do que sai (o que se lê no código, convenção padrão da linguagem, documentação de API, o que muda com frequência, tutorial, descrição arquivo por arquivo, "escreva código limpo").
- Ênfase ("IMPORTANT") só na linha que está sendo ignorada; se tudo é enfatizado, nada se destaca.
- O que precisa acontecer sempre, sem exceção, é hook, não instrução. Procedimento de várias etapas e conhecimento de uma área vão para skill.
- Dê ao agente uma verificação que ele mesmo rode (teste, build, print); peça evidência, não afirmação.
- Para o Infinitum: dá o filtro de linha do playbook e a seção "Pronto é".

### Codex — AGENTS.md
https://learn.chatgpt.com/docs/agent-configuration/agents-md (antes developers.openai.com/codex/guides/agents-md) · lida em 2026-10-20

- Ordem: global em `~/.codex` e depois da raiz do projeto até a pasta atual, um arquivo por pasta (`AGENTS.override.md` antes de `AGENTS.md`, depois os nomes extras de `project_doc_fallback_filenames`). Junta tudo com linha em branco; o mais próximo vem por último e prevalece.
- Para de juntar quando chega a `project_doc_max_bytes` (32 KiB por padrão). Arquivo vazio é pulado. A lista é montada uma vez por execução.
- Lint e formato ficam no CI, não no arquivo. Para conferir o que carregou, peça "resuma as instruções atuais".
- Para o Infinitum: Codex nunca lê CLAUDE.md; regra de repo-filho que só está no CLAUDE.md não existe para ele. Raiz (12,9 KB) + repo-filho cabem nos 32 KiB, mas não há aviso se passar.

### agents.md — o padrão aberto
https://agents.md/ · lida em 2026-10-20

- Markdown comum, sem campo obrigatório; "um README para agentes". Mantido pela Agentic AI Foundation, na Linux Foundation; mais de 60 mil repositórios.
- Seções populares: visão do projeto, build e teste, estilo, testes, segurança; mais PR, armadilhas e deploy.
- O arquivo mais próximo do que está sendo editado vence; o pedido explícito no chat vence tudo.
- Lido por Codex, Jules, Factory, Aider, goose, opencode, Zed, Warp, VS Code, Devin, Junie, Amp, Cursor, Gemini CLI (configurando), Copilot, Windsurf e outros.
- Para o Infinitum: AGENTS.md é o nome certo para a fonte única; o resto aponta para ele.

### Next.js 16 — bloco gerenciado
`node_modules/next/dist/server/lib/generate-agent-files.js` (local, Next 16.3.5)

- O `next dev`, ao detectar um agente, garante um bloco entre `<!-- BEGIN:nextjs-agent-rules -->` e `<!-- END:nextjs-agent-rules -->` no AGENTS.md (ou no CLAUDE.md, se é ele quem tem o bloco). Substitui só o que está entre os marcadores; se não acha, acrescenta no fim. Se não há nenhum dos dois arquivos, cria AGENTS.md com o bloco e CLAUDE.md com `@AGENTS.md`.
- Para o Infinitum: em repo Next, o bloco fica, inteiro, no fim do AGENTS.md; nosso conteúdo vai antes dele.

## B. Estudos

### Gloaguen, Mündler-Sasahara, Müller, Raychev, Vechev (ETH Zurich) — Evaluating AGENTS.md
https://arxiv.org/abs/2602.11988 · v1 2026-02-12, v3 2026-09-29

- Método: tarefas do SWE-bench com arquivo gerado por LLM, e um conjunto novo de issues de repositórios que têm arquivo escrito pelos desenvolvedores; vários modelos e agentes.
- Achado: em média, arquivo de contexto não aumenta a taxa de sucesso e encarece a inferência em mais de 20%. Na v1: gerado por LLM −3 pontos em média; escrito à mão +4. Retirando a documentação dos repositórios, o gerado passou a ajudar (+2,7), sinal de que ele só repetia o que já estava no repo.
- As instruções são bem seguidas; visão geral do repositório não ajuda, embora os fornecedores recomendem. Útil para práticas fora do padrão.
- Limites: repositórios Python populares e bem documentados; arquivos novos, não os desatualizados do mundo real.

### Lulla et al. — On the Impact of AGENTS.md Files on the Efficiency of AI Coding Agents
https://arxiv.org/abs/2601.20404 · ICSE JAWs 2026

- 10 repositórios, 124 PRs, cada um rodado com e sem AGENTS.md (Codex e Claude Code).
- Com o arquivo: tempo mediano −28,6%, tokens de saída −16,6%, conclusão comparável.
- Limite: mede eficiência, não acerto; associação, não causa.

### Khatri — Do Context Files Help Coding Agents? A Two-Agent Ablation Study
https://arxiv.org/abs/2607.27250 · 2026-07-28

- 17 tarefas reais em 3 repositórios, 288 execuções com teste-ouro, Claude Code e Codex.
- Nenhum efeito mensurável da estratégia de contexto no acerto (equivalência dentro de ±10–15 pontos). As falhas são de desenho e de ligação de código, que arquivo de contexto não resolve. O AGENTS.md real nunca transformou um quase-acerto em acerto.
- A dificuldade das tarefas muda de agente para agente, o que explica estudos que se contradizem.

### Instruction Adherence in Coding Agent Configuration Files: A Factorial Study
https://arxiv.org/abs/2605.10039 · 2026-05

- 1.650 sessões de Claude Code, 16.050 observações; tamanho do arquivo, posição da instrução, arquitetura do arquivo e contradição em arquivo vizinho.
- Nenhum desses quatro fatores teve efeito detectável na obediência (para tamanho e contradição, há evidência a favor do nulo). O que pesou foi dentro da sessão: cada função gerada a mais baixou ~5,6% a chance de obedecer (achado post hoc, a confirmar).
- Para o Infinitum: sustenta "uma coisa por sessão" (R-20) mais do que qualquer formatação.

### Agent READMEs: An Empirical Study of Context Files for Agentic Coding
https://arxiv.org/abs/2511.12884

- 2.303 arquivos de 1.925 repositórios. Conteúdo: teste 75,9%, detalhe de implementação 70,8%, arquitetura 68,1%; segurança só 14,8%, desempenho 14,5%.
- Os arquivos evoluem como configuração (pequenas adições frequentes) e são difíceis de ler.

## C. Análises de muitos repositórios e evals de empresa

### GitHub — How to write a great agents.md: lessons from over 2,500 repositories
https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/

- Arquivos falham por vagueza ("você é um assistente útil"), por falta de comando exato e por não dizer o que não tocar.
- Os melhores: comandos com flags no começo, um exemplo real de código no lugar de parágrafos de estilo, stack com versões, fronteiras explícitas.
- Seis áreas: comandos, testes, estrutura, estilo, git, fronteiras. Fronteiras em três níveis: sempre, pergunte antes, nunca. "Never commit secrets" foi a restrição útil mais comum.
- Cuidado: o artigo é sobre agentes especializados do Copilot (`.github/agents/`), com persona; a persona não se aplica ao AGENTS.md de repositório.

### Vercel — AGENTS.md outperforms skills in our agent evals
https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals · 2026-01

- Eval de APIs do Next.js 16 que não estão no treino dos modelos. Sem documentação 53%; skill padrão 53% (não foi chamada em 56% dos casos); skill com instrução explícita 79%; índice comprimido de 8 KB dentro do AGENTS.md 100%.
- O índice só diz onde estão os documentos (em `.next-docs/`), em linhas separadas por `|`; o agente lê o arquivo certo sob demanda. Instrução usada: "prefira raciocínio guiado por recuperação ao guiado por pré-treino".
- Conclusão deles: conhecimento geral do framework vai como contexto passivo; skill fica para fluxo vertical que o usuário dispara (migração, upgrade). Eval da própria Vercel.
- Para o Infinitum: ponteiro curto no AGENTS.md ("antes de X, leia Y") vale mais que esperar o agente achar a skill sozinho.

## D. Guias de praticantes

### HumanLayer — Writing a good CLAUDE.md
https://www.humanlayer.dev/blog/writing-a-good-claude-md

- O Claude Code envolve o CLAUDE.md num aviso de que o conteúdo "pode ou não ser relevante"; quanto mais linha que não vale para tudo, mais ele ignora.
- Modelos de fronteira seguem com consistência ~150–200 instruções e o system prompt já usa ~50. A obediência cai por igual, não só nas últimas linhas.
- O deles tem menos de 60 linhas. Estrutura: por quê (propósito), o quê (stack e mapa), como (comandos para verificar).
- Divulgação progressiva: arquivos por assunto (`agent_docs/rodar_testes.md`) listados no CLAUDE.md com uma linha cada. "Prefira ponteiros a cópias"; `arquivo:linha` em vez de trecho de código.
- "Nunca mande um LLM fazer o trabalho de um linter." Não gere com `/init`.

### Addy Osmani — Stop using /init for AGENTS.md
https://addyosmani.com/blog/agents-md/

- O arquivo é "a lista viva dos cheiros do código que você ainda não consertou".
- Filtro de linha: o agente acharia isso lendo o código? Se sim, apague. Entra só o que não se descobre, muda a decisão do agente e não se adivinha por convenção.
- Mencionar uma tecnologia, mesmo de passagem, ancora o modelo nela (inclusive a legada). Quando o repo citava `uv`, o agente o usava 1,6 vez por tarefa; sem citar, menos de 0,01.
- Corrija a causa (lint, teste, estrutura) antes de escrever a regra; tire a linha quando a causa sumir.
- Modelo em quatro seções: armadilhas de ferramenta, convenções não óbvias, minas terrestres, atrito conhecido (sai quando consertar).

### Augment — Your agent's context is a junk drawer
https://www.augmentcode.com/blog/your-agents-context-is-a-junk-drawer

- Cada linha disputa atenção; benchmarks de seguir instrução (CodeIF-Bench, PACIFIC, ConInstruct) mostram mais restrições ignoradas quanto mais densas.
- Mantenha só regra que nasceu de falha, que uma ferramenta impõe, que registra decisão, ou que dispara numa situação clara. Consolide os arquivos de várias ferramentas em um.

### Daniel Vaughan — What the ETH Zurich paper gets wrong (and right)
https://codex.danielvaughan.com/2026/04/13/what-eth-zurich-paper-gets-wrong-right-about-agents-md/

- O benchmark da ETH (138 instâncias, 12 repositórios Python bem documentados) torna o arquivo redundante por construção; não representa repositório com ferramenta proprietária.
- O estudo testou arquivo inchado, não a ideia de arquivo. Recomenda: apagar o gerado, manter o escrito à mão curto, comando primeiro, um trecho de código no lugar de prosa, fronteiras em três níveis, dividir só depois de 150–200 linhas.

### Addy Osmani — Lesson 15: AGENTS.md (curso)
https://addyosmani.com/agents/15-agents-md/ — mesma linha do artigo acima, em formato de aula.

## E. Fóruns e cobertura secundária

As buscas não trouxeram as threads originais do Reddit, do HN e do X; o que segue veio por cobertura de terceiros e vale como sinal, não como prova.

- **Hacker News sobre o estudo da ETH** (via the-decoder e Medium): o autor teria esclarecido que o ganho do arquivo humano (~4%) não é consistente entre modelos; a discussão convergiu em "depende do conteúdo". https://the-decoder.com/context-files-for-coding-agents-often-dont-help-and-may-even-hurt-performance/
- **Boris Cherny, criador do Claude Code** (InfoQ, posts de janeiro de 2026): cada time da Anthropic mantém um CLAUDE.md em git e o atualiza na revisão de PR quando o Claude erra; o CLAUDE.md pessoal dele tem duas linhas; se inchar, apague e recomece. https://infoq.com/news/2026/01/claude-code-creator-workflow/
- **Relatos de praticantes** (dev.to, comentários de Substack): instrução vaga e regra condicional são as mais ignoradas; workflow longo em arquivo de memória raramente funciona; uma regra de comportamento curta rende mais que cem linhas de descrição. https://dev.to/choplin/claude-code-3-hard-realities-nobody-talks-about-kp0
- **BetterClaw** atribui à análise do GitHub um "retorno decrescente acima de 150 linhas"; não achei isso no artigo do GitHub. Não use esse número. https://www.betterclaw.io/blog/agents-md-best-practices

## Configuração real desta máquina (2026-10-20)

| Ferramenta | O que está configurado | Efeito num repo-filho |
|---|---|---|
| Claude Code 2.1.282 | `agents-md@builtin` com `claude-md-and-agents-md` em `~/.claude/settings.json` | lê CLAUDE.md e AGENTS.md da raiz e do repo; não duplica |
| Codex | raiz do projeto = raiz do Infinitum em `~/.codex/config.toml` (task 45f04188) | junta `AGENTS.md` da raiz e do repo; ignora CLAUDE.md |
| Gemini CLI | `~/.gemini/settings.json` sem `contextFileName` | lê só GEMINI.md; repo-filho sem GEMINI.md fica sem regra própria (não verificado ao vivo) |
