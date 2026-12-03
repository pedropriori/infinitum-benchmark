# Teste de instalação: Hermes e OpenBot no Windows (02/12/2026)

Instalação, configuração e primeiro teste dos dois executores aprovados pelo Pedro em 02/12, dentro da história «Desmontar o harness» (9d19242d), passos 2 e 3 da seção 7 do [README](../README.md). Os dois rodam. A semana de uso começa daqui.

## Resumo

| | Hermes (assistente pessoal) | OpenBot (mesa do time de marketing) |
|---|---|---|
| Versão | v0.23.6 stable (`a6d60eda2a`) | 0.77.0 (já estava instalado) |
| Modelo | Claude Sonnet pela assinatura (plugin `claude-subscription-directsdk` 0.5.0, via `claude` CLI logado) | Codex GPT-6-Luna, esforço médio (o provedor padrão do app) |
| Memória própria | ligada: `MEMORY.md` e `USER.md` do perfil | ligada: fatos por agente no `openbot.db` |
| Funcionou? | sim, em duas sessões | sim, com dois agentes |
| Lembrou na sessão seguinte? | sim: os 2 fatos do `USER.md` | não testado com chat novo (fica para a semana) |
| Duplicou? | sim, de propósito: 1 fato repete a pref-001 do Behmerli | sim, sozinho: 2 fatos copiam o caderno `ofertas-dr.md` do Behmerli |

## 1. O que foi instalado e onde

```
 Infinitum/.agents/agents/hermes-assistant/  (versionada no repo infinitum: a definição do agente)
   SOUL.md · config.yaml · distribution.yaml · .gitignore · README.md
        │  hermes profile install … --name assistant
        ▼
 %LOCALAPPDATA%\hermes\
   hermes-agent\            programa (cache do instalador; `hermes update`)
   bin\hermes.exe
   profiles\assistant\      perfil instalado, por máquina, fora do git
     SOUL.md, config.yaml   cópias vindas do repo
     memories\USER.md       memória do usuário   ◄── o Hermes grava aqui
     memories\MEMORY.md     memória própria (ainda vazia)
     state.db, sessions\    histórico de sessões
     plugins\claude-subscription-directsdk-experimental\
        │ lê, sem copiar
        ▼
 Infinitum/.agents/skills/   e   Infinitum/skills/      (skills.external_dirs)

 %LOCALAPPDATA%\Programs\OpenBot\   app (Electron)
 %APPDATA%\OpenBot\openbot.db       agentes, chats e memória (projection_agent_memories)
 ~/OpenBot/Agents/<id>/AGENTS.md    instruções de cada agente (aponta para o Mantic, não copia)
```

**Por que a definição do Hermes fica no git e o programa no AppData.** O Pedro perguntou se o Hermes deveria ficar na raiz do Infinitum. A documentação do Hermes (`user-guide/profile-distributions.md`) separa três partes. O programa é cache do instalador. A definição do agente (`SOUL.md`, config, skills, rotinas) vai para o git e se instala em qualquer máquina com `hermes profile install`. Memória, sessões e chaves ficam por máquina e nunca vão ao git (o `.gitignore` oficial exclui `memories/`, `sessions/`, `.env` e `auth.json`). O Pedro aprovou esse modelo. Em 03/12 a definição saiu de `agents/hermes-assistant` (repo próprio) para `.agents/agents/hermes-assistant`, ao lado das `.agents/skills`, versionada pelo repo `infinitum`: chega ao Mac com o `git pull` de sempre, sem repo novo no GitHub. Nenhuma ferramenta lê `.agents/agents` hoje (procurado no código do Hermes e do OpenBot). O perfil foi reapontado com `hermes profile install … --force`, que preservou memória, sessões e plugin. As pastas `hermes` que ele lembrava de ter visto em outros projetos são o `.hermes.md` e a pasta `.hermes/` de cada projeto: regras, planos e skills do projeto, outra coisa.

**Duplicação removida.** O clone de leitura `sources/hermes-agent` do benchmark foi apagado. No `sources.tsv`, o Hermes passou para `type=installed`: o código que se lê é o checkout da instalação, e o `sync.sh` não clona de novo. As citações de código no README (commit `1c4915270c`) continuam válidas, mas a leitura agora é no checkout instalado (`a6d60eda2a`, release v0.23.6), que é mais antigo que o clone.

**Armadilha do ambiente.** O app Claude Desktop é empacotado (MSIX), e o Windows redireciona o que os comandos dele gravam em `AppData` para `AppData\Local\Packages\Claude_…\LocalCache`. A primeira instalação foi parar lá: o Pedro não a veria do terminal dele, e o `uv` falhou com «Missing expected target directory». Ela foi apagada e refeita pelo terminal do painel, que grava no lugar real. Regra para a próxima vez: instalar e configurar app de usuário pelo terminal do painel, nunca pelo shell interno do Claude Desktop.

## 2. Configuração

**Hermes**, `.agents/agents/hermes-assistant/config.yaml` (o perfil tem uma cópia):

