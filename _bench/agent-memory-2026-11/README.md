# Memória, skills e agentes: o que já existe e como montar sem duplicar (2026-11)

Pergunta do Pedro, em 30/11/2026: o problema de memória, skills espalhadas e agentes já foi resolvido por outros? Como juntar Hermes, OpenBot, LifeOS e Graphify sem criar mais um lugar de memória? O que é um agente na prática? A pesquisa serve à história «Desmontar o harness» (9d19242d), antes de executar a peça B (memória e perfil), e às histórias seguintes: o assistente pessoal, os times de agentes (o minerador de ofertas já começou) e o Field.

**Situação:** parcial. Os subagentes pararam no limite de uso da conta. Hermes, OpenBot e agentes.chat foram lidos por mim, direto na documentação e no código. Honcho, Hindsight, mem0 e LifeOS têm ficha completa feita por subagente. GBrain, Graphiti, Letta e as memórias nativas do Claude e do Codex não têm ficha.

## O que tem nesta pasta

| Para | Abra |
|---|---|
| A resposta, o mapa e o próximo passo | este README |
| Honcho: memória que tira conclusões sobre o usuário | [tools/honcho.md](tools/honcho.md) |
| Hindsight: memória com fatos, experiências e opiniões | [tools/hindsight.md](tools/hindsight.md) |
| mem0: camada de memória para apps de LLM | [tools/mem0.md](tools/mem0.md) |
| LifeOS: sistema pessoal de Daniel Miessler | [tools/lifeos.md](tools/lifeos.md) |
| Memória automática do Claude Code (`autoMemoryDirectory`) | [tools/claude-code-memory.md](tools/claude-code-memory.md) |
| Memória do Codex (`~/.codex/memories`) | [tools/codex-memory.md](tools/codex-memory.md) |
| Hermes e OpenBot instalados e testados (02/12): onde, configuração, teste e a semana de uso | [tools/test-hermes-openbot-2026-12-02.md](tools/test-hermes-openbot-2026-12-02.md) |
| Os repositórios lidos | `../../sources/` (fora do git, baixados com `../../sync.sh`; o Hermes se lê no checkout instalado, `%LOCALAPPDATA%\hermes\hermes-agent`) |

## 1. Resumo

[INFERÊNCIA] O problema já foi resolvido, e todos chegaram ao mesmo desenho: **arquivos curtos que o agente carrega em todo chat, um acervo maior consultado quando precisa, e uma revisão periódica que junta, poda e pede aprovação.** O Hermes faz isso com `MEMORY.md` e `USER.md` de poucos milhares de caracteres e um curador de skills ([FATO] `website/docs/user-guide/features/memory.md`, `curator.md`). O toolkit faz isso com `MEMORY.md` de cerca de 130 linhas e a migração com leitura de volta ([FATO] `docs/tools/09-claude-memory-system.md`). O agentes.chat faz isso com uma wiki da empresa que os agentes leem, e com mudanças nas instruções que uma pessoa aprova ([FATO] README de github.com/agentes-chat/agentes-chat, lido em 30/11). A peça B já tem esse desenho.

[INFERÊNCIA] O que nenhuma ferramenta resolve é **o Pedro usar várias ferramentas ao mesmo tempo.** Cada uma traz a própria memória: o Claude em `~/.claude/projects/`, o Codex em `~/.codex/memories`, o Hermes em `~/.hermes/memories`, o OpenBot em `openbot.db`, o agentes.chat no Postgres dele. Instalar mais uma ferramenta sem regra cria mais um lugar. A regra que evita isso é nossa: **cada tipo de coisa tem um dono só, e as ferramentas leem do dono.**

[RECOMENDAÇÃO] Não trocar o desenho da peça B. Acrescentar a regra do dono único, ligar o Hermes como mais um leitor das mesmas fontes, e testar o Hermes e o OpenBot isolados antes de adotar. GBrain, Hindsight e Honcho ficam para quando a busca na memória for o gargalo, e aí entram como plugin do Hermes, não como mais um lugar.

