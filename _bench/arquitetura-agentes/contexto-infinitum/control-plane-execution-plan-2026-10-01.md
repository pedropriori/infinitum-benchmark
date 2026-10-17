# Infinitum: plano de execução do control plane

> **Status (2026-10-03): proposta; execução adiada.** Ver [fluxo-de-trabalho-2026-10-03](../../../../infinitum-core/docs/fluxo-de-trabalho-2026-10-03.md) §3 — as specs ficam como referência técnica, não como fila.

Data: 2026-10-01. **Proposta de planejamento para revisão humana. Não é decisão aceita nem autorização para implementar.** Task: **Planejar entregas e specs do control plane do Infinitum**, `8b33a92a-6862-45bd-9344-13f4dd1ff13d`. Conversa: `codex:01a0f85c-5fa5-7a52-8b9e-1fda834acf85`.

## 1. Direção e primeira entrega recomendadas

**[RECOMENDAÇÃO] Entregar primeiro um contrato pequeno de tentativa, resultado e aceite, por MCP local, e exercitá-lo numa correção documental real.** Um escritor por vez; revisão em outra conversa e task; confirmação humana do artefato exato. Em seguida, alinhar os escritores Atlas/MCP e tratar recuperação explícita. Distribuição, CLI, Jev e avaliações são entregas distintas. Router e runtime persistente ficam condicionados à evidência das anteriores.

O objetivo do plano delimitado é chegar a **coordenação assistida verificável**: resultado reconstruível, escritores com o mesmo contrato, reserva recuperável, duas capacidades distribuídas com origem, CLI pequena e um julgamento Jev em sombra medido. Dois escritores e runtime persistente são expansões com portas próprias; não são requisitos para declarar esse ciclo concluído.

```text
agora: plano + specs → decisão da direção → autorização da E1
                                             │
                                             ▼
                                    E1 run/evidência
                                             │
                                             ▼
                                    P1 piloto documental
                                             │
                       ┌─────────────────────┼──────────────────────┐
                       ▼                     ▼                      ▼
                E2 escritores         E3 recuperação          E6 avaliações
                       │               explícita                    │
                       ├───────────────┬────────────────────────────┤
                       ▼               ▼                            │
                E4 distribuição   E5 Jev em sombra                   │
                       │               │                            │
                       ▼               ▼                            │
                E4 CLI pequena    F3: decidir próximo tipo           │
                       └───────────────┴───────────────┬────────────┘
                                                     ▼
                               fechamento do ciclo assistido (C1)
                                                     │ nova necessidade/aceite
                      ┌──────────────────────────────┼─────────────────┐
                      ▼                              ▼                 ▼
                E7 dois escritores             E8 router sombra   E9 persistência
                (ownership completo)           (amostra útil)     (fluxo necessário)
```

As setas exprimem dependências de entrega, não datas nem `blocked_by` já gravados. E5 pode começar por dataset e rubrica antes da E1/E2; **aplicar** destino automático não faz parte de E5. E4 pode inventariar distribuição antes de E2; CLI de mutação depende do domínio comum. E9 requer E7 se o fluxo tiver escritores concorrentes, e E8 só se seleção de modelo for necessária; nenhum dos dois é dependência universal de um fluxo persistente de leitura.

## 2. Documentos e autoridade

Lidas integralmente: [revisão do Core, fase 1](core-control-plane-architecture-review-2026-10-01.md), task **Analisar Core como control plane multi-agent vendor-neutral**, `9750054f-90e2-46b8-8386-de4c712c92a3`; e [aprofundamento do ecossistema, fase 2](ecosystem-control-plane-deep-dive-phase-2-2026-10-01.md), task **Aprofundar arquitetura do control plane no ecossistema — fase 2**, `e5fe75f4-150c-4a4d-b371-8047fa20efd7`.

Especificações deste plano:

- [E1: spec mínima de run, resultado e aceite, incluindo P1](control-plane-run-evidence-spec-v0.1.md).
- [E2–E9: specs das entregas seguintes e portas de expansão](control-plane-follow-on-specs-v0.1.md).

`docs/` deste repo é o destino das propostas técnicas do Core; não se cria uma cópia no vault. A D-23 distingue visão de produto no vault de documentação técnica/ADR no repo dono. Tasks, prioridades, dependências correntes, aceite de decisões e próximos passos continuam no Core. As tabelas abaixo são **snapshot de reconciliação datado e rascunhos propostos**, não uma fila editável alternativa. Depois do aceite, o Core é atualizado; a spec permanece contrato versionado.

Não foi criado um novo sistema de orquestração. Core guarda trabalho/governança/metadados; Git guarda código/docs; Behmerli guarda conhecimento/procedimentos; runtime executa; Atlas apresenta e solicita operações. Prism e Identity continuam donos das capacidades reutilizáveis; ventures continuam donas de seus dados. Core indisponível bloqueia novas reservas e autorizações; não deve parar a leitura de aulas do portal.

