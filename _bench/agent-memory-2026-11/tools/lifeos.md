# LifeOS: harness pessoal completa para Claude Code, com um sistema de memória próprio (Cortex) curado por um LLM em segundo plano

Repo `https://github.com/danielmiessler/LifeOS` · commit lido `94bd8f25a2d4375f7e98be17b3a87acee3691be5` (2026-11-18, release 8.761.0 «The One Loop» de 2026-10-27) · licença MIT · stack TypeScript + Bun, hooks do Claude Code, markdown e JSONL em disco · lido em 2026-11-30.

Caminhos abaixo são relativos a `systems/infinitum-benchmark/sources/LifeOS/LifeOS/install/`, salvo indicação.

## Veredito
Saída: **só absorver ideias**. O LifeOS resolve o mesmo problema da peça B (lembrar correções e preferências de um usuário, em arquivos, sem banco), mas por outro caminho: um LLM reescreve a lista inteira de memória a cada revisão, e esquecer é omitir. O código é preso aos caminhos, ao ledger e aos hooks do próprio LifeOS, então portar custa mais do que reescrever. As guardas em volta do LLM (contra apagar em massa, contra erosão lenta, idade calculada por código e não pelo modelo) são as ideias que valem.

## O que faz na prática
[FATO] O LifeOS é uma harness inteira para o Claude Code: system prompt próprio, 54 hooks, um painel local (Pulse), voz e muitos subsistemas (`hooks/` tem 54 arquivos `.hook.ts`, contados em 2026-11-30). A memória, que o autor chama de Cortex, é uma parte dela (`LIFEOS/DOCUMENTATION/Memory/MemorySystem.md:9`).

[FATO] O Cortex desliga a memória nativa do Claude Code: `autoMemoryEnabled: false` (`settings.system.json:314`, `MemorySystem.md:22`). Toda memória passa pelo sistema dele.

[FATO] A memória tem quatro tipos de item: `memory` (fatos curtos, carregados em todo prompt), `idea`, `knowledge` (notas de pessoa, empresa, pesquisa, carregadas por relevância) e `proposal` (proposta de edição de um arquivo curado, como estilo de escrita ou regras operacionais) (`MemorySystem.md:99-108`).

[FATO] A pasta `USER/` guarda os «arquivos constitucionais»: `TELOS/TELOS.md` (missão, metas, problemas, estratégias, num arquivo só desde a migração `8.28.0-telos-consolidate`), `PRINCIPAL/PRINCIPAL_IDENTITY.md`, `WRITINGSTYLE.md`, `DEFINITIONS.md`, `PROJECTS.md`, `CONTACTS.md`, `CONFIG/OPERATIONAL_PREFERENCES.md` e os dois arquivos de memória quente `PRINCIPAL/PRINCIPAL_MEMORY.md` e `DIGITAL_ASSISTANT/DA_MEMORY.md` (`USER/TELOS/README.md:15-30`).

## Arquitetura
```
 conversa no Claude Code (transcript .jsonl em <configRoot>/projects, retenção 30 dias)
   │
   ├─ UserPromptSubmit ─► SatisfactionCapture (regex, sem LLM): nota, elogio, correção
   │                        └─ correção ─► FailureCapture ─► MEMORY/LEARNING/FAILURES/<AAAA-MM>/<data>_<8 palavras>/
   │                                         (Sonnet gera a descrição de 8 palavras)
   ├─ UserPromptSubmit ─► MemoryTurnStart ─► LoadMemory: memória quente + STANDING_FACTS + RECENT CORRECTIONS
   │                                     └─► MemoryRetriever: BM25 sobre KNOWLEDGE/, LEARNING/ e memória quente (sem LLM)
   │                    DriftReminder: contrato de formato antes de gerar (sem LLM)
   │
   ├─ Stop ─► MemoryReviewFire (conta turnos) ─► a cada ≥8 turnos e ≥30 min ─► MemoryReviewer.ts (processo separado)
   │                                                 lê últimas 20 trocas + memória atual
   │                                                 chama Sonnet (nível medium, assinatura)
   │                                                 devolve itens tipados ─► MemorySystem.add()
   │                                                    ├─ memory   ─► MemoryWriter.setEntries (substitui a lista, 48 × 256)
   │                                                    │              guardas ─► ledger cortex-events.jsonl ─► arquivo
   │                                                    ├─ idea / knowledge ─► MEMORY/IDEAS, MEMORY/KNOWLEDGE (append)
   │                                                    └─ proposal ─► fila pending-proposals.jsonl ou aplica se confiança ≥0,70
   ├─ Stop ─► MemoryHealthGate ─► MemoryHealthCheck (avisa, não bloqueia)
   └─ SessionEnd ─► WorkCompletionLearning ─► MEMORY/LEARNING/<categoria>/ (metadados do trabalho, sem LLM)
```