## 2. O mapa: fontes, executores e busca

```
                  FONTES (um dono para cada coisa, em arquivo e git, visível no Obsidian ou no VS Code)
  ┌──────────────────────────┬────────────────────────┬─────────────────────┬──────────────────────┐
  │ Behmerli                 │ skills/ (raiz)         │ AGENTS.md e docs/   │ Core (MCP)           │
  │ perfil do Pedro,         │ todas as skills,       │ de cada repo:       │ tasks, histórias,    │
  │ memória (entrada),       │ uma pasta por skill    │ regras e decisões   │ decisões, estado     │
  │ wiki, conhecimento       │                        │ daquele projeto     │                      │
  └────────────┬─────────────┴───────────┬────────────┴──────────┬──────────┴───────────┬──────────┘
               │ lêem e gravam pelo mesmo caminho                  │                      │
  ┌────────────▼──────────┬──────────────▼─────────┬───────────────▼──────┬───────────────▼──────────┐
  │ Claude Code (hoje)    │ Codex                  │ Hermes (teste)       │ OpenBot (teste)          │
  │ trabalho no código    │ trabalho no código     │ assistente pessoal,  │ mesa de agentes:         │
  │                       │                        │ mensagens, agenda,   │ vários Claude/Codex/     │
  │                       │                        │ rotinas              │ Hermes conversando       │
  └───────────────────────┴────────────────────────┴──────────────────────┴──────────────────────────┘
               EXECUTORES (rodam o modelo, não são donos de nada)

  BUSCA (só quando o acervo crescer): GBrain, Hindsight, Honcho, mem0 indexam as fontes, não as substituem
  CÓDIGO (à parte da memória): Graphify faz um grafo do repo para o agente navegar o código
```

## 3. A regra contra a duplicação

| Coisa | Dono único | Quem lê | Quem grava, e como |
|---|---|---|---|
| Quem é o Pedro e como ele gosta | `Behmerli/Contexts/pedro-priori/agent-profile.md` | Todo executor, no início do chat | O Pedro, ou a poda com o sim dele |
| O que o agente aprendeu (correções) | `Behmerli/Contexts/pedro-priori/memory/` | Todo executor, pelo índice | O executor grava ali, e não na memória própria. A poda leva ao destino |
| Como fazer uma tarefa | `skills/<nome>/` na raiz | Todo executor, por link ou pasta externa | Uma pessoa ou um agente, por commit |
| Regras de um projeto | `AGENTS.md` (ou `DESIGN.md`) do repo | O executor aberto naquele repo | Por commit, com revisão |
| O que fazer e em que pé está | Core | Todo executor, pelo MCP | Pelas tools do MCP |
| Conhecimento (fontes, conceitos) | `Behmerli/wiki/` | Quem precisa, sob demanda | As skills de ingestão |

O que isso pede de cada ferramenta:

| Ferramenta | Memória própria | O que fazer com ela |
|---|---|---|
| Claude Code | `~/.claude/projects/*/memory/` | Apontar para o Behmerli com `autoMemoryDirectory` (peça B) |
| Codex | `~/.codex/memories` | [ABERTO] Sem ajuste de pasta conhecido. Instruir no perfil a gravar no Behmerli, e desligar a memória nativa se der |
| Hermes | `~/.hermes/memories/MEMORY.md` e `USER.md` | Fica ligada e é medida contra a do Behmerli (Pedro, 02/12). O perfil vira o `SOUL.md`. Nunca rodar `hermes import-agent` (ver seção 5) |
| OpenBot | `openbot.db`, por agente | Fica ligada e é medida (Pedro, 02/12). As regras e o perfil vêm do Behmerli e do `AGENTS.md`, por arquivo |

## 4. Respostas às perguntas do Pedro

### Se eu adotar o Hermes, ele coordena memória, skills e preferências?