## 3. Reconciliação das decisões

**[FATO]** `whoami` confirmou `codex@windows`; o brief foi atualizado por MCP. A listagem integral do Core trouxe 110 tasks antes de criar a task deste planejamento. Decisões de Core/ecossistema foram listadas em transação `READ ONLY`, pela role `infinitum_core_app`, conexão direta e contexto RLS de conta. Foram lidos os corpos completos das decisões indicadas abaixo, além do status das demais propostas. Não houve aceite, supersession ou alteração de prioridade.

| Decisão lida integralmente | Estado consultado | Consequência para o plano |
|---|---|---|
| D-01: A fundação operacional vem antes de qualquer feature — `e06f9a12-f144-48b8-aa7c-981f72d3b586` | decided | Preservar o fechamento Mac/Dia 14; o novo programa não redefine o que falta para concluir a fundação. |
| D-22: FOUNDATION autorizada — `346e53a6-0eca-4da0-9dca-f5047be0ee30` | decided | Sua autorização não cobre automaticamente nova entidade run ou novos executores. FOUNDATION §16 adiava run; a E1 propõe antecipá-lo por uma necessidade demonstrada. |
| D-23: Fonte de verdade por documento — `aa6b0e50-7b11-4f88-9470-42b4a2ad0faf` | decided | Specs técnicas no repo dono, sem estado operacional paralelo ou migração de acervo. |
| D-30: Evals e feedback — `8944790c-49f5-4396-a1f7-3731d753f72f` | decided | Juiz identificado, régua curta de até seis critérios; eval gera proposta de melhoria, nunca mudança automática de regra. |
| D-31: Autonomia por classe — `2144957c-90aa-4e87-ae19-1ff855acd69f` | decided | Esta sessão autoriza planejamento. Migrations, pacote compartilhado, custo recorrente e efeitos externos precisam de escopo próprio. |
| D-33: HARNESS v0.2 — `1a8be17c-6d1c-48fd-aefb-4fad1a266b8c` | decided | F2/F3/F4/F5 são compromissos existentes; decompor, sem duplicar nem cancelar o restante por conveniência. Reusar `eval_result` e `judgment`. |
| Memória em duas metades — `4c9cf806-1a45-4bc0-addd-4fea9c28ead2` | decided | Core recebe envelope/ref; conhecimento e resultados de produto continuam nas casas. Discord/rotinas já têm destino no backlog. |
| D-12 revista — `5b0c7792-f697-4be1-ba7f-be834970439e` | decided | Leitura de dependências é permitida quando útil, sem inflar brief; não equivale a autorização de enviar dados a qualquer provedor. |
| Piloto antes de runtime persistente — `7ebfa39d-1d04-4eba-9d51-c4499dce5ff2` | proposed | Direção recomendada; preparar consequência de spec já entregue e consequência de piloto futuro, sem aceitar por inferência. |
| Bootstrap em machine/ — `b2a24c88-966e-4d2b-96da-002b0d9a78b9` | decided na conferência final | Aceita em outra conversa às 17:06Z durante este planejamento; inclui Bitwarden/secrets.ts. Estender manifesto existente na E4, sem recriar instalador ou transporte de segredos. |
| Perguntas do checkpoint sem teto e sem virar task; só adiada com gatilho vira — `d88ea36a-2222-47bc-a875-627c162e058f` | decided na conferência final | Nova decisão e código `8b758c4` da outra conversa. E1 preserva esse contrato ao corrigir lifecycle; não introduz conversão automática de perguntas para tasks. Processo MCP já aberto pode estar no contrato anterior. |
| Prioridade por importância/due e teto de p1 — `e2878476-feab-4097-95e8-1960c7bc2503` | proposed | Não aplicar teto nem reclassificar prioridades. A ordem recomendada abaixo é análise, não nova policy. |
| R-24 constitucional — `a7fe02d3-30d1-436c-8eeb-b9a6cfe595dc` | proposed | O mecanismo de rastreio já existe; isso não autoriza editar a constituição nem declarar a regra aceita. |

**[ABERTO relevante à E2]** FOUNDATION §14(d) diz que uma casa precisar ler Core por SQL falsifica a fronteira; seus diagramas colocam Atlas atrás do MCP. O Atlas atual usa SQL e duplica validação. A fase 2 recomenda biblioteca/função/API comum, mas essa recomendação não pode substituir o critério aceito silenciosamente. Recomendo distinguir **SQL de domínio mantido pelo Core** de **SQL de domínio reimplementado pelo consumidor**, permitindo uma biblioteca server-side versionada no Atlas. A E2 fica com essa escolha de fronteira pendente; alternativa é transporte remoto autenticado para comandos do Core. As duas opções e o impacto estão na spec E2. Isso não bloqueia E1 local.

## 4. Backlog lido integralmente: cobertura, duplicação e deriva

