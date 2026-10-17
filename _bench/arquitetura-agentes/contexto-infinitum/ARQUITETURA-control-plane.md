# Arquitetura do control plane: consolidação

Data: 2026-10-03. Conversa `claude:b6358dc5-5639-4986-b629-b4d6a51ab447` (claude-code@windows). Task «Consolidar a arquitetura do control plane: todo achado vira task ou spec» (7ecc9bd9).

**Status: aprovado pelo humano em 03/10** ("aprovo a tabela, opção B, corrige o hooks/README já"). Tasks da §6 criadas, anexos da §7 gravados, decisão 7ebfa39d aceita com a opção B (§8). Estado operacional (tasks, decisões, próximos passos) continua no Core; aqui fica o desenho e o mapa de destinos.

**Atualização da mesma tarde:** outra conversa entregou em paralelo boa parte do "Agora": migration 007 (fb82870), task_updates (b36f4d5), triage_capture (cf9a0eb), need_human (5bb189f), teto de p1 como aviso (78f1a1b), read_decision/list_decisions (d93bfbe), além da limpeza do backlog, do Dia 13 e da §14(d). Por isso A10 e A31 já estão resolvidos e N6 foi cancelada como duplicata.

Fontes (7): [revisão fase 1](core-control-plane-architecture-review-2026-10-01.md) (R1), [fase 2 do ecossistema](ecosystem-control-plane-deep-dive-phase-2-2026-10-01.md) (R2), [plano de execução](control-plane-execution-plan-2026-10-01.md) (PL), [spec E1](control-plane-run-evidence-spec-v0.1.md) (E1), [specs E2–E9](control-plane-follow-on-specs-v0.1.md) (FS), [Model Router Handbook](model-router-handbook-v1-2026-10-01.md) (HB), [fluxo de trabalho](../../../../infinitum-core/docs/fluxo-de-trabalho-2026-10-03.md) (FT).

## 1. Resumo

- O Core **já é** o control plane: trabalho, sessões, decisões e regras num banco, com MCP para agentes e Atlas para o humano. As pesquisas de 01/10 desenharam uma plataforma para muitos agentes autônomos; a escala real é um humano, duas máquinas e vários chats assistidos.
- 75 achados das 7 fontes, deduplicados: **16 agora** (a maioria já na sequência do fluxo de trabalho), **17 em breve** (depois do fluxo), **33 depois** (spec ou task existente + gatilho) e **9 sem ação** com motivo.
- **O paralelismo já existe**, coordenado à mão: em 03/10 três chats do Claude no Windows trabalham ao mesmo tempo e o humano divide as áreas por instrução ("não mexa em mcp/"). O Core não distingue esses chats: as três tasks reservadas aparecem como `claude-code@windows`. Por isso a reserva por conversa sobe de "E3b, depois" para **em breve**, e a tentativa/aceite (E1) desce para **depois**.
- 7 tasks novas (§6) e 7 ajustes em tasks existentes (§7). O resto aponta para task existente, spec com gatilho, ou "sem ação" com motivo.
- Decisão pendente «Validar o control plane com piloto assistido…» (7ebfa39d): recomendação na §8.

## 2. O que mudou desde as pesquisas de 01/10

| Fato | Efeito na leitura das pesquisas |
|---|---|
| Decidida «Atlas é a interface do próprio Core e usa o domínio do Core…» (d7e186f8) | A escolha de fronteira H2 da E2 está resolvida: biblioteca de domínio, sem API remota. Tasks f0f91ec1 e 995078b1 já existem. |
| Fluxo de trabalho (FT) aprovado em direção, 8 tasks criadas em 03/10 | Readiness, gatilho, fila do humano, triagem atômica e teto de p1 já têm destino. Cobrem A01–A10 da tabela. |
| Chats paralelos na mesma máquina são o uso real | `claude-code@windows` segura «Escrever a regra de skills…» (3efc0f55), «Adicionar a R-24…» (8bfb64de) e esta task, em duas conversas diferentes. Claim por actor não diz qual chat é dono. |
| `checkpoint` ainda grava `ended_at = now()` (`mcp/src/harness/checkpoint.ts:102`); brief e `list_sessions` filtram `ended_at IS NOT NULL` (`brief.ts:113`, `reads.ts:155`) | Nos últimos 7 dias, 21 de 85 sessões têm `ended_at = checkpoint_at`. O brief mostra chat aberto como "última conversa" encerrada. Bug real, pequeno. |
| `costUsd` (`mcp/src/hook/store.ts:102`) soma só modelos com preço | Sessão com um modelo sem preço mostra número parcial igual a total. Preço do sonnet-5-5 e fable-5-1 entrou em 87cc798, mas o problema volta a cada modelo novo. |
| `hooks/README.md:70` ainda diz "O custo do Codex não é calculado" | Doc errado; era o artefato escolhido para o piloto P1. Recomendo corrigir já (§6, N7) e o piloto escolher outro artefato quando acontecer. |
| Não há leitura de decisão no MCP | Esta sessão precisou de SQL somente-leitura para ler o corpo de 7ebfa39d. |