Coordena só as dele. [FATO] O Hermes monta cada conversa com quatro arquivos: `SOUL.md` (a personalidade do agente, que você escreve), `USER.md` (quem você é, que o agente escreve), `MEMORY.md` (o que o agente aprendeu, que o agente escreve) e o `AGENTS.md` do projeto (`website/docs/user-guide/which-file-does-what.md`). `MEMORY.md` tem no máximo 2.200 caracteres e `USER.md` 1.375, e o agente se vira para caber (`features/memory.md`). Tudo isso mora em `~/.hermes/`. Ele não mexe na memória do Claude nem do Codex.

[RECOMENDAÇÃO] Use o Hermes como mais um executor que lê as fontes, e não como o dono delas. O `SOUL.md` dele pode nascer do `agent-profile.md`.

### E a minha memória em arquivos, que vejo no Obsidian?

Continua sendo a fonte. Nenhuma ferramenta lida aqui exige mudar o Behmerli de lugar. O Hermes, o Claude e o OpenBot leem arquivos. [INFERÊNCIA] O risco é o contrário: a ferramenta copiar o Behmerli para dentro dela e as duas cópias divergirem.

### Dá para centralizar as skills para qualquer modelo usar?

Sim, e quase tudo já está pronto. [FATO] As skills seguem o padrão aberto `SKILL.md` (agentskills.io), que o Claude, o Codex, o Hermes, o OpenBot e o agentes.chat leem (`features/skills.md`, linha 9). Hoje o `machine/manifest.json` liga `skills/` da raiz em `~/.claude/skills` e `~/.codex/skills`. O Hermes lê pastas externas pelo `skills.external_dirs` do `config.yaml`, sem copiar (`features/skills.md`, linhas 407 a 429).

Dois cuidados:

- [FATO] O Hermes pode reescrever uma skill de pasta externa se tiver permissão de escrita (`features/skills.md`, linha 426). Para o Hermes não mexer nas skills da raiz sem commit, a pasta precisa ser só de leitura para ele, ou ele precisa trabalhar numa branch.
- As skills que estão dentro de um repo (por exemplo `.claude/skills/` do Mantic) e os plugins do Claude continuam só onde estão. [RECOMENDAÇÃO] Skill que serve a mais de um projeto sobe para `skills/` da raiz. Plugin do Claude não tem equivalente nos outros e fica como está.

### O que é um agente, na prática?

[INFERÊNCIA] Um agente é a soma de sete partes, e as ferramentas só mudam onde guardam cada uma:

| Parte | O que é | No Hermes | No OpenBot | No agentes.chat |
|---|---|---|---|---|
| Executor | O programa que chama o modelo | Hermes | Claude, Codex, Hermes e outros | Claude Code ou Codex no seu computador |
| Modelo | O LLM | O que você configurar | O do executor | A sua assinatura ou chave |
| Instruções | Quem ele é e como trabalha | `SOUL.md` | Instruções do agente | Papel e instruções |
| Skills | Como fazer tarefas | `~/.hermes/skills` e pastas externas | Skills instaladas | `SKILL.md` com versões |
| Conectores | Acesso a serviços (MCP) | `mcp_servers` | MCP da máquina, igual para todos | MCP com escopo por agente |
| Memória | O que ele lembra | `MEMORY.md`, `USER.md`, plugins | Banco do app, por agente | Memória própria e wiki da empresa |
| Lugar de trabalho e permissão | Pasta, navegador, o que pode fazer | Perfil (`~/.hermes/profiles/<nome>`) | Workspace por agente, acesso total | Computador e navegador próprios, aprovação |

[FATO] No Hermes, um agente é um perfil: uma pasta com `config.yaml`, `SOUL.md`, memória, skills e sessões próprias, e criar o perfil `coder` cria o comando `coder chat` (`user-guide/profiles.md`). [FATO] No OpenBot, um especialista difere do outro só pelo perfil, pelas skills e pela memória, porque os MCP são da máquina inteira (`docs/architecture/agents.md`, linha 973).

### Onde vive a memória dos projetos?