Cada task citada nesta seção teve `read_task` completo. Estado é o observado em 2026-10-01, não certificação de implantação. Dados de outcomes anteriores são evidência registrada; só código/arquivos citados como reconferidos foram observados nesta sessão.

| Task existente e UUID completo | Estado / prioridade | Reuso e correção recomendada |
|---|---|---|
| Analisar Core como control plane multi-agent vendor-neutral — `9750054f-90e2-46b8-8386-de4c712c92a3` | done / p2 | Pesquisa entregue; não reabrir para implementação. |
| Aprofundar arquitetura do control plane no ecossistema — fase 2 — `e5fe75f4-150c-4a4d-b371-8047fa20efd7` | done / p2 | Pesquisa entregue; este planejamento resolve o pedido de retomada, não o aceite da direção. |
| F1.5 Verificação da F1: sessão real no Claude e no Codex — `54de36d2-e3c3-4577-a7e3-0e4e7c0c0f13` | done / p1 | Não repetir como nova entrega. Body ainda tem “Falta”; outcome posterior comprova fechamento. P1 corrige a descrição obsoleta em hooks/README. |
| Construir o bootstrap de máquina: manifesto, bootstrap e checagem de igualdade — `364d0b09-090c-4b7d-805d-c523cf20f9c4` | done / p1 | Entregue em `b628c87` no Core e `e20b757` na raiz; repo Core atual `b628c874983d0d589c2d2163f3d82221e852e71b`. E4 só acrescenta revisão/capacidade efetiva. |
| Dia 13 — primeira sessão real via Core no Mac — `fb0d0db2-5fe4-4626-8c90-e270edca0bf8` | open / p1 | Continua faltando Mac real e evidência de retomada. Na releitura final, body registra actor codex/mac criado e bootstrap aceito; next_action agora aponta secrets.ts/Bitwarden e machine/README. Actor criado é evidência registrada, não teste do Mac. Clone simulado não fecha essa task. |
| Dia 14 — teste do §14 gravado como decisão — `af16ac3b-ff01-4b83-943f-1e2088729e6e` | open / p1 | Depende do Dia 13. Novo ciclo não bloqueia esse fechamento. Body fala decision verified; agente deve produzir proposta/evidência e humano resolve aceite, sem marcar verified sozinho. |
| Revisar o critério de falsificação §14(a): 6 semanas sem fundação pronta — `4f282d11-00b0-4a81-8c99-e5f296f5e202` | open / p2; due 23/10/2026 | Compromisso temporal real. Reservar primeiro a capacidade para Mac/Dia 14; não substituir esse prazo por cronograma inventado do control plane. |
| Subir a retenção de transcripts para 90 dias no Windows e no Mac — `d413ccd6-cb15-4dff-8bd5-fc99e4175109` | open / p1; due 08/10/2026 | Risco de perda de raw registrado no why. Resolver autorização/config em sua sessão. E1 exige resultado/log durável, sem depender de retenção integral nem aplicar config agora. |
| F2 Atlas: tasks, raia Precisa do Pedro, Observatório e fila de anotação — `ad6216d5-ab07-4d88-b41a-2fd140fb7abd` | open / p2 | Guarda-chuva existente: extrair E2 dos caminhos de escrita e E6 da exibição de resultado/cobertura. Telas, kind de projeto e Observatório amplo continuam em F2. Decidir pela UI não está entregue pelo aceite no chat. |
| Criar o specimen vivo e completar ui/ em atomic design antes da F2 — `683b5407-f607-4390-bfa5-8bcf5b31bfc9` (Identity) | open / p2 | Dependência de UI explicitada no body da F2, ausente em blocked_by. Verificar estado real antes de desenhar. Não bloqueia domínio nem E1 sem UI. |
| Permitir desfazer claim acidental de task no Core — `67058658-23e8-411c-9350-3ce3fe8f609b` | open / p1 | Reusar **sem ampliar** para recovery inteiro: release de claimed próprio e limpeza atômica. Ownership por conversa, reclaim de in_progress e fencing são outra entrega E3/E7. |
| F3 decide() com Jev, worker assíncrono e triagem de captura — `e9910f78-a6f6-4e3e-a649-a8e6ca28dc53` | open / p2 | Reusar para E5 sombra. Conta concluída torna “esperar a conta” obsoleto. Body mistura digest, handoff, risco, classificação, triagem e ventures; filhos por consumidor, não um decide universal em E1. |
| Decidir e criar a conta do Jev — `12d001f9-9b79-4de6-b9b5-f9d07a8242a1` | done / p1 | Não criar outra conta. Outcome registra gateway e teste em português; não prova credencial/crédito/retention atuais. Next_action ainda cita rotação cancelada. |
| Trocar os segredos colados no chat — `73e7dedf-93f0-46db-9563-c9ca23fd447c` | cancelled / p1 | Humano decidiu não trocar agora. Não reabrir sem fato novo; E5 verifica configuração sem imprimir segredo. |
| F4 laço de evals: suíte multi-cliente, revisão semanal e lições — `1ee95306-a4a9-4245-9893-e39e0733acf3` | open / p3 | Reusar para E6. O horário semanal bloqueia agendamento, não checks/review mínimos da E1. Codex e Dias 13/14 já têm tasks; não duplicá-los. |
| Escolher o horário da análise de erro semanal (30 min) — `e9b0fbc0-46dc-49a5-87cb-5e6c95ff0a25` | open / p2 | Decisão humana necessária à recorrência, não ao plano nem ao piloto assistido. |
| F5 receptor OTel, adaptador Gemini e Laya em sombra — `5bf6cfb5-a0db-49c8-a0d3-f4a7099615e5` | open / p3 | Adiar pacote completo. Observações manuais com unknown bastam para E1; não exigir OTel/Laya para publicar evidência. |
| Conferir o que vale na conta: Gemini CLI grátis ou Antigravity CLI — `59d3a698-6551-48f7-a37e-503b0e81dfe2` | open / p3 | Revalidar premissas com fonte atual quando retomar. E1 suporta apenas hosts existentes; não depende de Gemini. |
| Gravar modelo e esforço por turno na sessão (Claude e Codex) — `2f6b31c4-79a8-4aef-a93c-97b61da00d10` | open / p2 | Reusar em E6 como coleta de configuração; run registra desconhecido agora. Somar por turno não resolve sozinho atribuição por tentativa. |
| Escrever o guia de modelo e esforço por tipo de trabalho — `019a37c3-62c5-4965-bbdd-b1094b5f87d7` | open / p2 | Reusar como guia humano v0/v1; não renomear para router. E8 é contrato novo e condicionado à amostra. |
| Pôr as preferências do Pedro no brief de toda sessão — `e9b4c109-94a6-44bf-950b-772892b81378` | open / p1 | Reusar para conteúdo entregue por hook/MCP. Proveniência E4 se compõe com essa task; não criar outro carregador de preferências. |
| Implementar preset compartilhado de tipagem estrita nos repos — `ed45c6bc-42ce-4ca4-82a7-cf0d93e80943` | open / p2 | Distribuição já tem proposta por cópia/hash. E4 fornece contrato de origem/adoção; não recodifica os presets nem faz rollout em todos os repos. |
| Rotinas locais do Desktop: brief, diário, revisão, triagem e lint — `a5f9f9af-a9a7-4515-aa5c-7e1a1589e112` | open / p2 | Depende formalmente de webhooks já done; faltam execução/autorização dos efeitos. Adiar as cinco rotinas até fluxo determinístico e evidência; não criar automação agora. |
| Bot do Discord no Echo: ler o #inbox na triagem e rota de Interactions — `9ff26e1b-f20e-4855-af45-15eba76ccfbf` | open / p2 | Desenho escolhido já dispensa Hermes. Permissão do bot ainda é próximo passo humano. Não substituir por runtime persistente apenas para habilitar E9. |
| Especificar endpoint MCP remoto de leitura do Core para rotinas na nuvem — `4a0725c5-2549-4a21-8d9d-d232ae8e8358` | open / p3 | Reusar pesquisa de leitura/autenticação em E9. Não ampliá-la silenciosamente para escrita/dispatch remoto. |
| Propor TRIAGE_CONFIDENCE_MIN com duas semanas de triagem — `59a17f9f-ccd4-4b37-9deb-ebeb17582e1d` | open / p3 | Continua dependendo de confirmações por duas semanas. Amostra de 16 em sombra não basta para fechar policy/autonomia. |
| Estender drift-check: cross-check core.*, repos não commitados, severidade — `88265b90-4480-4f26-b49a-3d1e925737b8` | open / p3 | Reusar para diagnóstico/report separado de apply e divergências. Não executado nesta sessão: pode escrever tasks e consultar ventures. |
| Rastreio decisão/spec → backlog: nada decidido fica sem task — `cc32409c-62ce-491e-acde-6374409e88c1` | done / p1 | Reusar mecanismo de aceitação; não criar novo sincronizador backlog/docs. |
| Dar ao Pedro um jeito de aceitar decisão sem SQL — `b4838156-f958-4cde-85e4-6e8ce5c09a68` | done / p1 | Entregou chat + human_quote + G9, sem botão/CLI. E1 reusa esse limite local para aceite de resultado; remoto requer identidade comprovada. |
| Perguntas do checkpoint sem teto e sem virar task; só a adiada com gatilho vira — `5db0ae0b-e779-4994-b0f0-565cf1602109` | done / p1; criada por outra conversa durante a sessão | Reuse preservado: todas as perguntas na session, brief mostra N, deferred com gatilho vira task. Código e testes entregues; outcome diz que processo MCP novo ainda não foi observado. Não duplicar esse ajuste em E1. |
| Atualizar cabeçalho de status da FOUNDATION-SPEC por dia do plano — `7602426d-b3c0-4f8b-8ced-ae24c3dcf7a3` | open / p3 | Reusar documentação de fundação; não incluir no piloto pequeno nem declarar fundação completa. |
| Rodar experimento de 14 dias da wiki — `4b8c899e-3034-4640-ac8a-dc37226923f6` | in_progress / p1 | Pertence a outro actor; não tocar. Next_action menciona pilotos/índice que a listagem já dá como done; isso remove bloqueio técnico, não aceite editorial. |
| Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem — `006d6f9f-8201-4d17-8d59-c03070a37cd4` | open / p2 | Bloqueio humano da wiki continua. Não usar conclusão da pesquisa ou novo contrato para destravar editorialmente. |