## 3. Desenho alvo

### 3.1 Princípios

1. **Uma regra de domínio, várias portas.** MCP (agentes), Atlas (humano) e, quando houver consumidor, CLI (scripts) chamam a mesma biblioteca do Core (d7e186f8). Casas de produto (Creator, Education, Vault) nunca leem o Core por SQL.
2. **Uma conversa, uma task reservada, uma área de escrita.** Chats paralelos são permitidos quando cada um tem sua task e sua área (ou worktree); schema, contratos e arquivos de regra andam em série.
3. **Evidência proporcional.** `done` aponta para algo que existe (commit, arquivo commitado, URL, id). Aceite separado de entrega só quando houver reviewer ou comparação de tentativas.
4. **Ausente não é zero.** Custo e uso vêm com cobertura (completo, parcial, desconhecido).
5. **Crescer por gatilho.** Cada peça adiada tem a condição que a traz de volta (§4 e task-porta N8). Nada entra por "seria bom ter".

### 3.2 Camadas

```text
                         HUMANO
           decide, aprova, prioriza, lê o cockpit
                 │                        │
            chat (agente)          Atlas (cockpit)
                 │                 raias, need_human,
                 │                 custo, decisões
                 ▼                        ▼
   ┌──────────────── portas finas ─────────────────┐
   │ MCP stdio local        Atlas server actions   │
   │ [CLI: depois, por gatilho]                    │
   └───────────────────────┬───────────────────────┘
                           ▼
   ┌──────────── domínio do Core (biblioteca) ─────┐
   │ task: DoR/DoD, dependências M:N, available_at, │
   │       prontidão, reserva por conversa, release │
   │ session: checkpoint ≠ fechamento               │
   │ capture: triage_capture atômica                │
   │ decision: propor, ler, aceitar (humano)        │
   │ policy, teto de p1, evidência verificável      │
   │ [run/resultado/aceite: depois, spec E1]        │
   └───────────────────────┬───────────────────────┘
                           ▼
          Postgres Neon (RLS) + event (auditoria)

   Execução: Claude Code / Codex com hooks (gates, uso, custo
   com cobertura); worktree por escritor quando o repo é o mesmo.
   [runtime persistente, router, Jev: depois, por gatilho]

   Conteúdo nas casas: Git (código, docs, specs) · Behmerli
   (conhecimento) · R2 (bytes) · ventures (dados de produto,
   publicam saúde para o drift-check, sem SQL cruzado)
```

### 3.3 O que fica de fora do alvo

Runtime de agente próprio, event sourcing, event bus, vector DB, ORM no Core, task manager externo, DSL universal de agentes, tabela de routing. Motivos na §4.9. As portas E1, E4, E5–E9 continuam como specs válidas; mudam de "fila" para "gatilho".

## 4. Tabela achado → destino

Horizonte: **Agora** = na sequência atual (§5.1); **Em breve** = depois do fluxo de trabalho entregue (§5.2); **Depois** = spec + gatilho, revisto pela task-porta N8; **Sem ação** = motivo registrado. "N1…N8" são as tasks novas da §6; "aj." indica ajuste no body de task existente (§7).