## Como funciona

### Captura: quando grava, quem decide o que gravar, de onde vem o texto
[FATO] O revisor roda no Stop quando a sessão passou de 8 turnos, ou quando a última revisão tem mais de 24 horas, e só se a última revisão global tem mais de 30 minutos (`MemorySystem.md:164-166`, `USER/CONFIG/memory-review.json:3-5`). O hook `MemoryReviewFire.hook.ts` dispara `MemoryReviewer.ts` como processo separado (`hooks/MemoryReviewFire.hook.ts:20-27`).

[FATO] Quem decide é um LLM: o revisor lê as últimas 20 trocas e a memória atual e chama o `Inference.ts` no nível `medium` (`LIFEOS/TOOLS/MemoryReviewer.ts:72`, `:1120`). O nível `medium` é Sonnet pela CLI `claude` na assinatura, por padrão (`LIFEOS/TOOLS/Inference.ts:42`, `:61-70`).

[FATO] O prompt do revisor proíbe gravar estado de tarefa, SHAs, números de PR, «o que aconteceu nesta conversa» e regra cuja única prova é texto de outra pessoa ou do próprio assistente (`MemoryReviewer.ts:574-584`). O prompt também manda escrever fatos declarativos («PREFERENCE: prefere respostas curtas ~explicit») em vez de ordens («RULE: seja curto»), porque uma ordem é relida depois como comando (`MemoryReviewer.ts:525`).

[FATO] Cada entrada leva uma marca de origem: `~explicit` (o usuário disse), `~deduced` ou `~inferred` (`MemoryReviewer.ts:524`).