**Duplicações evitadas:** conta Jev, bootstrap, F1.5, cadastro de decisão e rastreio já têm entrega; releases de claim, F2/F3/F4/F5 e guia humano já têm tasks. Não foi encontrada task aberta específica de envelope/piloto/planejamento na listagem completa; só esta task de planejamento foi criada e assumida.

**Próximos passos propostos para a retomada, sem editar registros alheios agora:** F3: “Decompor F3; verificar configuração do gateway e propor capture.triage em sombra conforme E5, sem worker automático.” F4: “Separar checks/review por resultado do agendamento semanal; usar E6 e manter horário como bloqueio só da recorrência.” F2: “Separar comandos de escrita E2 e leitura de resultado E6; verificar specimen antes das telas.” Rotinas: “Confirmar permissões/efeitos e receita determinística; implementar uma rotina verificável antes das outras.” Bootstrap: nenhuma nova implementação base. Prioridades e bloqueios no banco permanecem como consultados; as limitações de `update_task` não permitem aqui editar `blocked_by`/priority por esse caminho.

## 5. O que fazer agora, depois e adiar

S = até uma sessão delimitada; M = algumas sessões; L = trabalho que deve ser dividido. Estimativas são faixas relativas de planejamento, não promessa de horas. A ordem reduz risco/dependência; não altera `priority` no Core.