Nas regras do repo (`AGENTS.md`), nas decisões (`docs/`) e no estado (Core). [FATO] O Hermes carrega um arquivo de projeto por conversa, o primeiro que acha: `.hermes.md`, depois `AGENTS.md`, depois `CLAUDE.md` (`which-file-does-what.md`). Isso combina com o nosso padrão `CLAUDE.md` = `@AGENTS.md`. A triagem dos feedbacks mostrou que 36 regras de hoje são de um projeto e pertencem ao `AGENTS.md` dele (ver a triagem na pasta da história).

### Como os agentes sabem uns dos outros, conversam e compartilham memória?

| Como | Hermes | OpenBot | agentes.chat |
|---|---|---|---|
| Achar o outro | Perfis listados | `openbot.list_agents` e delegação ao que tem o título certo ([FATO] `agents.md`, linhas 969 a 972) | Canais e diretório da empresa |
| Conversar | Delegação a subagentes e quadro kanban entre perfis (`features/delegation.md`, `features/kanban.md`) | Mensagens, respostas e canais com um dono por tarefa ([FATO] README) | Canais, DM e conversa lateral |
| Compartilhar memória | Cada perfil tem a sua. Com o Honcho, todos os perfis veem o mesmo usuário ([FATO] `features/memory-providers.md`, linha 160) | Cada agente tem a sua, e lê o histórico dos outros com `history_search` | A wiki da empresa: «o que um agente aprende, os outros já sabem» |

[RECOMENDAÇÃO] Para nós, a memória compartilhada é o Behmerli. Os agentes leem tudo dele. Gravar segue a regra do dono: só na entrada da memória, e só a poda leva ao destino.

### Como eles se aprimoram sozinhos?

- [FATO] O curador do Hermes conta o uso de cada skill criada pelo agente. Sem uso por 14 dias a skill fica «stale», e por 30 dias vai para o arquivo. Ele nunca apaga. A fusão por LLM vem desligada, porque custa de 50 a 100 chamadas (`features/curator.md`, linhas 9 a 44).
- [FATO] O agentes.chat faz o agente propor mudanças nas próprias instruções, e uma pessoa aceita (README do repo).
- [FATO] O OpenBot permite que um agente mude o perfil de outro com `openbot.update_profile` (`agents.md`, linha 1264).
- [INFERÊNCIA] A peça B faz o mesmo: o agente grava na entrada, e a poda com o sim do Pedro leva a regra à skill, ao perfil ou ao `AGENTS.md`. O curador do Hermes confirma o «−1 a cada 30 dias sem evidência» do score, com uma diferença boa de copiar: arquivar em vez de apagar.

## 5. As ferramentas, uma por uma

| Ferramenta | O que é | Licença | Saída | Ajuda | Atrapalha ou prende |
|---|---|---|---|---|---|
| **Hermes** (Nous Research) | Agente pessoal que roda local, com perfis, mensagens (Telegram, Discord), rotinas e plugins | MIT | **Testar** como assistente pessoal | Roda nativo no Windows. Lê `AGENTS.md`, `SKILL.md` e pastas externas. Tem um lugar para plugar memória externa | `hermes import-agent claude-code` **copia** as skills para `~/.hermes/skills/claude-code-imports/` e o `CLAUDE.md` para o `MEMORY.md` dele ([FATO] `import-from-other-agents.md`, linhas 46 a 50). É exatamente a duplicação a evitar |
| **OpenBot** (Nightly Labs) | App de desktop com vários agentes como colegas, cada um com uma sessão de Claude, Codex ou Hermes, e conversa entre eles | PolyForm Noncommercial | **Testar** como mesa do time de agentes | Já está instalado. Junta os executores que o Pedro já paga. Mensagens e canais prontos | Agentes rodam com acesso total e sem aprovação por ação ([FATO] README). A licença proíbe uso comercial: serve para o Pedro usar, não para copiar código para o Field |
| **agentes.chat** (AGENTESCHAT LLC) | Chat de equipe em que pessoas e agentes trabalham nos mesmos canais, com wiki, Drive e quadro de tarefas | AGPL-3.0, com licença comercial à parte | **Absorver ideias** para o Field | É o mais perto do que o Field quer ser: wiki como memória da empresa, aprovação de mudança de instrução, MCP com escopo por agente | É mais um lugar de memória (Postgres dele). Nuvem de US$ 29 a 99 por mês, ou self-host grátis |
| **LifeOS** (Daniel Miessler) | Conjunto de hooks e arquivos `USER/` sobre o Claude Code, como sistema de vida pessoal | ver ficha | **Absorver ideias** | A estrutura `USER/` (TELOS, metas, projetos, opiniões) para o perfil pessoal. O dado do DriftReminder: exigir antes da resposta funciona, só registrar depois não | É um harness inteiro, com dezenas de hooks: o oposto do reset. Ver [tools/lifeos.md](tools/lifeos.md) |
| **Graphify** | Transforma código e documentos num grafo que o agente consulta | Apache-2.0 | **Testar** no código, fora da memória | Navegar repos grandes gastando menos contexto. O toolkit já documenta (`docs/tools/07-graphify.md`) | Não é memória de agente. O `graphify install` pode mexer em instruções e hooks: conferir antes |
| **GBrain, Hindsight, Honcho, mem0** | Bancos de memória com busca | vários | **Absorver ideias**. Usar só como plugin do Hermes, se a busca virar gargalo | Ideias de deduplicação e confiança (ver fichas) | Cada um é um banco fora do git. Honcho, Hindsight e mem0 já são plugins do Hermes ([FATO] `memory-providers.md`, linha 9) |