### 4.1 Fluxo de trabalho

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A01 | Não existe "pronta"; brief ignora `blocked_by`; 5 tasks presas a tasks concluídas | FT §1 | Agora | «Criar a migration 007…» (72386b20) + «Limpar o backlog…» (30e2e570) | — |
| A02 | `update_task` não muda prioridade, due, bloqueio, done_when | FT §1 | Agora | «Atualizar tasks no checkpoint (task_updates)…» (ebdd1171) | — |
| A03 | Nada cobra progresso na task (G1 cobra a conversa) | FT §1 | Agora | ebdd1171 (aviso do hook) | — |
| A04 | Não existe fila do humano; 6 propostas paradas | FT §1 | Agora | «Criar a tool need_human…» (6ed148d9) | — |
| A05 | Gatilho é texto livre; nada traz a task de volta | FT §1 | Agora | 72386b20 (`available_at`, raia Mais tarde) | — |
| A06 | Triagem sem MCP; destino e consumo da captura em passos separados (Atlas e Dia 14) | FT §1, R2 §2.2, FS E2b | Agora | «Criar triage_capture no MCP…» (cc317b46) | — |
| A07 | Tudo vira p1 | FT, e2878476 | Agora | «Aplicar teto de p1…» (d55ebb37), «Reclassificar as p1…» (00e06ecc) | — |
| A08 | Agentes não seguem o ciclo de trabalho de forma confiável | FT §2 | Agora | «Escrever o playbook work-loop…» (7f67eb66) | depois de ebdd1171 |
| A09 | `claim` ignora a dependência: dá para começar antes do requisito | R1 §4.2, §6.1 | Em breve | N2 (278d055f), aj.: claim recusa ou avisa task na raia `waiting` | a 007 saiu sem isso |
| A10 | `blocked_by` único: sem fan-in, sem checagem de ciclo; dependência entre projetos | R1 §7.2, §17.10 | Resolvido | migration 007 (fb82870): `task_dependency` M:N, recusa ciclo e auto-aresta | modo "resultado aceito" fica na E7 |
| A11 | Atlas escreve com regras próprias (task sem DoR, done sem outcome) | R2 §2.2, FS E2a, FT §4 | Em breve | «Migrar as escritas do Atlas…» (f0f91ec1) + «Reescrever a FOUNDATION §14(d)…» (995078b1) | depois de cc317b46 |
| A12 | Fronteira Atlas/Core: biblioteca ou API remota (H2) | PL §3, FS E2 | Sem ação | resolvida por d7e186f8 | — |
| A13 | Atlas como cockpit: raias, need_human pela UI, matriz, custo | FT §4, e2878476 | Em breve | «F2 Atlas…» (ad6216d5) | depois de f0f91ec1 |

### 4.2 Reserva e trabalho em paralelo

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A14 | Claim é por actor: dois chats do mesmo cliente na mesma máquina não se distinguem | R1 §4.2, FS E3b | Em breve | **N2** | já acontece (§2) |
| A15 | `update_task` não confere o titular: qualquer escritor muda task reservada | R1 §6.1 | Em breve | N2 | — |
| A16 | Não há como desfazer um claim | R1, PL E3a | Em breve | «Permitir desfazer claim acidental…» (67058658) | mesma migration de N2 |
| A17 | Task in_progress de máquina/chat que parou não tem retomada | R1 §6.1, FS E3b | Em breve | N2 (retomada explícita pelo humano, auditada) | — |
| A18 | Lease, heartbeat, fencing | R1 §13.2, FS §8 | Depois | spec FS §8 (E7) | executor persistente ou despacho automático |
| A19 | Worktree fora de `project.paths` não é reconhecida pelo hook | R1 §13.2, FS §8 | Em breve | **N3** | — |
| A20 | Um escritor = uma worktree; paralelo só em áreas separadas; schema e contrato em série | HB §18, §38; R1 §13.1 | Em breve | 7f67eb66, aj. | — |
| A21 | Integração de vários escritores (integrador, checks do conjunto) | R1 §13, FS §8, HB §23 | Depois | spec FS §8 | duas tasks de código paralelas que precisem de merge conjunto |
| A22 | Regra "uma task por sessão" vs reviewer e subagentes | R1 §17.11, R2 §3.1 | Depois | spec E1 §3 (review com task própria, sem mudar R-03) | primeiro review independente registrado |
| A23 | Cada chat abre um processo MCP com pool próprio no Neon | R2 §13 | Depois | sem task | erro de conexão ou compute acordado sem uso |

### 4.3 Sessão, evidência e aceite

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A24 | `checkpoint` grava `ended_at` com a conversa aberta; brief e `list_sessions` filtram por ele | R1 §4.3, E1 §6 | Agora | **N1** | mesmo arquivo de ebdd1171 |
| A25 | DoD aceita texto com cara de ref; `/mapa` do Atlas ficou done sem commit | R1 §6.1, FT §3.3 | Em breve | **N4** | — |
| A26 | `done` ≠ aceito: sem resultado fixado, review e aceite humano | R1 §6.1, E1 | Depois | spec E1; task do piloto se 7ebfa39d for aceita (§8) | ver §8 |
| A27 | Sessão ≠ tentativa: sem `agent_run`, retry, papel | R1 §6.1, E1 §4.1 | Depois | spec E1 | reviewer em uso regular, ou router (E8) |
| A28 | `eval_result` e `judgment` existem sem fluxo no Core | R1 §3 | Depois | «F4 laço de evals…» (1ee95306), «F3 decide() com Jev…» (e9910f78) | retomada de F3/F4 |
| A29 | Contexto sem pin: `read_document` lê o checkout atual; `harness_version` não cobre código e policy | R1 §4.6, §6.3 | Depois | spec E1 (`context_manifest`) | E1 |
| A30 | Decisão `implemented/verified` sem fluxo no MCP | R1 §4.4 | Depois | sem task | veredito do «Dia 14…» (af16ac3b) precisar marcar verified |
| A31 | Não há leitura de decisão por id nem lista no MCP | R1 §10, R2 §6 | Resolvido | `read_decision` e `list_decisions` (d93bfbe); N6 cancelada como duplicata | — |
| A32 | `event` aceita UPDATE/DELETE da role do app | R1 §6.1 | Depois | sem task | primeiro consumidor que use event como registro ou fila |
| A33 | Spool pode reaplicar contagens após queda (inferido); `normalizeFacts` zera estrutura inválida em silêncio | R1 §6.3 | Depois | sem task | contagem duplicada observada |