| Trabalho | Importância / urgência | Risco / esforço | Ordem recomendada e motivo |
|---|---|---|---|
| Mac, Dia 14 e retenção existentes | Alta; 08/10 e 23/10 já registrados | M; perda de evidência/fundação incompleta | Proteger capacidade para esses compromissos. Podem avançar em sessões próprias enquanto se decide E1. |
| E1 + P1 | Alta; habilita medir entregas | M + S; schema novo, mas um consumidor local | Primeira entrega do novo programa; resolve unidade de execução/aceite antes de ampliar executor. |
| E2 contrato dos escritores | Alta; divergência observada agora | M; impacto em Atlas/MCP e governança | Segunda entrega; pode preceder E1 se a próxima necessidade real for triagem no Atlas. Não fazer E1 depender de redesenhar toda F2. |
| Release próprio existente + E3 | Alta; p1 já registrado | S para release, M para owner/reclaim | Release pode sair numa sessão própria antes de E1; ownership completo é obrigatório antes de dois escritores/recovery, não antes do piloto serial. |
| E4 distribuição + CLI | Média/alta para adoção | M, dividida; deriva de cópias | Estender bootstrap e registrar conteúdo carregado. CLI de leitura/doctor pode antecipar; mutação depende dos mesmos comandos. |
| E5 Jev em sombra | Média; conta já criada | M; privacidade/calibração | Dataset pode iniciar independentemente; nenhum aceite de task depende de Jev. Sem prazo inventado. |
| E6 qualidade/Atlas mínimo | Alta para concluir C1 | M; métricas enganadoras | Reusar F4/F2 e dados de E1; expor cobertura e review sem esperar toda suíte multi-cliente. |
| E7 dois escritores | Condicionada a demanda de paralelismo | L; reserva antiga, fan-in, conflito | Só depois de E1/E2/E3/E4 e integração testável. Sem dispatcher automático nessa entrega. |
| E8 router em sombra | Condicionada a dados comparáveis | M; medir custo incompleto pode piorar decisão | Guia humano pode avançar antes; router só com cohort/rubrica/capacidades. Sem escolha automática universal. |
| E9 um runtime persistente | Condicionada a espera/canal real | L; auth, replay, cancel, custo | Escolher só um candidato depois de comparação com baseline; não é requisito para bot fino nem para Jev. |
| ORM, event bus, vector DB, DSL universal, novo task manager | Necessidade ainda não demonstrada | Alto custo de manutenção | Sem ação neste plano. Preservar SQL, índices/ponteiros e runtimes existentes. |

O fato de E2/E6 conterem parcelas de uma p2/p3 não rebaixa nem promove essas tasks. É uma proposta de sequência e decomposição que precisa ser registrada quando o escopo da entrega for autorizado. Sem metas numéricas novas de custo/acerto convertidas em gate por conveniência.

## 6. P1: trabalho e unidade de aceite concretos

