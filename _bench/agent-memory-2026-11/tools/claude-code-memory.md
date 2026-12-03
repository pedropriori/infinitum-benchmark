# Memória automática do Claude Code: um índice `MEMORY.md` por projeto, que um ajuste (`autoMemoryDirectory`) muda para qualquer pasta

Produto: Claude Code 2.1.331 (binário nativo em `~/.local/bin/claude.exe`, Windows) · documentação `https://code.claude.com/docs/en/memory` (seção «Storage location») · lido em 2026-12-02 por um subagente (Sonnet), conferido por grep no binário e nos arquivos locais. Parte da história «Desmontar o harness» (9d19242d), peça B.

## Veredito

Saída: **usar**. O ajuste `autoMemoryDirectory` no `~/.claude/settings.json` manda o Claude gravar a memória automática em qualquer pasta. Com `~/Documents/Projects/Infinitum/Behmerli/Contexts/pedro-priori/memory`, a mesma linha vale no Windows e no Mac, e o git do Behmerli sincroniza as duas máquinas. O ajuste vale para todos os projetos da máquina, então a memória deixa de ser uma pasta por repo e passa a ser uma só. Duas armadilhas pedem teste ao vivo: o Claude acrescenta chaves próprias ao cabeçalho do item, e uma conversa retomada pode manter o caminho antigo.

## O que faz na prática

O Claude grava uma «lembrança» por arquivo markdown e mantém um índice `MEMORY.md`, uma linha por lembrança. Ao abrir um chat, ele carrega só o `MEMORY.md`, até 200 linhas ou 25 KB, o que vier primeiro. Os arquivos das lembranças ele lê quando precisa. Sem o ajuste, a pasta é `~/.claude/projects/<projeto>/memory/`, uma por projeto e por máquina, compartilhada entre worktrees do mesmo repo. A documentação diz que a memória é local da máquina e não sincroniza.

## Configuração

| Chave | O que faz | Fonte |
|---|---|---|
| `autoMemoryDirectory` | Pasta da memória. Aceita caminho absoluto ou começando com `~/`. Sem variável de ambiente nem caminho relativo | Esquema no binário: «Supports ~/ prefix… Ignored if set in projectSettings… for security». Documentação: lido em qualquer escopo |
| `autoMemoryEnabled: false` | Desliga a memória automática. O comando `/memory` grava essa chave | Documentação e binário |
| `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1` | Desliga por variável de ambiente | Documentação e binário |

Ordem de leitura no código (função no binário): `policySettings`, `flagSettings` (`--settings`), depois `localSettings` e `projectSettings` sob condição, e por fim `userSettings`. O primeiro valor encontrado vale. A documentação diz que o escopo de projeto vale com a pasta confiável, e o esquema diz que ele é ignorado. Para não depender disso, o ajuste vai no escopo de usuário, que é o que o `apply` do reset grava.

## O item gravado no disco

Nas 26 lembranças de `~/.claude/projects/*/memory/`, as chaves contadas foram: `name` 26, `description` 26, `metadata` 22, `type` no topo 4 e `originSessionId` 1. A documentação diz que o Claude acrescenta `modified` (data ISO 8601) a cada gravação. Uma issue aberta pede para o Claude manter chaves próprias do usuário no topo (#100491), o que sugere que ele pode reescrever ou perder chaves como `score` e `evidence`.

## Armadilhas

- **Chaves extras e perdidas.** O `check` da skill `memory-prune` aceita chaves extras. Falta testar ao vivo se o Claude preserva `score`, `evidence` e `destination` ao reescrever um item (Task 9 do plano da B).
- **Conversa retomada mantém o caminho antigo** (#101500, aberta). Teste num chat novo, nunca num retomado.
- **`MEMORY.md` mudado no disco entra uma vez por processo** (#109773, aberta). Um `git pull` no meio da conversa só aparece no próximo chat.
- **Mudar de pasta, compactar ou retomar pode tirar a memória do contexto** (#107024, aberta).
- **Gravar fora do projeto pode pedir permissão** (#79206, #98044). Pasta com link simbólico pede permissão a cada gravação desde a 2.1.280.
- **No modo auto, gravar o ajuste no `settings.json` do projeto foi negado como automodificação** (#95693, fechada). O `apply` grava no escopo de usuário, e quem roda é o Pedro.
- **Limite real de 25.000 unidades UTF-16**, e não 25 KB (#97453). Com acento, o limite chega antes.

## Como testar aqui

1. O Pedro roda o `apply` do reset, que grava `autoMemoryDirectory`.
2. Num chat novo (não retomado), ele corrige algo de propósito.
3. Confira que o item caiu em `Behmerli/Contexts/pedro-priori/memory/` e não em `~/.claude/projects/*/memory/`.
4. Rode `node .agents/skills/memory-prune/scripts/memory.mjs check` na pasta. Os campos que faltam aparecem, e a poda os completa.
5. Depois de uma poda, peça ao Claude para atualizar um item e confira se `score` e `evidence` sobreviveram.

## Fontes

- Documentação: `https://code.claude.com/docs/en/memory` (seções «How it works», «Storage location», «Enable or disable auto memory»).
- Binário local: grep de `autoMemoryDirectory` (8 ocorrências), `autoMemoryEnabled` e `CLAUDE_CODE_DISABLE_AUTO_MEMORY` em `claude.exe` 2.1.331.
- Issues em `anthropics/claude-code`: #87517, #95693, #97453, #98044, #79206, #100491, #101500, #107024, #109773 e os pedidos de sincronizar entre máquinas (#87027, #101522, #81391, #25739, #83831).
- Não lido: o changelog, para saber em que versão o ajuste entrou.