### 4.4 Telemetria e custo

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A34 | `costUsd` soma só modelos com preço: parcial parece total | R1 §6.2, E1 §7 | Em breve | **N5** | — |
| A35 | Subagentes (`isSidechain`) ficam fora do uso | R1 §6.2 | Em breve | N5 (contar ou listar como ausente) | — |
| A36 | Bases de custo misturáveis (lista, API, assinatura) | R1 §17.5, E1 §7 | Em breve | N5 (rótulo "equivalente de lista" no dado) | — |
| A37 | Modelo e esforço por turno não são gravados | R1 §7.2 | Em breve | «Gravar modelo e esforço por turno…» (2f6b31c4) | — |
| A38 | Custo por task: sessão → tasks tocadas, sem ratear o total em cada uma | FT §3.4, R1 §12.3 | Depois | 1ee95306 (F4), aj. + vista na F2 | N4 e N5 entregues |
| A39 | Custo por task aceita (CPA) | R1 §12.3, FS §6, HB §47 | Depois | 1ee95306 + spec FS §6 | existir aceite (E1) |

### 4.5 Distribuição, herança e skills

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A40 | Cópias de UI (`sync-ui`) e de skills sem origem nem digest | R2 §2.2, FS §4 | Depois | «Estender drift-check…» (88265b90), aj.: check de digest das cópias | primeira divergência ou mudança no sync-ui |
| A41 | Skill: dono ≠ onde está instalada; catálogo leve | R2 §8 | Em breve | «Inventariar processos repetidos…» (00c6729b), «Escrever a regra de skills…» (3efc0f55) | em andamento em outro chat |
| A42 | Herança: verificar o conteúdo de instrução efetivamente entregue a cada cliente | R2 §12.3 | Depois | spec FS §4 (E4a) | cliente novo (Gemini, nuvem) |
| A43 | Prism editável: registrar a revisão usada | R2 §12.4 | Depois | spec FS §4 | E1 |
| A44 | drift-check consulta tabela de venture e mistura check com apply | R1 §6.4, R2 §10.4 | Depois | 88265b90, aj. | próxima mexida no drift-check |
| A45 | Capability report por máquina e adapter (Mac, Gemini) | R1 §17.8, R2 §13 | Depois | bootstrap `--check` (feito) + «F5 receptor OTel…» (5bf6cfb5) | adapter novo |

### 4.6 Interfaces

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A46 | CLI de leitura do Core (whoami, context, task read, doctor) | R2 §11, FS §4 E4b | Depois | spec FS §4; aj. em «Rotinas locais…» (a5f9f9af) | primeiro consumidor sem LLM (rotina, CI, script) |
| A47 | CLI de escrita (run, eval) | FS §4 E4c | Depois | spec FS §4 | E1 + CLI de leitura |
| A48 | Saída estruturada (`outputSchema`) no MCP | R1 §10 | Depois | sem task | primeiro consumidor automático |
| A49 | Aprovação autenticada na fronteira (stage, aceite; `human_quote` não é autenticação) | R1 §6.1, §17.3; R2 §6 | Depois | «Especificar o endpoint MCP remoto de leitura…» (4a0725c5) só leitura; escrita sem task | primeiro cliente remoto que escreva |
| A50 | Decisão local vs global em conflito | R2 §6 | Depois | sem task | primeiro conflito real |