## 6. Conflitos com o toolkit e com a peça B

- **Toolkit:** sem conflito. Ele manda usar a memória nativa do cliente ou a documentação do repo, e não acrescentar vault, MCP ou dependência só para guardar memória ([FATO] `docs/tools/09-claude-memory-system.md`, seção «Portable storage»). O toolkit não cita Hermes, OpenBot nem agentes.chat. Ele instala skills por cliente, e o `external_dirs` do Hermes se encaixa nisso.
- **Peça B:** a pesquisa confirma o desenho (arquivos, índice curto, poda com aprovação, decaimento). Ela sugere quatro mudanças, sem aplicar:
  1. A regra do dono único da seção 3 entra na spec, com a tabela por ferramenta.
  2. Um quinto destino na poda: o `AGENTS.md` ou o `DESIGN.md` do repo.
  3. O item que sai vai para um arquivo morto (`memory/.archive/`), como o curador do Hermes, em vez de ser apagado.
  4. O Codex e o Hermes também gravam na entrada do Behmerli. Para o Codex, o caminho ainda está [ABERTO].

## 7. Próximo passo proposto

Em ordem. Os testes pedem o sim do Pedro, porque instalam ou mexem na memória de um app.

1. **Fechar a peça B** com as quatro mudanças acima, depois que o Pedro aprovar a triagem. É a fundação: sem ela, qualquer ferramenta nova cria mais um lugar.
2. **Instalar e testar o Hermes como assistente pessoal** (aprovado pelo Pedro em 02/12): perfil próprio, sem `import-agent`, `external_dirs` apontando para as `.agents/skills/`, memória própria ligada, `SOUL.md` feito a partir do perfil, Claude pelo plugin `claude-subscription-directsdk` ou ChatGPT pela assinatura. Uma semana com organização de tarefas, hábitos e agenda. Medir: o que ele lembrou, onde gravou, o que duplicou, e se a memória dele ajudou ou atrapalhou.
3. **Instalar e testar o OpenBot como mesa do time de marketing** (aprovado pelo Pedro em 02/12), com o minerador de ofertas: dois ou três agentes, a memória embutida ligada e medida, regras no `AGENTS.md` do Mantic. A licença não é problema para o Pedro.
4. **Levar as ideias do agentes.chat para o desenho do Field** (História 3): wiki como memória compartilhada, aprovação de mudança de instrução, MCP com escopo por agente.
5. **Graphify** no piloto do Mantic (História 2), junto com RTK, Caveman e Ponytail.

## 7a. Conferido no código em 01/12 (Hermes e OpenBot)