**Piloto escolhido:** corrigir apenas as afirmações obsoletas da seção Codex em `hooks/README.md`: origem do uso, preço de lista como estimativa com cobertura, estado da verificação F1.5 e limites. Não alterar instalação de hooks, retenção, preços, parser, gates, constituição ou status de fundação.

**Problema reconferido:** a linha 70 ainda diz “O custo do Codex não é calculado” e aponta F1.5 como verificação futura. `store.ts:102` calcula modelos precificados; F1.5 está done; o código retorna soma parcial se algum modelo não tiver preço. A correção precisa ensinar isso sem prometer custo total ou faturamento. Não é uma spec extensa de produto nem uma refatoração disfarçada.

**Unidade de aceite:** uma revisão de documento, identificada por commit completo + SHA-256 do arquivo, que atende aos seis critérios de P1 e é considerada clara/utilizável pelo Pedro. Checks e parecer são necessários; somente o registro humano sobre esse digest declara aceite. Merge/publicação não integra a unidade. `task.done` indica entrega documental; aceite fica separado. O piloto pode terminar entregue e ainda awaiting-human.

**Execução:** autor em uma task/conversa; revisor em task/conversa própria, com spec, base/head, diff e evidência, sem histórico do autor. Não exige fornecedor diferente. Um ensaio de cancelamento antes de escrever, seguido de nova tentativa serial, demonstra a ligação de retry sem inventar falha do modelo. Reenviar registro do mesmo resultado prova dedupe. Revisão de digest antigo deve ser recusada como suporte para aceitar o novo. A spec E1 detalha o roteiro, checks e falhas.

**Limite de evidência:** P1 prova rastreabilidade/aceite no fluxo assistido; não prova qualidade em código, performance de vários modelos, exclusão de escritores, rollback externo, economia de API ou recuperação automática. Se P1 falhar, corrigir E1 antes de ampliar; não escolher modelo mais caro para esconder falha contratual.

## 7. Tasks propostas, existentes e consequências pendentes

Os IDs E1–E9/P1/C1 são referências desta proposta, **não UUIDs de tasks criadas**. As tasks novas abaixo são rascunhos com título, porquê, entregável, done_when e dependências. Ao materializar, recebem `source_ref` da decisão/spec adequada, links destas três entregas documentais e `next_action` concreta. Não criar guarda-chuva novo competindo com F2/F3/F4/F5.