### 4.7 Julgamento, router e runtime

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A51 | Jev em sombra para `capture.triage` | R2 §4, FS §5 | Depois | F3 (e9910f78), aj.: decompor em E5a | cc317b46 pronto e fluxo entregue |
| A52 | Preço e contexto do Jev nas specs divergem do catálogo | R2 §4.1 | Depois | F3, aj. | retomada da F3 |
| A53 | Guia humano de modelo e esforço; handbook é hipótese, não premissa | R1 §7.3, HB | Em breve | «Escrever o guia de modelo e esforço…» (019a37c3), aj. | depois de 2f6b31c4 |
| A54 | Router em sombra | R1 §12, FS §9, HB §11, §17, §29, §43 | Depois | spec FS §9 (E8) | F4 com amostra comparável |
| A55 | Ordem do router: risco antes de categoria; "duas falhas" vira orçamento por classe de erro | R1 §7.3 | Depois | spec FS §9 | E8 |
| A56 | Review independente: contexto novo vale mais que outra família | HB §21, R1 §7.3 | Em breve | 7f67eb66, aj. | — |
| A57 | Runtime persistente (eve, Hermes) | R2 §9, FS §10, 7ebfa39d | Depois | sem task (consequência "sem ação" de 7ebfa39d) | fluxo que precise esperar humano ou evento sem conversa aberta e que rotina local não resolva |
| A58 | Despacho automático, outbox, workflow engine | R1 §14, R2 §3.3 | Depois | spec FS §10 | E9 |
| A59 | Rotinas locais (brief, diário, revisão, triagem, lint) | PL §4 | Depois | a5f9f9af | next_action corrigida por 30e2e570 |

### 4.8 Higiene e documentação

| # | Achado | Fonte | Horizonte | Destino | Gatilho / nota |
|---|---|---|---|---|---|
| A60 | README raiz descreve schema v0; CLAUDE.md do Core manda `record_session`; `hooks/README.md` diz que o custo do Codex não é calculado | R1 §6.4, PL §6 | Agora | **N7** (daf01a83); `hooks/README` §Codex corrigido em 03/10 junto deste documento | não toca `mcp/src` |
| A61 | `echo/package.json` aponta `test/e2e.mjs`, que não existe | R1 §2.1 | Agora | N7 | — |
| A62 | next_actions velhas (F3 esperando conta, F4, F2, Rotinas, Dia 14 "verified") | PL §4 | Agora | 30e2e570 | — |
| A63 | `project.next_step` repete e atrasa o estado das tasks | R1 §6.4 | Agora | 30e2e570 + 7f67eb66 (o work-loop atualiza no fechamento) | — |
| A64 | Echo `/health` não testa o Neon | R1 §2.1 | Depois | sem task | monitor externo |
| A65 | Sem CI versionado | R1 §6.4 | Depois | sem task | segundo escritor de código no Core ou primeiro PR |
| A66 | FKs não garantem a mesma conta entre registros ligados | R1 §6.4 | Depois | sem task | segunda conta |
| A67 | Preferências do humano fora do brief | PL §4 | Agora | «Pôr as preferências do Pedro no brief…» (e9b4c109) | já p1 |
| A68 | Specs de 01/10 tratadas como fila | FT §3 | Sem ação | cabeçalho "proposta; execução adiada" já posto em 87cc798 | — |

### 4.9 Recusados, com motivo

| # | Proposta | Fonte | Motivo |
|---|---|---|---|
| A69 | Tasks em Linear, GitHub Issues ou Jira | HB §13, §42 | O Core já é o work state; duas autoridades brigam (R1 §7.3). |
| A70 | Vector DB | HB §31, R1 §7.2 | grep e o índice da wiki bastam; medir falha de busca antes. |
| A71 | Event sourcing, event bus | R1 §7.2 | Estado corrente já é canônico; sem consumidor de throughput. |
| A72 | ORM no Core | R2 §7 | Não resolve a divergência Atlas/MCP; SQL + RLS + claim funcionam. Reabrir com dor medida. |
| A73 | Runtime de agente próprio, task manager novo, DSL universal, marketplace | R1 §7.2, FS §11 | Hosts já executam; duplicaria loop e estado. |
| A74 | Tabelas `routing_decisions`, `tool_calls`, `lessons` do handbook | HB §30 | `judgment` e `eval_result` cobrem quando houver uso. |
| A75 | Preços e rankings do handbook como premissa | R1 §7.3 | Preço vem de `harness.config.json`, conferido na fonte oficial. |

Contagem na aprovação: Agora 16, Em breve 17, Depois 33 (inclui os "sem task" que têm gatilho), Sem ação 9 (A12, A68, A69–A75). Total 75. Na mesma tarde A10 e A31 foram resolvidos e A09 passou para Em breve (N2).

## 5. Ordem e paralelo

### 5.1 Agora (sequência do fluxo de trabalho, com os ajustes)