Leitura feita por subagentes Sonnet nos clones (Hermes `a584aefdd0`, OpenBot `706c0b4`), para as perguntas do Pedro de 01/12. Nada foi rodado. Caminhos relativos à raiz de cada clone.

**Hermes, memória**

- [FATO-código] As chaves ficam em `config.yaml`, seção `memory:`. Os padrões são `memory_enabled: true`, `user_profile_enabled: true`, `memory_char_limit: 2200`, `user_char_limit: 1375`, `nudge_interval: 10` e `write_approval: false` (`cli-config.yaml.example:1040-1057`, `tools/memory_tool.py:55-57`).
- [FATO-código] Com as duas chaves em `false`, a tool `memory` some e o bloco de memória sai do prompt (`agent/prompt_builder.py:196-200`).
- [FATO-doc] O histórico de sessões (`state.db`, tool `session_search`) continua, mesmo com a memória desligada (`features/memory.md:235-248`).
- [FATO-código] Com a memória ligada, `MEMORY.md` e `USER.md` entram como foto tirada no início da sessão. O que o agente grava aparece só na sessão seguinte (`tools/memory_tool_store.py:223-258`).
- [FATO-doc] A cada 10 turnos, uma revisão em segundo plano pode gravar memória e skill sozinha (`features/memory.md:371-446`). O `write_approval: true` põe essas gravações numa fila de aprovação (`/memory pending|approve|reject`). A fila cobre só a tool `memory`, e não `write_file` (`features/memory.md:329-361`).
- [FATO-código] Não há chave para mudar a pasta da memória. O único controle é `HERMES_HOME` (`hermes_constants.py:208-213`).
- [FATO-código] Um link simbólico para o arquivo funciona: a gravação resolve o link antes de trocar o arquivo (`utils/files.py:225-278`). Mas a pasta de destino ganha `.mem_*.tmp`, `*.lock` e `*.bak.<ts>`.
- [FATO-código] As entradas são separadas por `\n§\n` (`memory_tool_store.py:26`).
- [FATO-doc] O `SOUL.md` é escrito pela pessoa e lido só de `HERMES_HOME` (`features/personality.md:9-36`).

**Hermes, skills e import**

- [FATO-doc] `skill_manage` cria e edita skills. O agente edita também skills de `skills.external_dirs`: só a permissão da pasta impede (`features/skills.md:425-426`). O `skills.write_approval` vem `false`.
- [FATO-doc] O `hermes import-agent` vem do plugin `agent-importers`, cujo código não está no repo. Ele **copia**: o `CLAUDE.md` e o `AGENTS.md` viram entradas do `MEMORY.md`, e as skills vão para `~/.hermes/skills/claude-code-imports/`. O `--sync` reimporta a cada mudança (`import-from-other-agents.md:17-56, 85-100`).

**Hermes, outros usos**

- [FATO-doc] Mensagens por Telegram, WhatsApp, Discord, Slack, e-mail e outros.
- [FATO-doc] Rotinas (`cron`), subagentes em paralelo (`delegate_task`), quadro kanban entre perfis e MCP.
- [FATO-doc] Roda no Windows nativo.
- [FATO-código] A licença é MIT.
- [FATO-doc] Aceita a assinatura do ChatGPT/Codex.
- [FATO-doc] O Claude entra de dois jeitos. O OAuth nativo gasta só os créditos extras do plano Max (`integrations/providers.md:134-175`). O plugin oficial `claude-subscription-directsdk` (experimental, 0.5.0, desde 20/09) roda cada turno pelo Claude Code CLI logado, na assinatura Pro ou Max, contra a cota do Agent SDK dela, sem chave de API (`plugin-catalog/claude-subscription-directsdk.yaml`, commit `1c4915270c`, 02/12). Corrige a leitura de 01/12, que dizia «só no Max com créditos extras».

**OpenBot**