| Chave | Valor | Por quê |
|---|---|---|
| `memory.memory_enabled`, `user_profile_enabled` | `true` | memória própria ligada e medida (decisão do Pedro em 02/12) |
| `memory.write_approval` | `false` | medir o que ele grava sem filtro |
| `skills.external_dirs` | `~/Documents/Projects/Infinitum/.agents/skills` e `~/Documents/Projects/Infinitum/skills` | lê do dono único, sem cópia; o caminho com `~` serve ao Windows e ao Mac |
| `skills.write_approval` | `true` | skill criada ou mudada pelo Hermes vai para `/skills pending` |
| `model.provider` / `default` | `claude-subscription-directsdk-experimental` / `sonnet` | Claude pela assinatura (o OAuth nativo gasta só os créditos extras do Max) |

- **Skills.** A regra nova é `.agents/skills/<nome>/`, mas hoje só a `impeccable` está lá. As outras 18 seguem em `skills/` da raiz, por isso as duas pastas entram.
- **Sem `import-agent`.** O `hermes import-agent` não foi rodado.
- **`SOUL.md`.** Escrito a partir de `Behmerli/Contexts/pedro-priori/como-eu-gosto.md` (pref-001, 003, 008, 010, 014, 015, 016, 018), da R-07 e da R-17. Foi mostrado ao Pedro antes de gravar, e ele não pediu mudança.
- **`~/.claude`.** O plugin usa o login do `claude` que já existia (`claude auth status`: `claude.ai`) e não mexe em `~/.claude` além de apagar um `.oauth_refresh.lock` velho, se houver (README do plugin).

**OpenBot**: dois agentes novos, criados pela interface. O OpenBot não tem comando para criar agente.

| Agente | id | Papel | Instruções |
|---|---|---|---|
| Garimpeiro de ofertas | `agent-cd315f9e` | lê o que o minerador achou e diz o que merece atenção | `~/OpenBot/Agents/agent-cd315f9e-…/AGENTS.md` |
| Analista de ofertas | `agent-1e53858e` | leitura funda de uma oferta (promessa, mecanismo, prova, funil, criativos) | `~/OpenBot/Agents/agent-1e53858e-…/AGENTS.md` |

- **As regras não são copiadas.** O `AGENTS.md` de cada agente aponta para a worktree `~/Documents/Projects/Infinitum/ventures/mantic/.claude/worktrees/minerador-ofertas` (caminho com `~`, que serve ao Windows e ao Mac; corrigido em 03/12) e manda ler as regras de lá a cada tarefa. Os agentes têm só leitura, sem commit nem Discord.
- **O Mantic não tem `AGENTS.md`.** As regras dele estão no `CLAUDE.md`, por isso as instruções apontam para esse arquivo. Fica a pendência de o Mantic ganhar um `AGENTS.md` (skill `agents-md`).
- **A memória embutida ficou ligada,** que é o padrão.
- **Nenhum canal foi criado.** O antigo «Life Maxxing» está arquivado.
- **MCP do Core desativado no OpenBot (03/12).** A entrada `infinitum-mcp`, cadastrada em 12/11 com `INFINITUM_ACTOR_NAME=claude-code`, faria tudo o que um agente do OpenBot gravasse no Core aparecer como Claude Code. Foi desativada em Loja → infinitum-mcp (a configuração fica, dá para religar). Os agentes Codex ainda recebem o MCP e o infinitum-hook pelo `~/.codex`, que não foi tocado.

## 3. O teste

**Hermes, sessão 1** (no Infinitum, `hermes -p assistant -z …`): pedi para listar skills com a pasta de origem e para gravar dois fatos do Pedro.

- Ele viu 27 skills. Citou 5, todas de `Infinitum/skills/`, e conferiu que não havia cópia em `~/.claude/skills`, `~/.codex/skills` nem nas skills do perfil.
- Gravou em `profiles\assistant\memories\USER.md` duas entradas separadas por `§`, e releu o arquivo depois:
  - «Pedro usa Windows e Mac; a raiz dos projetos é ~/Documents/Projects/Infinitum nas duas máquinas.»
  - «Pedro quer task e decisão citadas pelo nome, com o id entre parênteses (nunca só o id).»
- Acrescentou «nas duas máquinas» por conta própria. Disse de onde tirou: o `AGENTS.md` da raiz, que ele carregou porque a sessão começou dentro do git do Infinitum.

**Hermes, sessão 2** (numa pasta fora do git, sem ler arquivo): «o que você sabe sobre mim, e de onde veio cada item?»

- Ele separou certo as origens. Do `SOUL.md`, a identidade e as regras de estilo. Do `USER.md`, os dois fatos da sessão 1. A memória própria estava vazia, e não havia instruções de projeto.
- **Resultado: a memória atravessou sessões.** O que foi gravado numa sessão apareceu na seguinte, como diz o código (a foto do arquivo é tirada no início de cada sessão).

**OpenBot, Garimpeiro**: pedi para ler as instruções e o recap, escolher 2 das 5 ofertas de cima na tese low ticket v2 e guardar o gosto do Pedro.