Entregues em 03/10 (outra conversa): 30e2e570 limpeza, fb0d0db2 Dia 13, 72386b20 migration 007, ebdd1171 task_updates, d55ebb37 teto de p1, 6ed148d9 need_human, cc317b46 triage_capture, 995078b1 §14(d), e read_decision (d93bfbe). O que sobra do "Agora":

| Passo | Task | Área de escrita | Paralelo com |
|---|---|---|---|
| 1 | «Corrigir documentação e scripts desatualizados do Core» (daf01a83, N7) | `README.md`, `CLAUDE.md`, `echo/package.json` | todos |
| 2 | «Separar o fechamento da sessão do checkpoint» (88dd8533, N1) | `mcp/src/harness/checkpoint.ts`, `brief.ts`, `reads.ts` | 1, 4 |
| 3 | «Dia 14…» (af16ac3b), agora com triage_capture pronta | Core (dados), Atlas | 1, 2 |
| 4 | «Reclassificar as p1…» (00e06ecc) | Core (dados) | todos |
| 5 | «Escrever o playbook work-loop…» (7f67eb66), com anexos A20/A56/A63 | `playbooks/` (raiz) | 1, 2 |

Só o passo 2 toca `mcp/src/harness`.

### 5.2 Em breve (gatilho "fluxo de trabalho entregue": atingido em 03/10, salvo o work-loop)

| Task | Área | Nota |
|---|---|---|
| f0f91ec1 Atlas no domínio do Core (§14(d) já reescrita em 995078b1) | repo Atlas, biblioteca do Core | desbloqueada por cc317b46; abre caminho para a F2 |
| 67058658 release + **N2** (278d055f) reserva por conversa e claim que respeita a raia | `migrations/`, `tools.ts`, harness | uma migration só para as duas |
| **N3** (dad275ed) worktree no hook | `mcp/src/hook` | pode vir antes, se worktrees entrarem no uso |
| **N4** (606d1bb1) evidência verificável no done | `harness/validate`, `scripts/drift-check.ts` | — |
| **N5** (9ef67960) cobertura de custo | `mcp/src/hook` | — |
| 2f6b31c4 modelo e esforço → 019a37c3 guia | `mcp/src/hook`, `playbooks/` | — |
| ad6216d5 F2 Atlas (cockpit) | repo Atlas | depois de f0f91ec1 |

### 5.3 Depois

Tudo marcado "Depois" na §4 volta pela task-porta **N8** (f3ac3c35), que confere os gatilhos em 2026-11-15 ou quando um deles bater antes. Ordem provável quando voltarem: E1 piloto (se aceito, §8) → F4 custo por task/CPA → F3 Jev em sombra → CLI → E7/E8/E9.

## 6. Tasks novas propostas

Todas em `infinitum-core`, `assignee=agent`, `source_ref=git:systems/infinitum-core/docs/ARQUITETURA-control-plane.md`. Nenhuma é p1 (teto da e2878476).

**N1 — Separar o fechamento da sessão do checkpoint** (88dd8533) · fix · p2 · S
- why: checkpoint grava `ended_at=now()` com a conversa aberta; brief e list_sessions tratam chat aberto como encerrado (21 de 85 sessões em 7 dias).
- done_when: checkpoint não grava `ended_at`; o close do hook grava; brief, list_sessions e read_session usam `checkpoint_at` e mostram aberta, encerrada ou desconhecida; sessões antigas intactas; `npm test` passa.
- next_action: Em `mcp/src/harness/checkpoint.ts` tirar `ended_at` do upsert e trocar o filtro em `brief.ts` e `reads.ts`; fazer antes de ebdd1171, que mexe no mesmo arquivo.

**N2 — Reservar task por conversa: claim guarda a conversa e só ela altera** (61ac8804, **substituída** em 03/10 por 278d055f «Mostrar qual conversa está com a task e passar a reserva sem trava»: o humano recusou a trava, que bloquearia sessão nova, reviewer e outro modelo. Desenho decidido em 03/10 após comparar seis opções: «Reserva de task visível sem trava, com release de claimed, in_progress e blocked para open» (6ab5fe5e), opção b; spec mínima no body da 278d055f) · build · p2 · M
- why: claim é por actor; chats paralelos na mesma máquina aparecem como o mesmo dono e qualquer escritor muda task reservada.
- done_when: claim grava a sessão dona; brief e read_task mostram dono, estado e última atividade; outra conversa atualiza e fecha com aviso (não recusa) se a dona está ativa; assumir é explícito e vira evento; release de claimed, in_progress e blocked para open; tasks antigas aparecem "sem conversa"; teste de corrida com rollback; `npm test` passa.
- next_action: Escrever a migration 008 (sessão dona, `session.last_seen_at`, arestas de release) junto com 67058658 e levar o SQL ao humano antes de aplicar.