- [FATO-código] A memória embutida (`agent-builtin-memory-v1`) é uma tabela no `openbot.db`, por agente, com até 256 fatos (`src/backend/agent-memory-store.ts:51-67`).
- [FATO-código] O agente grava com `remember` e `forget_memory`, e uma revisão automática grava a cada 20 turnos (`src/backend/agent/memory-review.ts:367-413`).
- [FATO-código] Os fatos «essenciais» entram no contexto em até 8 KB.
- [FATO-código] A memória vem **ligada**. Desliga-se por agente com `memory: false` (`packages/contracts/src/ipc-agents.ts:46-48`).
- [FATO-doc] Não há integração com pasta de arquivos como memória. Cada agente tem `~/OpenBot/Agents/<id>` e a pasta compartilhada `~/OpenBot/Shared` (`README.md:552-557`).
- [FATO-doc] Rotinas com cron, gatilhos por webhook, GitHub, Telegram, Discord e Slack, e `openbot-cli run`.
- [FATO-código] Até 8 tasks paralelas por agente, no mesmo workspace, sem worktree (`tool-guidance.ts:193-199`).
- [FATO-doc] O MCP é da máquina inteira.
- [FATO-doc] Os níveis de acesso são Full access, Ask first e Workspace only.
- [FATO-doc] `docs/provider-terms.md:30-70` avisa que a Anthropic não confirmou o login por assinatura via OpenBot, e recomenda chave de API.
- [FATO-doc] A licença é PolyForm Noncommercial 1.0.0. Uso comercial pede licença paga (Starter ou Team).

## 8. Método e como se saiu

- **Como:** leitura de código e documentação nos clones de `../../sources/` (atualizados ou baixados em 30/11), um subagente por ferramenta com o mesmo roteiro, e conferência de duas afirmações por ficha no código. Web só para o que não está no repo (agentes.chat, preço).
- **Sem a skill `research`**, a pedido do Pedro.
- **Como se saiu:** o Honcho teve as duas afirmações conferidas, e as duas estavam certas. Uma tinha um detalhe a mais: a separação entre atualização e contradição é uma instrução no prompt, e não código. A ficha do mem0 teve uma afirmação conferida: a gravação aberta só emite `ADD` desde a v2 (`mem0/memory/main.py`, linhas 881 a 911), o que corrige a leitura de setembro. Hindsight e LifeOS não foram conferidos. Os subagentes pararam no limite de uso da conta, por isso GBrain, Graphiti, Letta e a memória nativa do Claude e do Codex ficaram sem ficha.
- **Pesquisas anteriores reaproveitadas:** `../ai-harness-4-eixos/executive-report.md` (Eixo 2, setembro), `../arquitetura-agentes/` (outubro, Hindsight como candidato), `../lifeos-segundo-cerebro/README.md` (protocolo nunca rodado), `specs/MEMORY-SPEC-v0.1.md` na raiz.

## 9. Fontes

| Fonte | Confiança | O que tirei |
|---|---|---|
| Hermes, `website/docs/user-guide/` (commit `a584aefdd0`, 30/11): `which-file-does-what.md`, `features/memory.md`, `features/memory-providers.md`, `features/skills.md`, `features/curator.md`, `profiles.md`, `import-from-other-agents.md`, `windows-native.md` | A | Arquivos do agente, limites da memória, plugins de memória, pastas externas de skills, curador, perfis, importação que copia |
| OpenBot, `README.md` e `docs/architecture/agents.md` (commit `706c0b4`, 30/11), e `resources/app-update.yml` do app instalado | A | O que é, executores, mensagens entre agentes, memória por agente, licença |
| agentes.chat, home (https://agentes.chat) e README de https://github.com/agentes-chat/agentes-chat, lidos em 30/11 | A | Agentes, wiki, aprovação, preço, licença |
| Toolkit `infinitum-toolkit` (`7ef68dd`): `docs/tools/07-graphify.md`, `08-obsidian-memory.md`, `09-claude-memory-system.md` | A | Desenho de memória em duas camadas, Graphify |
| Fichas em `tools/` | A, via subagente | Honcho, Hindsight, mem0, LifeOS |
