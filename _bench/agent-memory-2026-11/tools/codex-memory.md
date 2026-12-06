# Memória do Codex: estado gerado em `~/.codex/memories`, sem ajuste de pasta, consolidado por um subagente

Produto: Codex 0.163 (app de desktop e CLI, Windows) · código lido `https://github.com/openai/codex` no commit `c32c14c` (main, mais novo que a versão instalada) · documentação `https://learn.chatgpt.com/docs/customization/memories` · lido em 2026-12-02 por um subagente (Sonnet), com o `~/.codex/config.toml` e a pasta local conferidos. Parte da história «Desmontar o harness» (9d19242d), peça B.

## Veredito

Saída: **não usar como dono, e escrever no Behmerli pelo perfil**. O Codex não tem chave para mudar a pasta da memória. Ela mora em `CODEX_HOME/memories` (ou `memories_v2`), e mudar o `CODEX_HOME` leva junto login, config, hooks e sessões. A própria documentação manda tratar esses arquivos como estado gerado e pôr no `AGENTS.md` as regras que sempre valem. Então o caminho é o da peça B: o perfil copiado no `~/.codex/AGENTS.md` traz a seção «Memória», e o Codex grava o item no Behmerli como qualquer arquivo. A memória própria pode ficar ligada e medida, como a do Hermes e do OpenBot, ou ser desligada por duas chaves. Essa escolha é do Pedro.

## O que faz na prática

```
sessão termina ─► fase 1 (ao abrir uma sessão nova, em segundo plano)
                     um modelo lê conversas paradas há 6 h ou mais
                     e grava resumo e memória bruta no SQLite
                          │
                          ▼
                  fase 2: um subagente sem rede consolida
                     raw_memories.md + rollout_summaries/ ──► MEMORY.md, memory_summary.md, skills/
                          │
                          ▼
                  chat novo recebe memory_summary.md (até 2.500 tokens)
```

Quando o usuário pede para lembrar, esquecer ou corrigir algo, o Codex grava uma nota em `extensions/ad_hoc/notes/`, e a próxima consolidação a trata como verdade. A pasta tem um `.git` próprio, usado como base do diff da fase 2.

## Configuração

| Chave | O que faz |
|---|---|
| `[features] memories` | Liga o recurso. Padrão desligado |
| `[memories] generate_memories` | `false`: as conversas novas não geram memória |
| `[memories] use_memories` | `false`: a memória não entra no chat |
| `[memories] version` | `v1` (`memories/`) ou `v2` (`memories_v2/`). Perfil novo nasce em v2; pasta v1 existente continua v1 |
| `max_unused_days`, `max_rollout_age_days`, `min_rollout_idle_hours` e outras | Janela e volume da extração. Padrões diferem entre a documentação e o código |
| `sandbox_workspace_write.writable_roots` | Pastas fora do projeto onde o Codex pode escrever sem pedir |

Não existe `memories.dir`. O desktop também desliga em Configurações › Personalização, e o comando `/memories` desliga por chat.

## Estado nesta máquina (02/12)

- `config.toml`: `[features] memories = true`, `generate_memories = true`, `use_memories = true`, sem `version`, então vale a v1.
- `~/.codex/memories/`: `MEMORY.md` com 149 KB, `memory_summary.md` com 13 KB, `raw_memories.md` com 145 KB, `phase2_workspace_diff.md` com 477 KB e 22 resumos de conversa de 23/10 a 17/11.
- O `memory_summary.md` tem 13 KB, acima do teto de 2.500 tokens (cerca de 10 KB). Inferência: cerca de um quarto é cortado na entrada.
- Não há `sandbox_mode` nem `writable_roots`. O Infinitum e os repos estão como pastas confiáveis.

## Opções para o Codex gravar no Behmerli

| Opção | Como | Custo |
|---|---|---|
| 1. Perfil mais permissão (recomendada) | A seção «Memória» do perfil, copiada no `~/.codex/AGENTS.md` pelo `apply`, manda gravar o item em `Behmerli/Contexts/pedro-priori/memory/`. Para não pedir permissão fora do projeto, o Behmerli entra em `writable_roots` | Depende do modelo seguir a regra. Sem `writable_roots`, cada gravação fora da raiz pede aprovação |
| 2. Desligar a memória do Codex e injetar o Behmerli | `generate_memories = false` e `use_memories = false`, e um hook `SessionStart` devolve o `MEMORY.md` do Behmerli como contexto | Um dono só e sem corte de 2.500 tokens, mas perde a extração automática e volta a depender de hook, que o reset tirou |
| 3. Link da pasta `memories` para o Behmerli (não recomendada) | Junction de `~/.codex/memories` | Põe estado gerado, `.git` e diffs de centenas de KB no repo sincronizado, com conflito entre máquinas. Sem suporte |

## Armadilhas

- Editar `MEMORY.md` do Codex à mão não controla nada: a fase 2 reescreve.
- O resumo injetado é cortado em 2.500 tokens. O que importa sempre vai no `AGENTS.md`.
- O código lido é o da `main`, mais novo que a 0.163 instalada. As notas `ad_hoc` e a v2 podem não existir na versão local.
- Não testado: se o app de desktop respeita `writable_roots` e `[hooks]` igual à CLI no Windows.

## Como testar aqui

1. O Pedro roda o `apply`, que copia o perfil no `~/.codex/AGENTS.md`.
2. Num chat novo do Codex aberto em `systems/infinitum-core`, corrija algo de propósito.
3. Confira se o item caiu em `Behmerli/Contexts/pedro-priori/memory/` no formato da `memory-prune`, e se o Codex pediu permissão para gravar.
4. Se pediu, acrescente o Behmerli em `writable_roots` e repita.

## Fontes

- Código: `codex-rs/features/src/lib.rs:1600`, `codex-rs/config/src/types.rs:60-69, 339-375, 1355`, `codex-rs/core/src/config/mod.rs:1764, 3913-3927, 4719-4725`, `codex-rs/memories/README.md`, `ext/memories/src/lib.rs:16`, `templates/memories/read_path_v2.md`, `memories/write/templates/extensions/ad_hoc/instructions.md` (commit `c32c14c`).
- Documentação: `https://learn.chatgpt.com/docs/customization/memories`, `https://learn.chatgpt.com/docs/config-file/config-reference` (não lida até o fim), `https://learn.chatgpt.com/docs/hooks`.
- Local: `~/.codex/config.toml`, `~/.codex/version.json` e a árvore de `~/.codex/memories` (só tamanhos e cabeçalho).