**N3 — Reconhecer worktree no hook pelo repositório principal** (dad275ed) · fix · p2 · S
- why: o hook acha o projeto por `project.paths`; worktree fora da pasta do repo fica sem brief e sem gates, e chats paralelos precisam de worktree.
- done_when: sessão aberta numa worktree fora de `project.paths` resolve o projeto do repo principal; teste unitário; conferido com uma worktree real.
- next_action: Em `mcp/src/hook/store.ts` (`projectForCwd`), quando o cwd não casar, tentar o caminho de `git rev-parse --git-common-dir`.

**N4 — Exigir evidência verificável no done: commit que existe** (606d1bb1) · build · p2 · M
- why: o DoD aceita qualquer texto com cara de ref; `/mapa` do Atlas ficou done sem commit.
- done_when: `update_task(done)` com hash confere que o commit existe no repo do projeto (repo ausente na máquina = "não verificado", não erro); drift-check acusa task done cujo arquivo citado não está commitado; `npm test` passa.
- next_action: Ler `harness/validate.ts` e o check de DoD; escrever no body como resolver o repo pelo `project.paths` da máquina e levar ao humano.

**N5 — Gravar a cobertura do custo da sessão** (9ef67960) · fix · p2 · S
- why: `costUsd` soma só modelos com preço e devolve parcial igual a total; subagentes ficam fora.
- done_when: a sessão guarda cobertura (completo, parcial, desconhecido) e os modelos sem preço; subagentes contados ou listados como ausentes; brief e Atlas mostram "parcial"; `npm test` passa.
- next_action: Em `mcp/src/hook/store.ts` fazer `costUsd` devolver custo, cobertura e modelos ausentes; gravar em `facts` se couber sem migration.

**N6 — Expor leitura de decisão no MCP** (0e7b16a8, **cancelada**: duplicata de d93bfbe) · build · p2 · S
- why: não há como ler decisão pelo MCP; esta sessão precisou de SQL para ler 7ebfa39d.
- done_when: `read_decision(id)` devolve corpo, status e rastreio; listagem por projeto e status com teto; testes de protocolo.
- next_action: Implementar junto de need_human (6ed148d9), reaproveitando a consulta de propostas.

**N7 — Corrigir documentação e scripts desatualizados do Core** (daf01a83; o item do `hooks/README` já foi feito em 03/10) · content · p2 · S
- why: README raiz descreve schema v0; CLAUDE.md manda `record_session`; `hooks/README.md` diz que o custo do Codex não é calculado; `echo` test aponta arquivo inexistente.
- done_when: os quatro itens corrigidos e conferidos no código; links ok; commit seletivo.
- next_action: Ler `README.md`, `CLAUDE.md`, `hooks/README.md` §Codex e `echo/package.json`; corrigir e levar o diff do CLAUDE.md ao humano.

**N8 — Reavaliar as portas adiadas do control plane** (f3ac3c35) · research · p3 · S
- why: os itens "Depois" desta consolidação só voltam se alguém conferir os gatilhos (R-24).
- done_when: cada item "Depois" da §4 com gatilho conferido; os que bateram viram task; este documento atualizado.
- next_action: Gatilho: 2026-11-15, ou antes se um gatilho da §4 bater. Ler a §4, conferir cada gatilho e propor as tasks.

O aceite de 7ebfa39d com a opção B (§8) criou **N9 — «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)»** (fcf6abd1) · build · p3 · L, com gatilho "Dia 14 fechado, fluxo entregue e N4 em uso" e escopo da spec E1.

## 7. Ajustes em tasks existentes (anexar ao body, depois do OK)

| Task | Anexo | Achados |
|---|---|---|
| «Mostrar qual conversa está com a task…» (278d055f, N2) | claim recusa ou avisa task na raia `waiting` (a 007, já concluída, saiu sem isso; ciclo e auto-aresta ela já recusa) | A09, A10 |
| «Escrever o playbook work-loop…» (7f67eb66) | uma conversa = uma task = uma área; worktree quando dois chats editam o mesmo repo; schema e regras em série; review em conversa nova para task de risco | A20, A56, A63 |
| «Estender drift-check…» (88265b90) | check de digest das cópias do sync-ui; separar check de apply; projetos publicam saúde em vez de SQL cruzado | A40, A44 |
| «F3 decide() com Jev…» (e9910f78) | decompor em E5a (spec FS §5); reconfirmar preço e contexto do Jev no catálogo | A51, A52 |
| «F4 laço de evals…» (1ee95306) | custo por task sem ratear o total; CPA só com aceite, rejeições no numerador (spec FS §6) | A38, A39 |
| «Escrever o guia de modelo e esforço…» (019a37c3) | handbook de 01/10 como hipótese de entrada; preços do `harness.config.json` | A53 |
| «Rotinas locais do Desktop…» (a5f9f9af) | primeira rotina que ler o Core sem LLM dispara a CLI de leitura (spec FS §4 E4b) | A46 |