| Ref / título proposto | Porquê e entregável | done_when | Dependência / ordem |
|---|---|---|---|
| E1 — Implementar contrato mínimo de run, resultado e aceite no Core | Distinguir tentativa de conversa e entrega de aprovação; domínio + MCP + delta aditivo aprovado | Critérios A1–A6 da spec E1, legado legível, testes/rollback e caminho MCP real passando | Direção + autorização concreta de E1/schema; 1ª entrega. |
| P1a — Corrigir documentação de custo e verificação Codex nos hooks | Artefato real de baixo risco para validar E1; um commit documental | Seis critérios P1, registro de duas tentativas seriais e resultado imutável; testes do repo e links | E1 operante; uma task de escritor. |
| P1b — Revisar a documentação Codex do piloto sobre o resultado exato | Evitar autoaceite; parecer independente ligado ao digest | Parecer com seis critérios, findings e evidência; avaliação registrada no resultado correto; sem editar task do autor | P1a submitted; task própria de review. |
| P1c — Avaliar o resultado documental do piloto do control plane | Utilidade e autorização de aceite são humanas | Pedro aprova/rejeita digest específico; registro de aceite ou necessidade de revisão | P1b; tarefa humana futura, sem forçar aprovação para fechar entrega técnica. |
| E2a — Unificar comandos de task entre MCP e Atlas | Paridade de DoR/DoD/autorização; comandos do Core com adapter Atlas | Mesmos inputs dão resultado/erro equivalente; bypass conhecido eliminado; legado preservado | Escolha de fronteira E2; filho de F2, após E1/P1 ou antecipado por necessidade. |
| E2b — Tornar triagem de capture atômica e idempotente no Core | Evitar destino órfão; destino + consumo numa transação | Retry retorna mesmo destino; duas chamadas concorrentes geram um destino; rollback sem meia triagem | E2a; filho relacionado à F3, sem Jev. |
| E3a — Permitir desfazer claim acidental de task no Core | **Reusar `67058658-23e8-411c-9350-3ce3fe8f609b`**: release próprio | done_when existente, concorrência e verificação ao vivo | Migration proposta própria; pode anteceder E1; manter p1 existente. |
| E3b — Vincular escrita e recuperação explícita de task à reserva | Recovery de in_progress excede release; owner por conversa/run e versão | Escritor antigo/actor em outra conversa recusado, reclaim humano auditado, progresso preservado | E2 + E3a + autorização do delta de reserva; task nova delimitada. |
| E4a — Registrar revisão e adoção das capacidades distribuídas | Estender bootstrap; prova de conteúdo consumido por dois casos | Identity→Atlas/Education e um procedimento comum têm refs/digests; divergência e clone isolado exercitados | Bootstrap existente; compor com specimen/preset/preferências sem duplicá-los. |
| E4b — Expor CLI de leitura e diagnóstico do Core | Humano/script sem LLM, mesmo contrato; whoami/context/task read/doctor | JSON/exit codes estáveis, redaction, sem mutação/chamada paga no doctor | E4a para doctor de adoção; domínio de leitura existente pode ser antecipado. |
| E4c — Publicar evidência de execução pela CLI do Core | Consumidor CLI de run/eval sem copiar regras | Reenvio/erro/resultado equivalentes ao MCP; smoke real e identidade consistente | E1 + E2 fronteira comum + E4b; sem scheduler. |
| E5a — Medir capture.triage com Jev em sombra | **Filho da F3 `e9910f78-a6f6-4e3e-a649-a8e6ca28dc53`**; adapter + dataset + relatório | J1–J6 da spec E5; 16+ capturas públicas/sintéticas com labels humanos, falhas/abstenção visíveis, zero destino aplicado | Verificação de gateway/dados/budget; dataset independente; não precisa de E7. |
| E6a — Medir checks, review e cobertura por resultado aceito | **Filho de F4 `1ee95306-a4a9-4245-9893-e39e0733acf3`**; cohort/relatório | Rejeições/retries contam, custos sem dupla soma, unknown explícito, régua útil confirmada | E1/P1; não esperar horário semanal. Reusar `2f6b31c4-79a8-4aef-a93c-97b61da00d10` para coleta, sem duplicar parser. |
| E6b — Mostrar resultado, review e aceite na task do Atlas | **Filho de F2 `ad6216d5-ab07-4d88-b41a-2fd140fb7abd`**; vista mínima | Dados reais distinguem done/aceite e digest, cobertura/legado; verificação visual/responsiva e de autorização | E1/E2 + contrato Identity/specimen; não esperar Observatório inteiro. |
| C1 — Verificar e encerrar o ciclo assistido do control plane | Consolidar prova da direção sem impor runtime; relatório de aceite do ciclo | E1–E6 cobertas ou exceção humana explícita; rastreio sem duplicatas; falhas materiais abertas; decisão humana sobre ampliar/parar | Última task de verificação, criada somente quando as entregas forem assumidas. |
| E7 — Validar dois escritores assistidos com integração e recovery | Expansão condicionada; reservas, dependências, workspaces e head integrado | Critérios E7 da spec; nenhum resultado antigo fecha reserva nova; integração tem checks próprios | E1/E2/E3/E4/E6 e demanda explícita; decompor em contrato e piloto. |
| E8 — Comparar roteamento determinístico em sombra com baseline | Expansão condicionada; policy/replay/capacidades | Critérios E8; cohort comparável, sem dispatch automático, risco antes de preço | E4/E6 e amostra suficiente; guia humano existente continua separado. |
| E9 — Avaliar um runtime persistente num fluxo necessário | Expansão condicionada; escolher um candidato e provar auth/replay/cancel | Critérios E9 e relatório de adoção/rejeição; custo/efeitos dentro de autorização | Necessidade de espera/canal; E1/E2/E3/E4, E7 se concorrência, E8 se router. Reusar pesquisa remoto só de leitura. |

**Consequências da proposta `7ebfa39d-1d04-4eba-9d51-c4499dce5ff2`, ainda aguardando aceite:**

| Item original | Resolução recomendada para o humano registrar no aceite |
|---|---|
| `spec-envelope-e-consumidores` | Sem nova ação: entregue pela task deste planejamento e pelos documentos E1/E2. Não criar task duplicada de spec. |
| `piloto-assistido-de-coordenacao` | Materializar E1 e P1a/P1b/P1c no escopo escolhido; criar em etapas para não abrir execução antes de schema autorizado. A consequência original pode criar primeiro E1, com P1 explicitado no body. |
| `julgamento-jev-delimitado` | Manter a task F3 existente; decompor E5 na retomada. |
| `adocao-de-runtime-persistente-agora` | Manter sem ação: adiada por ausência de necessidade validada; E9 é porta de pesquisa/piloto futuro, não adoção decidida. |

E2–E6 não são automaticamente novas consequências decididas só por este documento. Partes de F2/F3/F4 já estão aceitas por D-33, mas a nova sequência/deltas de contratos precisam de escopo de entrega. A aprovação de 7ebfa39d não autoriza pacote compartilhado, migration ou rollout global. O mecanismo de aceite tem transação/rastreio existente; não usar SQL administrativo para forçar esse estado.

## 8. Escolhas humanas que realmente mudam o plano

Não há escolha humana necessária para entregar **este planejamento**. Há duas para converter a recomendação em compromisso de execução:

1. **Direção, primeira entrega e piloto:** aceitar a proposta `7ebfa39d-1d04-4eba-9d51-c4499dce5ff2` com E1/P1 e unidade de aceite documental por digest. Recomendo sim, serial, local, confirmação humana; autorizar implementação da E1/schema é um passo separado e explícito depois de revisar a spec. Recusar essa direção muda o primeiro entregável; aprová-la não autoriza E2–E9 em bloco.
2. **Fronteira Atlas/Core para E2:** permitir comando do domínio Core compartilhado server-side (SQL mantido pelo Core, adapter de conta no transporte) ou exigir serviço MCP/API remoto antes de migrar Atlas. Recomendo biblioteca versionada para o Atlas atual, preservando validações/transação e registrando explicitamente a interpretação/alteração de FOUNDATION §14(d). Se a escolha for acesso exclusivamente remoto, a E2 ganha serviço/autenticação e cresce de esforço. Até resolver, somente o contrato comportamental de E2 está fechado.

Horário semanal, provedor/modelo do router, eve versus Hermes, Laya, teto de prioridades e retenção global de traces não impedem o ciclo local nem a entrega da spec E1. Ficam nas tasks/portas respectivas; não pedir todas essas escolhas agora. O limite do teste Jev e autorizações externas são decididos na retomada de E5, com proposta de consumo concreta.

## 9. Verificação, preservação e limites

[FATO] A sessão anterior foi lida no Core: `4efe059d-a9cb-4368-bf6d-10bd51621b0c`, conversa `01a0f80a-26a9-7d21-ae03-f93e2baea9c0`. Leituras completas das pesquisas e tasks acima; reconferidos código de actions/DB do Atlas, manifest de máquina, cópias UI Atlas/Education, campos de `eval_result`, checkpoint e cálculo de custo no Core. Não foram consultados bancos de ventures, nem executados apps/fornecedores.

Base inicial do Core: `b628c874983d0d589c2d2163f3d82221e852e71b`, posterior à base `7159035` das pesquisas. Na conferência final, HEAD é `8b758c45de6e7fa75787091456822d43bf21baca`: outra conversa entregou alteração de perguntas do checkpoint, depois aceitou bootstrap e a nova decisão de perguntas. O brief final e a releitura integral de Dia 13/decisões/task do checkpoint foram incorporados aqui; listagem final contém 112 tasks. Essas atualizações não foram feitas por esta sessão. O código lido confirma que `ended_at` ainda é preenchido no checkpoint, portanto a correção de E1 continua necessária. Não reescrever fatos históricos das pesquisas. Arquivos preexistentes sem tracking: `_bench/`, as duas pesquisas e `model-router-handbook-v1-2026-10-01.md`; preservados. SHA-256 de origem da fase 1: `5db1cc404fb2b074fe4c658beed9541074b03cfe7cd5561a522bafe684a2b460`; fase 2: `769df01efae9270b43cf48e6fe9eba09a326ea347e30f71acd58f315f6dd3278`; Handbook: `e215ea215434969a1f17f1e199357d162c15e8caf3319285e4b0e93b5f6d9be8`.

Só esta task de planejamento e seu checkpoint foram escritos no Core. Nenhuma task de implementação assumida, nenhuma decisão aceita, nenhum stage/priority alterado. As correções de registros de outros actors foram propostas, não aplicadas. As specs seguintes descrevem comportamento futuro, não mecanismos já testados. Nenhum código, migration, instalação, automação, configuração de cliente ou publicação foi realizado.

Verificação final em 2026-10-01: `mcp/npm test` passou em TypeScript, ESLint e testes: 110 casos, 109 aprovados, zero falhas e um ignorado por falta de permissão de symlink. Os testes de escrita usam rollback. As leituras SQL inicialmente receberam EACCES de rede no sandbox; a execução READ ONLY com rede autorizada passou. Links locais, pares de cercas, UTF-8 e whitespace dos três documentos conferidos; hashes das pesquisas/Handbook iguais aos originais e nenhum diff tracked/staged preexistente alterado. Os três documentos novos permanecem locais, sem commit, para revisão.

A suíte existente não prova os contratos propostos, que ainda precisam de implementação autorizada e dos testes descritos nas specs. Esta entrega documental e sua verificação não aceitam a direção nem autorizam implementar.

## Rastreio

| Item desta entrega de planejamento | Destino |
|---|---|
| Plano e reconciliação | task `8b33a92a-6862-45bd-9344-13f4dd1ff13d`; este documento |
| Spec mínima e piloto | Mesmo planejamento; [E1/P1](control-plane-run-evidence-spec-v0.1.md); implementação E1/P1 em rascunho |
| Specs seguintes | Mesmo planejamento; [E2–E9](control-plane-follow-on-specs-v0.1.md); reuso de F2/F3/F4 e novos rascunhos condicionados |
| Direção | Proposta existente `7ebfa39d-1d04-4eba-9d51-c4499dce5ff2`, ainda proposed |
| Autorização para implementar | Sem ação nesta sessão: pedido explícito limita o trabalho a planejamento |