[FATO] Correções têm um segundo caminho, sem LLM na detecção: o hook `SatisfactionCapture` casa frases de correção («no, that's wrong») e grava um incidente em `LEARNING/FAILURES/` (`hooks/SatisfactionCapture.hook.ts:24-29`, `:53-58`). Um LLM só gera o nome de 8 palavras da pasta (`LIFEOS/TOOLS/FailureCapture.ts:34-35`). Frases como «from now on» e «always/never» viram um registro no store de Upgrades (`SatisfactionCapture.hook.ts:47-51`).

[FATO] O `WorkCompletionLearning` não aprende nada por si. Ele grava, no fim da sessão, um arquivo com título, duração e critérios fechados do trabalho, sem LLM (`hooks/WorkCompletionLearning.hook.ts:218-244`). É registro, não lição.

### Duplicados: como junta, atualiza ou marca contradição
[FATO] O LLM junta duplicados. O revisor recebe a lista atual e devolve a lista inteira desejada com `op:"set"`. O sistema substitui o arquivo por essa lista (`MemoryReviewer.ts:520`). O prompt manda fundir três entradas iguais em uma (`MemoryReviewer.ts:528`).

[FATO] Contradição com prova na conversa: o LLM apaga a antiga e grava a nova, nunca as duas (`MemoryReviewer.ts:526`). Contradição sem prova: o LLM não pode escolher. Ele mantém a mais recente, marca `~inferred` e explica na justificativa (`MemoryReviewer.ts:527`).

[FATO] O código faz uma deduplicação exata por texto normalizado em `validateAndDedup` (`LIFEOS/TOOLS/MemoryWriter.ts:322`). O código não faz deduplicação por semelhança. O autor recusou correspondência aproximada de propósito, porque uma fusão errada fica gravada na superfície mais durável (`LIFEOS/TOOLS/MemoryEntryMeta.ts:42-46`).

[FATO] O `CorrectionReadback` tira duplicados das correções pela descrição de 8 palavras (`LIFEOS/TOOLS/CorrectionReadback.ts:107-109`).

### Confiança e esquecimento: score, peso, decaimento, invalidação, histórico, apagar
[FATO] Não há score numérico nem decaimento por tempo na memória quente. Esquecer é omitir: o que o LLM deixa fora da lista sai do arquivo (`MemoryReviewer.ts:520`, `MemorySystem.md:210-212`). O limite de 48 entradas de 256 caracteres força a poda: com 39 entradas ou mais (80 %), o LLM tem de consolidar antes de somar (`MemoryWriter.ts:81`, `:92`, `MemoryReviewer.ts:529`).

[FATO] O código protege a lista contra o LLM. Uma escrita que deixa menos de 3 entradas, ou que apaga mais de 50 % sem nada novo, é recusada (`ESUSPECT_SHRINK`). Uma escrita que perde 2 entradas ou mais de uma vez é recusada (`ESUSPECT_EROSION`), salvo consolidação declarada, e a consolidação nunca desce abaixo de 24 entradas (`MemoryWriter.ts:100`, `:139-140`, `MemorySystem.md:216`). O autor criou a guarda de erosão depois que 12 regras duráveis morreram em 48 horas na instalação de um usuário (`MemorySystem.md:216`).

[FATO] A idade de cada entrada é calculada por código, nunca pelo modelo: `first_seen`, `last_seen` e `survivals` (quantas revisões a entrada sobreviveu) ficam num arquivo à parte e aparecem no prompt do revisor como `⟨since DATA · survived N⟩` (`MemoryEntryMeta.ts:16-40`). O autor diz que uma data escrita pelo modelo é uma data inventada (`MemoryEntryMeta.ts:24-26`).

[FATO] A confiança existe só nas propostas (`proposal`). A partir de 0,70 a proposta se aplica sozinha, abaixo disso espera o usuário (`USER/CONFIG/memory-review.json:6`). Os tipos `identity` e `operational-rule` nunca se aplicam sozinhos, porque carregam em toda sessão (`memory-review.json:7-8`). Config ilegível desliga a aplicação automática (`MemoryReviewer.ts:94-116`).

[FATO] Histórico: cada escrita entra antes num ledger append-only, encadeado por hash, em `MEMORY/LEDGER/cortex-events.jsonl`. O arquivo de memória é uma projeção do ledger (`MemorySystem.md:218-226`). Edição manual ou commit no git é adotada como evento `memory/adopt` (`MemorySystem.md:224`). Antes de cada escrita, o arquivo anterior vai para um anel de 30 cópias, e `MemoryRestore.ts` volta qualquer uma (`MemorySystem.md:233`).

[FATO] Apagar de verdade é um procedimento manual: tombstone no ledger, depois reescrever o ledger e apagar cópias e snapshots (`MemorySystem.md:227`).

[FATO] As correções expiram por janela: o readback mostra só as dos últimos 30 dias, no máximo 10 linhas e 900 caracteres (`CorrectionReadback.ts:37-39`).

### Recuperação: como a memória volta para o agente
[FATO] Em todo prompt, o `LoadMemory` injeta os dois arquivos de memória quente, os STANDING FACTS e o bloco «RECENT CORRECTIONS — you have already been told these» (`hooks/LoadMemory.hook.ts:109-126`, `CorrectionReadback.ts:131-134`). Subagentes não recebem nada (`LoadMemory.hook.ts:133-138`).

[FATO] Desde a 8.761.0 a injeção é progressiva: entradas `RULE:` ficam no prompt, e entradas `NAME`, `ROLE`, `RELATION` e `PREFERENCE` ficam atrás de um ponteiro para o arquivo, com hash (`hooks/lib/progressive-memory.ts:13`, `:38-51`). A memória quente (~18 KB) chega em pedaços ao longo de turnos seguidos (`hooks/MemoryTurnStart.hook.ts:6-13`).

[FATO] Por relevância, `MemoryRetriever` faz busca BM25 sem LLM sobre KNOWLEDGE, LEARNING e memória quente, top-5 com nota mínima 0,20. Notas de LEARNING pesam 0,7 para não passar à frente de conhecimento curado (`MemorySystem.md:152`, `:178`, `LIFEOS/TOOLS/MemoryRetriever.ts:106`, `:771`).

## O que mudou desde setembro
O clone de setembro estava no commit `5e2f2e8` (2026-09-03). Desde então entrou só a release 8.761.0 (2026-10-27), com 4.624 arquivos mudados (`git show --stat fb9aef4`).

- [FATO] `CorrectionReadback.ts`, `MemoryEntryMeta.ts` e `CortexLedger.ts` não existiam no repo público em setembro (`git diff --shortstat 5e2f2e8 HEAD`: só inserções). O `LoadMemory` foi de 1.2.4 para 1.4.4 e passou a injetar STANDING FACTS e correções recentes (`LoadMemory.hook.ts:9-21`).
- [FATO] `MemoryWriter.ts` ganhou 699 linhas (ledger, adopt, erosão) e `MemoryReviewer.ts` ganhou 539 (contradição sem prova, metadados de idade, limiar por tipo).
- [FATO] O dado do DriftReminder mudou de forma. Em setembro o cabeçalho dizia: 0 % de violação em 168 turnos enquanto o gate bloqueava (10-11 jul.), 61-91 % ao dia em 2.608 turnos quando só registrava (12-31 jul.) (`git show 5e2f2e8:LifeOS/install/hooks/DriftReminder.hook.ts`, linhas 17-18). Hoje o cabeçalho diz o mesmo sem os números: «violations stayed near zero while it blocked and became a majority of turns every day once it only logged» (`hooks/DriftReminder.hook.ts:16-18`). [INFERÊNCIA] O dado continua de um só usuário, medido pelo autor, sem o log público. Vale como sinal, não como estudo.
- [FATO] A leitura de setembro (`_bench/ai-harness-4-eixos/executive-report.md:52`) citava «48 entradas × 256 chars em todo prompt». Isso continua certo para o limite, mas hoje só as entradas `RULE:` ficam sempre no prompt.

## Custo
- Infra: nenhuma. Arquivos locais, Bun, sem banco, sem índice vetorial (`MemorySystem.md:72`).
- [FATO] Escrita: uma chamada Sonnet por revisão, no máximo uma a cada 30 minutos no total, com 20 trocas e a memória inteira no prompt. As revisões bem-sucedidas levavam até 234 s em set. 2026 (`MemoryReviewer.ts:80-91`). Mais uma chamada curta por correção capturada, para o nome de 8 palavras (`FailureCapture.ts:35`).
- [FATO] Leitura: zero LLM. Só leitura de arquivo e BM25 (`MemorySystem.md:152`).
- [INFERÊNCIA] Contexto: até ~24K caracteres de memória quente mais o bloco de correções por sessão, menos com a injeção progressiva.
- Preço: grátis, MIT (`LICENSE`). Não há versão hospedada da memória. A inferência sai da assinatura do Claude, do ChatGPT (via `codex exec`) ou da API (`Inference.ts:61-70`).

## Quando usar e quando não usar
Use como referência de desenho quando um LLM precisa manter uma lista curta de fatos sobre uma pessoa e o risco maior é ele apagar ou inventar. Não use como sistema: ele substitui o system prompt, desliga a memória nativa, instala 54 hooks e colide com o `AGENTS.md`, o Core e o hook do Infinitum. Não serve ao Codex como memória: lá só chega «o que a harness suportar» (`LifeOS/INSTALL.md:69`).

## Para o Infinitum
- Ajuda em: (1) o readback de correções recentes em todo prompt, que o autor criou porque «centenas de correções capturadas» não tinham leitor e as correções se repetiam (`CorrectionReadback.ts:8-11`). É o mesmo buraco que o índice MEMORY.md fecha. (2) Regras de captura prontas para o prompt da poda: fato declarativo, marca de origem, lista do que não gravar, só a fala do Pedro conta como prova. (3) Idade e sobrevivência calculadas por código, que casam com `evidence` e `last_verified` calculados por script. (4) Tipos que carregam em toda sessão (`identity`, `operational-rule`) nunca aplicam sozinhos, o que casa com «o Pedro lê o diff».
- Atrapalha em: o modelo de esquecimento é o oposto da peça B. Lá o LLM decide o que sai, sem score. Aqui um script decide pelo score. Também usa uma lista única de 48 entradas, e a peça B usa um arquivo por item.
- Dependência e como sair: formato markdown com marcadores `<!-- BEGIN ENTRIES -->`, ledger JSONL próprio, Bun, Claude Code. Sair é ler os dois arquivos de memória e o FAILURES. Não há banco nem serviço.
- Confirma ou derruba a peça B: [INFERÊNCIA] Confirma três pontos e põe um em dúvida. Confirma: memória em markdown sem banco, índice pequeno carregado sempre, aprovação humana para o que vira regra. Confirma também que o LLM sozinho erode a memória: o autor precisou de duas guardas de código depois de perder regras (`MemorySystem.md:216`). Isso apoia o score por script. Põe em dúvida: o LifeOS não usa decaimento por tempo, e chega a dizer que `survivals` mede só revisões sobrevividas, não reconfirmação (`MemoryEntryMeta.ts:33-40`). [ABERTO] O −1 a cada 30 dias da peça B pode punir regra boa que só não foi violada de novo. Uma regra que o Pedro não precisa repetir é sinal de sucesso, não de abandono. Vale medir nas 154 correções antes de fixar.

## Como testar aqui
O protocolo de `_bench/lifeos-segundo-cerebro/README.md` (task `6faf2fae`) ainda vale em parte, com quatro ajustes:

1. [FATO] Os caminhos mudaram: o clone está em `systems/infinitum-benchmark/sources/LifeOS/LifeOS`, não em `infinitum-benchmark/sources/...` como diz o prompt pronto do README.
2. [FATO] Isolar só `CLAUDE_CONFIG_DIR` não basta. Os dados pessoais (`USER/`) moram em `LIFEOS_CONFIG_DIR`, padrão `~/.config/LIFEOS`, e o instalador liga `<configRoot>/LIFEOS/USER` a essa pasta (`LifeOS/Tools/LinkUser.ts:10-13`, `:58`, `LifeOS/INSTALL.md:85`). Defina também `LIFEOS_CONFIG_DIR=%USERPROFILE%\.lifeos-bench-data` e passe `--config-dir` nos `Tools/*.ts`.
3. [FATO] A instalação local usa `LIFEOS_SRC=<dir>` no bootstrap `install.sh` (`LifeOS/INSTALL.md:54`). O bootstrap é bash. [ABERTO] Se roda limpo no Git Bash do Windows, sem tocar o `.bashrc` real (ele migra aliases antigos, `INSTALL.md:81`).
4. A pergunta mudou. O protocolo testava USER/ como segundo cérebro em 3-5 dias de uso. Para memória de agente basta um teste curto do revisor:
   - Criar `C:\Users\kadil\.claude-lifeos` e `C:\Users\kadil\.lifeos-bench-data`, instalar com `--config-root` e `--config-dir` (dry-run, depois `--apply`), conferir com `bun Tools/DetectEnv.ts`.
   - Copiar 5 transcripts do Pedro com correções conhecidas para `<configRoot>/projects/bench/`.
   - Rodar `bun LIFEOS/TOOLS/MemoryReviewer.ts review --input <transcript>` em cada um, na ordem, com o perfil isolado (`MemoryReviewer.ts:27-31`).
   - Medir: quantas das correções reais viraram entrada, quantas entradas inventadas, se o readback de correções as trouxe de volta, e o que o revisor apagou entre a 1.ª e a 5.ª rodada (ledger e snapshots mostram).
   - Tempo: ~1 h de instalação e ~30 min de rodadas. Custo: 5 chamadas Sonnet na assinatura. [INFERÊNCIA] O `claude` chamado pelo revisor herda o `CLAUDE_CONFIG_DIR` da sessão. Confirme com o primeiro `--dry-run` que nada cai no `~/.claude` real.

## O que copiar e o que evitar
A licença MIT permite copiar com o aviso de copyright.

- Copiar (texto): as regras do prompt do revisor em `LIFEOS/TOOLS/MemoryReviewer.ts:520-529` (curadoria, fato declarativo, contradição sem prova) e a lista «DO NOT SAVE» em `:574-584`, para o prompt da skill memory-prune.
- Copiar (ideia, reescrever): a guarda de erosão em `LIFEOS/TOOLS/MemoryWriter.ts:100-140`. Na peça B vira uma checagem no diff da poda: recusar poda que remove mais de N itens sem item novo nem aprovação.
- Copiar (ideia): `CorrectionReadback.ts:79-121`, janela de 30 dias, sem duplicados, limite de caracteres, para lembrar as correções recentes em todo chat.
- Copiar (ideia): `MemoryEntryMeta.ts:16-40`, a regra «o modelo nunca escreve data».
- Evitar: o set-overwrite com limite fixo de 48 (força o LLM a apagar coisas boas), a captura por regex de frases em inglês (`SatisfactionCapture`), o `WorkCompletionLearning` (gera arquivo sem lição), e a pilha de 54 hooks.

## Fontes lidas
| Fonte | Confiança | O que tirei |
|---|---|---|
| `LIFEOS/TOOLS/MemoryReviewer.ts` (commit 94bd8f2) | A | Captura, prompt, cadência, limiar de confiança |
| `LIFEOS/TOOLS/MemoryWriter.ts` | A | Limite 48 × 256, guardas de encolher e erosão, snapshots |
| `LIFEOS/TOOLS/MemoryEntryMeta.ts` | A | Idade e sobrevivência calculadas por código |
| `LIFEOS/TOOLS/CorrectionReadback.ts`, `FailureCapture.ts` | A | Readback de correções, janela, deduplicação |
| `hooks/LoadMemory.hook.ts`, `MemoryTurnStart.hook.ts`, `lib/progressive-memory.ts` | A | Injeção por prompt, injeção progressiva |
| `hooks/MemoryReviewFire.hook.ts`, `USER/CONFIG/memory-review.json` | A | Gatilho do revisor e limiares |
| `hooks/SatisfactionCapture.hook.ts`, `WorkCompletionLearning.hook.ts`, `DriftReminder.hook.ts` | A | Captura de correção, registro de trabalho, dado do gate |
| `git show 5e2f2e8:.../DriftReminder.hook.ts` e `git diff 5e2f2e8 HEAD` | A | Números de setembro e o que mudou |
| `LIFEOS/DOCUMENTATION/Memory/MemorySystem.md` | A | Arquitetura, tipos, camadas, ledger, recuperação |
| `LifeOS/INSTALL.md`, `Tools/LinkUser.ts` | A | Isolamento da instalação, `LIFEOS_CONFIG_DIR` |
| `_bench/ai-harness-4-eixos/executive-report.md`, `_bench/lifeos-segundo-cerebro/README.md` | D (nossa leitura anterior) | Ponto de partida e protocolo antigo |