- Ele escolheu a Dra. Rô Terapias (variedade de criativos, fácil de reproduzir) e a Sara Fialho (low ticket simples, potencial LATAM).
- Por conta própria, ele leu o caderno `Behmerli/Contexts/pedro-priori/feedback/ofertas-dr.md`.
- Gravou 2 fatos em `openbot.db`, tabela `projection_agent_memories`, com origem `automatic`. Um diz o que o Pedro aprova, o outro o que ele recusa. A tela de configurações mostra «Memórias: 2 salvas».

**OpenBot, Analista**: «sem ler arquivos, o que você sabe do gosto do Pedro?»

- A memória dele estava vazia. **A memória do OpenBot é por agente**: o que o Garimpeiro guardou não chega ao Analista.
- Mesmo assim, ele disse que havia «preferências injetadas no contexto», com o Behmerli como origem. A explicação provável: o infinitum-hook do Codex, que é de usuário, roda também nos agentes do OpenBot que usam Codex. Isso não foi conferido no log do hook.

## 4. O que cada um lembrou, onde gravou e o que duplicou

| | Lembrou | Onde gravou | Duplicou |
|---|---|---|---|
| Hermes | os 2 fatos, na sessão seguinte | `%LOCALAPPDATA%\hermes\profiles\assistant\memories\USER.md` (texto, legível, por máquina) | «task pelo nome com id» repete a pref-001 do `como-eu-gosto.md`, porque o teste pediu isso. Os fatos do `USER.md` também se cruzam com o `AGENTS.md` da raiz |
| OpenBot | não testado em chat novo | `%APPDATA%\OpenBot\openbot.db` (SQLite, por agente) | os 2 fatos resumem o caderno `ofertas-dr.md` e a triagem de 26/11 do Behmerli. É a duplicação que a regra do dono único (seção 3 do README) quer evitar, e ele fez sozinho |

## 5. O que ficou para a semana de uso

- [ ] Hermes: usar no dia a dia para tarefas, hábitos e agenda, e ver o que vai parar em `MEMORY.md` (memória própria, ainda vazia) e em `USER.md`. Ver se a revisão a cada 10 turnos grava sozinha e o que grava.
- [ ] Hermes: conferir `/skills pending` quando ele propuser skill, e confirmar que nada foi escrito em `skills/` sem aprovação (o gate não cobre `write_file`).
- [ ] Hermes: o Pedro ligar uma mensageria (Telegram ou WhatsApp) se quiser o assistente no celular. O login é dele.
- [x] Hermes Desktop instalado em 03/12 pelo instalador oficial (`install.ps1 -NonInteractive -IncludeDesktop`), atalho «Hermes» no Menu Iniciar e na Área de Trabalho (`%LOCALAPPDATA%\hermes\hermes-agent\apps\desktop\release\win-unpacked\Hermes.exe`). O perfil padrão passou a ser `assistant` (`hermes profile use assistant`), então o app, o `hermes` e o painel web abrem no assistente. A pasta `%LOCALAPPDATA%\hermes\memories` é do perfil `default`, vazio; a memória do assistente fica em `profiles\assistant\memories`.
- [ ] Hermes no Mac: depois do `git pull` do `infinitum`, `hermes profile install ~/Documents/Projects/Infinitum/.agents/agents/hermes-assistant --name assistant --alias` e o plugin do Claude. A memória do Windows não vai junto (`hermes profile export` se quiser levar).
- [ ] OpenBot: abrir um chat novo com o Garimpeiro e ver se os 2 fatos voltam; usar os dois agentes numa rodada real do minerador (as 5 do dia).
- [ ] OpenBot: conferir se o infinitum-hook entra nos agentes Codex e decidir se isso é bom (mais contexto) ou ruim (o hook ainda está ligado e é parte do que a história desmonta).
- [ ] Medir no fim da semana: o que cada memória guardou, quanto disso já existia no Behmerli, e se ajudou ou atrapalhou. Depois, levar à peça B o que vale virar regra.
- [ ] Mantic: ganhar um `AGENTS.md` (hoje só `CLAUDE.md`).

## 6. Evidência

- Hermes: `hermes --version` deu `v0.23.6 (2026.9.24) · stable · local a6d60eda2aa6`. O `profile install` deu `✓ Installed 'assistant' v0.1.0`. O plugin foi para `profiles\assistant\plugins\claude-subscription-directsdk-experimental`, `pinned @ 6620f7ca`. As respostas das duas sessões estão nas abas «hermes test 1» e «hermes test 2» do terminal do painel, em 02/12, 23:47 a 23:49.
- OpenBot: as linhas `785f17e2…` e `dc7e7112…` em `projection_agent_memories`, de 03/12, 02:46 UTC. O `AGENTS.md` dos agentes é idêntico ao que foi gravado: o aviso «Atualizou suas instruções» na conversa marcou a minha gravação, e não uma edição do agente.
- Definição do assistente: `.agents/agents/hermes-assistant` no repo `infinitum` (o commit local `687470d` do repo antigo foi descartado ao mover).