Todos gravados em 03/10, só no body; next_action e bloqueio intactos.

## 8. Decisão «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d)

### Resumo para o humano

**O que é.** Proposta do Codex (01/10) com duas partes: (1) não adotar agora um runtime persistente (eve, Hermes); (2) fazer um piloto que cria no Core a noção de "tentativa" (`agent_run`), resultado fixado por commit/digest, review em outra conversa e aceite humano separado do `done`. A spec do piloto é a E1: tabela nova, 4 tools novas, extensão do `eval_result`, 3 tasks de piloto (autor, revisor, humano).

**Por que importa.** A parte (1) evita trazer uma plataforma antes de ter o que coordenar. A parte (2) é o que permitiria, um dia, responder "quantas tentativas, qual versão foi aceita, quanto custou a task aceita", base para router e CPA.

**O que a consolidação mostrou.** As dores reais de hoje são fluxo (o que está pronto, fila do humano), reserva por conversa, `done` sem commit e custo parcial. Nenhuma precisa de `agent_run`. A tentativa/aceite só paga quando houver reviewer regular, retries para comparar ou router, e nada disso existe ainda.

### Opções

| Opção | O que acontece | Custo |
|---|---|---|
| A. Aceitar como está | Cria a task do piloto E1 agora, concorrendo com o fluxo de trabalho e a fundação | M + S de trabalho e uma migration nova antes de haver uso |
| **B. Aceitar com o piloto adiado (recomendada)** | Direção vale (sem runtime persistente; contrato antes de runtime). Consequências: spec → sem ação (entregue em 01/10); piloto → N9 p3 com gatilho "fundação fechada, fluxo entregue e N4 em uso"; Jev → F3 (e9910f78); runtime → sem ação | Uma task parada com gatilho; N8 confere |
| C. Substituir por proposta nova | Nova decisão "o Core é o control plane; evolução por gatilho conforme este documento"; 7ebfa39d vira deprecated | Mais uma proposta para ler e aceitar; mesmo efeito prático de B, sem compromisso com o piloto |
| D. Recusar | Perde-se o registro de "não adotar runtime agora" | Volta a discussão eve/Hermes sem critério |

**Recomendação: B.** Mantém o que a proposta tem de certo (não trazer runtime antes de contrato), não compete com a fundação até 23/10 e deixa o piloto pronto para quando houver o que medir. Se o humano preferir não se comprometer nem com o piloto futuro, C.

**Com sim (B):** o agente registra o aceite com a frase do humano (`accept_decision` + `human_quote`), cria N9 com gatilho, e as specs de 01/10 seguem como referência. **Com não:** a proposta vira deprecated e a direção passa a ser só este documento, sem piloto previsto.

**Resultado (03/10):** humano escolheu B. Decisão `decided`; consequências: `spec-envelope-e-consumidores` sem ação (entregue em 01/10 pela 8b33a92a); `piloto-assistido-de-coordenacao` → fcf6abd1; `julgamento-jev-delimitado` → F3 e9910f78 (já ligada); `adocao-de-runtime-persistente-agora` sem ação.

## 9. Rastreio

| Item | Destino |
|---|---|
| Este documento | entrega da task «Consolidar a arquitetura do control plane…» (7ecc9bd9) |
| Tasks novas | N1 88dd8533, N2 278d055f (substituiu 61ac8804), N3 dad275ed, N4 606d1bb1, N5 9ef67960, N7 daf01a83, N8 f3ac3c35, N9 fcf6abd1 (pela decisão); N6 0e7b16a8 cancelada (duplicata de d93bfbe) |
| Anexos da §7 | gravados no body de 278d055f, 7f67eb66, 88265b90, e9910f78, 1ee95306, 019a37c3, a5f9f9af |
| Decisão 7ebfa39d | decided, opção B (§8) |
| hooks/README §Codex | corrigido em 03/10, mesmo commit deste documento |
| Specs E1, E2–E9, handbook | continuam em `docs/` como referência técnica, sem fila; voltam pela N8 |
