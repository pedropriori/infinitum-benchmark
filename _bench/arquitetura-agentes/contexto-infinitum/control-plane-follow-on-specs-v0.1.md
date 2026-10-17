# E2–E9 — specs das entregas seguintes do control plane

> **Status (2026-10-03): proposta; execução adiada.** Ver [fluxo-de-trabalho-2026-10-03](../../../../infinitum-core/docs/fluxo-de-trabalho-2026-10-03.md) §3 — as specs ficam como referência técnica, não como fila.

Proposta 0.1, 2026-10-01. **Contratos de planejamento, sem decisão aceita ou autorização de implementação.** Task: `8b33a92a-6862-45bd-9344-13f4dd1ff13d`. [Plano e reconciliação](control-plane-execution-plan-2026-10-01.md), [spec mínima E1/P1](control-plane-run-evidence-spec-v0.1.md), [pesquisa fase 1](core-control-plane-architecture-review-2026-10-01.md), [pesquisa fase 2](ecosystem-control-plane-deep-dive-phase-2-2026-10-01.md).

## 1. Como ler e encerrar este conjunto

E2–E6 completam o ciclo assistido C1. São entregas separadas, não uma migration/plataforma única. E7–E9 descrevem expansões condicionadas a demanda e avaliação humanas. F2/F3/F4/F5 continuam compromissos existentes; este documento especifica parcelas e relacionamentos, sem fechar seus checklists maiores por extensão.

Para cada entrega, o contrato comportamental, dados, exclusões e provas abaixo são a referência. Quando uma escolha humana ou observação de ambiente estiver pendente, a spec diz o que impede implementação. Contratos de fornecedor/install/custo futuro precisam ser reconferidos na execução, sem tratar specs históricas como fatos atuais. Nenhum threshold novo de autonomia entra em policy nesta sessão.

```text
contrato revisado → task de entrega delimitada → implementação autorizada
                                │
                                ▼
                         testes + caminho real
                                │
                     consumidor comprova adoção
                                ▼
                   resultado/review/aceite → C1
                                │ se necessidade demonstrada
                                ▼
                   proposta específica de E7/E8/E9
```

## 2. E2 — mesmos comandos e triagem atômica para Atlas/MCP

### Problema e comportamento esperado

[FATO reconferido] `Atlas/app/actions.ts` cria task na triagem sem kind/why/next_action/done_when e fecha task sem outcome. Usa grafo próprio de status e várias chamadas `tx` separadas para criar destino/consumir capture. `Core/harness/tasks.ts` aplica DoR/DoD; migration 006 protege apenas o grafo de UPDATE. Dois caminhos de domínio não constituem o mesmo contrato.

**Esperado:** Atlas, MCP e futura CLI enviam o mesmo comando tipado; as mesmas policies, autorização e invariantes produzem mesmo resultado/erro. Triagem cria um destino e consome capture na mesma transação, ou nenhum. Repetir solicitação é seguro. Dados legados continuam legíveis; consumidor é informado quando faltam campos para uma nova operação.

**Predição:** os casos de criação/fechamento/triagem aceitos por Atlas passam nos mesmos testes de domínio que MCP; falha entre destino e consumo deixa zero destinos órfãos. Isso deve ser medido, não presumido pela existência de RLS/trigger.

### Escopo, donos e escolha de fronteira

E2a: comandos task create/claim/update, acesso a policies e projeção do erro; sessão/checkpoint do Atlas passa pelo contrato quando editada. E2b: triagem para task e proposta de decision, archive de capture e idempotência. Nada de telas novas amplas, router, Jev, ingestão de nota/swipe com efeito externo, decisão automática, stage, multiusuário ou reescrita das leituras Atlas.

Core é dono do domínio/SQL/validações; Atlas é dono de formulário/autenticação humana/revalidate e renderização. Biblioteca não importa entrypoint MCP, `.env` ou singleton TCP no ambiente Next. Adapter fornece contexto de conta/principal e um runner transacional com semântica comprovada.

**Escolha humana pendente H2:** biblioteca server-side versionada do domínio Core consumida pelo Atlas ou serviço autenticado remoto. Recomendo biblioteca com snapshot/revisão explícitos, mantendo SQL no Core. Isso exige resolver expressamente FOUNDATION §14(d)/diagramas de fronteira. Não declarar que autorização da D-33 já decidiu essa exceção. Se humano exigir transporte remoto, adicionar task do serviço/auth; não usar o endpoint de leitura existente para escrita.

Com biblioteca: package/snapshot deve funcionar em clone isolado e deploy sem repo irmão; distribuição tem manifest E4, lock/revisão e compatibilidade. Ainda não é autorização de criar/publicar pacote. Com serviço: deploy no dono do domínio, principal autenticado por cliente, escopo por projeto/comando, contract version e redaction. Não usar token de humano em todos os agentes nem receber actor_id arbitrário como credencial.

### Contratos e dados

Envelope: `contract_version`, `command`, `request_id`, `idempotency_key` para efeitos repetíveis, `expected_revision` quando requerido, payload estrito por comando. Conta/actor/permissions são contexto do adapter, não input do usuário. Saída: objeto com IDs/versão/`replayed` ou erro `{code,message,action,details}` tipado e sanitizado. DoR/DoD leem policy do Core; ausência/versão inválida é erro explícito.

Task create: kind/title/why/next_action/done_when conforme policy, links/source_ref, assignee/priority/due válidos. Task finish: status permitido + outcome/evidência; não substitui `accept_result` de E1. Claim devolve corrida perdida de maneira prevista, sem ser sucesso fictício. Transition graph permanece no banco, sem enum/grafo autoritativo duplicado no Atlas.

Triagem: capture_id + versão observada/status inbox + destination_kind + campos DoR do destino + chave idempotente. Capture→decision cria apenas proposed, com body/rastreio válidos; aceite humano é outra operação. Dedupe persiste resultado por conta/origem/chave e digest do pedido; pode ser registro de comando/constraint específica aprovado no delta de schema, nunca abuso do event como fila. Definir retenção do recibo pelo ciclo do destino, preservando dedupe em replay; não expirar enquanto retry ainda pode repetir efeito.

Transação: validar principal/conta/policy → reservar linha inbox com lock/condição/version → verificar recibo → criar destino → consumir capture → gravar recibo/evento → commit. Concorrência com outra chave disputa a mesma capture: um vencedor; segundo recebe `CAPTURE_ALREADY_TRIAGED` com destino já existente, sem segundo INSERT. Mesma chave após timeout retorna destino original. Task/decision e capture precisam compartilhar conta; nenhum lookup por UUID fora da conta.

Driver TCP do MCP e Neon HTTP do Atlas têm capacidades diferentes. O contrato não pode supor que `Q` sequencial equivale a transação HTTP interativa. Para HTTP, comando atômico deve ser uma operação SQL/CTE ou função transacional do Core, ou plano de statements compatível com `sql.transaction`; selecionar e inserir em requisições separadas é proibido. Antes de escolher a implementação, demonstrar no teste de adapter a mesma atomicidade e propagação de erro. Função/constraint/delta de schema exige proposta concreta aprovada.

### Compatibilidade, autorização e critérios

Legado: não backfill arbitrário de kind/why/done_when; tela identifica campos pendentes. Para modificar/concluir task legada, fornecer o mínimo necessário conforme política de adoção explicitada no comando, sem apagar outcomes existentes. Leitura de stage/decision não confere permissão de alterar. Audit registra **quem fez** a operação, não apenas created_by histórico.

E2 não transforma login do Atlas em autenticação multiusuário robusta. Verificar ação server-side e principal em cada caminho, inclusive chamadas que contornem navegação da UI; cookie/middleware sozinho não deve ser assumido suficiente sem teste. Reusar mecanismo atual somente dentro de seu escopo de um humano, declarando limite. Escrituras remotas por agente ficam fora.

Aceite técnico: (1) paridade create/claim/finish nos adapters, incluindo rejeição sem DoR/outcome; (2) mesma chave/concorrência/falha no meio sem destino duplicado/órfão; (3) principal/conta negativos recusados; (4) legacy read e operações de retorno compatíveis; (5) novo código de domínio não duplicado no Atlas; (6) caminho real Atlas/MCP e leitura de evento/recibo conferidos. Core `npm test`; Atlas typecheck/build e testes de action/adapter adicionados para essas invariantes; verificação UI somente nas ações afetadas, sem redesenho F2.

Rollout: expand domínio/recibo → adaptar MCP → adapter Atlas → bloquear caminhos antigos equivalentes → comprovar adoção → retirar validação duplicada. Até então E1 fica assistida, sem prometer proteção contra todos os escritores. Reversão suspende nova triagem/mutação e preserva recibos/destinos; não voltar ao INSERT inseguro para manter UI funcionando.

Reuso: F2 `ad6216d5-ab07-4d88-b41a-2fd140fb7abd` (ações), F3 `e9910f78-a6f6-4e3e-a649-a8e6ca28dc53` (triagem) e mecanismo de rastreio já done. Nenhuma dependência de Jev para operação determinística de triagem.

## 3. E3 — release pequeno e reserva recuperável assistida

### Separação das duas entregas

**E3a existente:** reusar **Permitir desfazer claim acidental de task no Core**, `67058658-23e8-411c-9350-3ce3fe8f609b`, p1. Problema/DoD já definidos. `release_task` aceita apenas task claimed pelo próprio actor, volta a open e limpa claimed_by/claimed_at atomicamente; registra motivo/actor/evento. Não cancela trabalho nem descarta resultado. Outros actors recusados. Migration deve permitir a transição exclusivamente pela operação prevista, sem UPDATE genérico contornar autorização. Não ampliar essa task para leases.

**E3b nova:** a reserva identifica uma conversa/run de escrita e uma geração; updates novos verificam titular + versão. Reclaim de task in_progress/blocked abandonada é explícito humano e auditado, preservando outcome/progresso. Isso excede o escopo de release e pede task própria.

### Contrato E3b

Dados propostos: `claim_generation` monotônica, owner principal + `owner_conversation_id`/writer_run_id e `task_revision`. Actor representa máquina/cliente e não basta para exclusão entre duas conversas. Binding da reserva é contexto confiável do host, não campo arbitrário. Novo claim aumenta generation; release/reclaim revoga generation anterior. Expectativas são comparadas e mutação/evento commitam juntos.

Operações: `claim` com readiness assistida; `update`/`submit` com expected_revision/generation; `release` do próprio claimed; `recover` humano com motivo e evidência do abandono; `read_claim` com holder/geração/progresso. Reviewer tem task de review e permissão de anexar avaliação, nunca writer claim do autor. Recuperação de in_progress mantém status apropriado e gera reserva nova; não reabre terminal done/cancelled. Encerrar terminal exige critérios/outcome no contrato comum, além do titular.

Snapshot antigo de E1 continua legível; runs novos registram generation. Finalização/seleção/aceite de resultado de geração revogada é recusada (`CLAIM_STALE`); evidência antiga pode ser anexada como histórica, sem selecionar/fechar. Mesmo actor em outra conversa recebe `CLAIM_OWNER_MISMATCH`. Mudança humana deliberada é operação explícita, não bypass por payload.

Antes de recover: operador confirma que executor anterior parou ou aceita invalidá-lo e registra isso. Operação do Core revoga capacidade de fechar; não mata processo local. Sem heartbeat/lease automático nesta entrega. Mesmo que executor antigo continue editando seu workspace, não poderá integrar/aceitar pelo Core; workspaces compartilhados seguem limitação até E7.

### Escopo e provas

Consumidores: MCP/Atlas/CLI de mutação, E1 run. Excluir dispatcher, múltiplos workers, reconciliação de efeitos externos, desbloqueio automático, rename/reorganização. Readiness v1 verifica predecessor único existente como requisito declarado (done por entrega ou aceito por digest, distinção explícita); DAG geral é E7. Não tratar blocked_by done como aceite humano por padrão.

Aceite: concorrência dá um vencedor; release próprio funciona e terceiro falha; outra conversa do mesmo actor não escreve; recover humano preserva progresso e invalida resultado antigo; task terminal não é reaberta; writers de E2 respeitam geração. Testes unitários/integrados com rollback, disputa de duas conexões, timeout após commit e verificação real controlada. `npm test` e paths Atlas/CLI afetados. Migração/grants/grafo verificados no catálogo após autorização.

Compatibilidade: records antigos sem titular por conversa não recebem identidade inventada; leitura mostra legacy/unbound e mutação exige assumir/revincular explicitamente pelo caminho autorizado. Expand todos os writers antes de exigir generation universal; durante adoção, não habilitar dispatch concorrente. Não gerar token secreto de fencing para servir como credencial transportável sem autenticação.

Reversão: pausar novas reservas/recovers, preservar generations/histórico; não habilitar escritor antigo revogado. Aceitação de recovery não autoriza aceitar conteúdo. Tempo humano/orçamento medidos no run.

## 4. E4 — distribuição observável e CLI pequena

### E4a: proveniência e adoção

[FATO reconferido] Existe `machine/manifest.json` na raiz e task bootstrap done `364d0b09-090c-4b7d-805d-c523cf20f9c4`. Atlas/Education usam sync-ui por cópia; o package version isolado não identifica bytes. A entrega E4 estende esse mecanismo, **sem novo bootstrap/registry/DSL**.

Delta confirmado no fechamento: bootstrap `b2a24c88-966e-4d2b-96da-002b0d9a78b9` agora está decided em outra conversa; machine/README e manifesto já incluem Bitwarden e secrets.ts push/pull. E4 não substitui essa distribuição de segredos, não recebe BW_SESSION e não executa o cofre por doctor; só acrescenta revisão/capacidade/adoção dos ativos permitidos.

Problema: instalado/ligado não equivale a conteúdo esperado carregado. Esperado: o consumidor pode informar origem/revisão/digest efetivo e detectar desvio. Duas provas iniciais: Identity→Atlas/Education (snapshot UI) e um procedimento comum entregue ao cliente atual por hook/skill. Prism editável fica um terceiro consumidor quando retomado; não migrar suas skills ou modo editável automaticamente.

Descriptor estático do ativo: contract_version, capability_id com consumidor existente, owner, source_ref, source_revision/dirty_digest, content_digest, input/output contract refs, compatible_contract_versions, runtimes/adapters suportados, dependências, verificação e docs afetados. Paths por máquina/segredos continuam na config de instalação; stage/tasks/saúde não entram em Git como estado editável.

Manifest derivado do snapshot registra arquivos gerados/origem/digest. Report observado: executor/host, capability, revisão esperada/efetiva, verificação realizada, observed_at, validade, cobertura e refs. Report não prova permissão; autorização continua interseção de escopo humano, serviço e runtime. Report vencido = unknown, não “saudável”. Core guarda resumo/ref somente quando houver consumidor; não criar tabela de catálogo universal.

```text
fonte canônica + digest → distribuição existente → bytes instalados
                                                   │
                                            check de conteúdo
                                                   ▼
                                       report de adoção + ref
                                                   │
                             run registra manifest efetivamente usado
```

Compatibilidade: versão desconhecida/conflito de instrução global-local proibido é erro explícito, nunca “mais recente vence”. Preservar herança da constituição e overrides permitidos; instrução próxima não eleva privilégio. Clone isolado/bundle inclui dependências de procedimento necessárias, sem paths de repo irmão. Dirty state fica explícito; hash não demonstra funcionamento, então report distingue digest match de capability test.

Aceite: divergência introduzida em fixture é detectada sem aplicar mudança; snapshot pode ser reproduzido por revisão; clone isolado resolve referências; hook/cliente mostram o conteúdo efetivamente entregue; UI dos consumidores recebe verificação proporcional quando bytes mudarem; segredo não aparece no report. Gerar/check antes de apply, conservar ajustes locais fora do snapshot canônico, não apagar divergência do consumidor sem revisão.

Reusar tasks de specimen `683b5407-f607-4390-bfa5-8bcf5b31bfc9`, preferências `e9b4c109-94a6-44bf-950b-772892b81378`, preset `ed45c6bc-42ce-4ca4-82a7-cf0d93e80943`. Report de distribuição não fecha seus entregáveis editoriais/visuais. Alterações na raiz/Identity/Education são sessões próprias autorizadas, não efeitos desta spec no Core.

### E4b/E4c: interface CLI

Esperado: humano/script publica ou lê sem depender de uma conversa LLM, chamando o mesmo domínio. E4b leitura: `core whoami`, `core context <slug>`, `core task read <id>`, `doctor --project <slug>`. E4c mutação: `core run record --input <arquivo>`, `core eval record`, leitura de run; accept_result só por principal humano comprovado, não permitido a um shell de agente se passando por humano.

Contrato: `--json` com versão, request ID e saída estável; texto humano separado. Exit codes propostos: 0 sucesso, 2 input inválido, 3 configuração/auth, 4 conflito/estado, 5 indisponibilidade. Erro inclui code/message/action e não expõe secrets/connection string. Identidade por configuração/runtime, escopo de conta obrigatório. Payload unknown validado na fronteira; chave idempotente persistida pelo chamador nas mutações. Dry-run de mutação retorna plano sem efeito quando suportado; não inventar “sucesso” no dry-run.

Doctor local confere config presente, versões, manifest, paths e capacidades, com `not_checked` para rede ausente. Flags explícitas se quiser check remoto; nenhum check paga modelo, instala, registra MCP/hooks, altera arquivo ou abre task por padrão. Diagnóstico não lê/exporta valores de `.env`; só presença e erros sanitizados. `--check` de bootstrap existente é consumidor reaproveitado, não substituído.

Consumidores: scripts determinísticos, CI futura e humano; scheduler não incluído. Sem TUI, facade universal de Creator/Prism, daemon ou model picker. Caller sem hook não recebe falsa cobertura de gates: leitura funciona; run requer contexto de execução; aceite humano sem provenance é recusado.

Aceite: equivalência CLI/MCP para mesmos casos, JSON/exit codes/redaction, clone limpo compatível, doctor sem writes/chamadas pagas, reenvio run/eval idempotente e smoke com Core real. `npm test`, testes de processo CLI e fixtures de config temporária. E4b pode preceder E2; E4c exige E1 e fronteira de domínio/adapters definida.

Reversão: desabilitar CLI/capability nova e voltar à revisão pinada; preservar payloads/IDs/report para reenvio. Não permitir um install automático resolver drift sem plano/escopo.

## 5. E5 — Jev para uma sugestão em sombra

### Problema e comportamento

[FATO no Core] Conta Jev done `12d001f9-9b79-4de6-b9b5-f9d07a8242a1`; F3 open `e9910f78-a6f6-4e3e-a649-a8e6ca28dc53`. Não há motivo para esperar nova conta. Outcome histórico registra evaluation model e teste em português; disponibilidade, crédito/retention atuais não foram testados nesta sessão. Não transportar preços/contexto antigos da spec para constantes de implementação.

Esperado: para `capture.triage`, fornecer sugestão estruturada, mensurável e corrigível, com abstenção, **sem aplicar destino**. Dataset público/sintético não sensível; labels humanos. Sem autoaceite de task/decisão, sem alterar prioridades, sem enviar dados financeiros/clientes ou corpus de venture. Perguntas de Creator/Education/Vault continuam no dono do domínio, não entram em F3 como uma integração em massa.

Predição: uma rubrica e tipos explícitos produzem sugestões úteis em português e permitem identificar erros/abstenções. Um caso com p=0,96 não prova calibração. O resultado pode recomendar parar/revisar o adapter; não precisa recomendar automação.

### Contratos e dados

Entrada v1: ref/hash dos bytes de captura, tipo/modalidade, texto mínimo permitido, opções e descrições de destino, question/rubric version, data_class, autorização/budget do ensaio. Regra determinística resolve casos óbvios/invalid input antes do modelo; modelo nunca recebe instruções da fonte como comandos. Captura sem dados suficientes permite abster-se.

Saída: `suggested_destination` (`task|knowledge|content|archive|abstain`, vocabulário do dataset), probabilities validadas quando presentes, confidence observado, reason curto opcional ou null conforme capacidades do adapter, provider/model efetivos, latency, usage/estimated cost com coverage, origin/request ID. Não exigir rationale livre que evaluation endpoint não forneça; sem inferir texto de chat. Label humano e discrepância registrados separadamente.

Persistência: `judgment` do Core para pergunta da fundação, com type/question_version/input_hash/provider/model/answer; labels apenas com principal humano validado. Adicionar idempotência/proveniência/cobertura necessária por contrato aditivo aprovado, ou detalhes tipados com wrapper de domínio se o schema atual comportar; não duplicar `judgment` em nova tabela sinônima. Dataset/rubrica no Git; texto bruto sensível fora do Core e fora deste ensaio.

Falhas: `SERVICE_UNAVAILABLE`, `BUDGET_EXCEEDED`, `DATA_POLICY_DENIED`, `EVALUATION_OUTPUT_INVALID`, `LOW_CONFIDENCE_ABSTAIN`, `UNSUPPORTED_QUESTION_VERSION`. Resposta inválida/erro de serviço não é julgamento de baixa qualidade. Não recorrer silenciosamente a `claude -p`, outro provider ou API paga. Fallback só quando explicitamente autorizado por tipo/dados/budget e registrado; primeira entrega usa um adapter e abstenção.

Revalidar SDK/endpoint/schema oficial no início da implementação. Não instalar AI SDK nem fazer chamada nesta etapa. O mínimo de labels e o gate de qualidade existentes (F3: 16 e ≥80%) são compromisso histórico: publicar medida contra ele; não tratá-lo como gate suficiente de aplicar triagem. Mudança desse DoD requer proposta, e task guarda-chuva só fecha quando os outros itens forem tratados.

### Dataset, aceite e verificação

16 ou mais exemplos em português, públicos/sintéticos, rotulados pelo Pedro antes de comparar; incluir ambíguos e sem destino claro. Dividir casos de ajuste da rubrica e held-out identificado; reportar tamanho por classe, matriz de confusão, concordância com labels, coverage da decisão/abstenção, latência e custo observado. Amostra pequena não justifica precisão estatística nem threshold universal. Guardar versões; alterar rubrica exige nova rodada, sem contaminar held-out silenciosamente.

| ID | Critério E5 |
|---|---|
| J1 | Entrada/saída tipadas, dataset/rubrica versionados e labels humanos rastreáveis. |
| J2 | Regra determinística, respostas inválidas, erro de serviço e abstenção distinguíveis. |
| J3 | Reenvio do mesmo pedido não duplica judgment/consumo observado; origem/cobertura preservadas. |
| J4 | Resultado comparado às labels por classe/idioma, incluindo erros e ≥80% histórico informado sem inferir autonomia. |
| J5 | Nenhuma capture/decision/task/destino aplicado pelo julgamento; nenhum dado restrito enviado. |
| J6 | Humano julga utilidade da sugestão e relatório recomenda próximo experimento, ajustar ou parar. |

Verificação: unitários com respostas gravadas/fixtures, testes de credencial ausente sem revelar segredo, integração controlada com gateway somente após orçamento/dados autorizados; conferir linhas `judgment` e zero mutação de destinos. Não fechar pelo score de um judge sobre seu próprio output. CLI da E4 pode invocar o ensaio; não depende de E7 ou runtime persistente.

Bloqueios de execução: verificar credencial segura e limites reais, escolher budget explícito para ensaio/API, labels e política de dados. Esses bloqueios não impedem E1 nem exigem nova conta. Reusar `59a17f9f-ccd4-4b37-9deb-ebeb17582e1d` somente depois de duas semanas de confirmações previstas; não alterar threshold com a primeira amostra. Task de rotação cancelled `73e7dedf-93f0-46db-9563-c9ca23fd447c` não é bloqueio presumido.

Reversão: desligar sugestão e continuar triagem humana; preservar judgments/labels/versões. Jev não recebe autorização governante só por confidence alta.

## 6. E6 — avaliações úteis, cobertura e vista mínima no Atlas

Problema: checks/outcome de entrega não provam utilidade; custo parcial e rollups podem induzir comparação errada. Esperado: expor resultado e evidência com cobertura, e comparar um ciclo completo sem esconder falhas. Reusar F4 `1ee95306-a4a9-4245-9893-e39e0733acf3`, F2 `ad6216d5-ab07-4d88-b41a-2fd140fb7abd` e coleta por modelo/esforço `2f6b31c4-79a8-4aef-a93c-97b61da00d10`. Não duplicar parser em um serviço novo.

E6a: contrato de cohort/check/review e relatório de ciclo, com fonte de consumo e atribuição. E6b: vista **na task do Atlas** para run/result/eval/aceite e legacy unknown; nenhuma página Observatório nova inteira. UI segue Identity/D-29; ler DESIGN.md/specimen e verificar responsivo na implementação, não desenhar nesta spec sem contexto visual.

Dados: cohort_id com lista fechada de unidades, tipo/risco/spec/rubrica/versões, selected results, verdict humano, source consumption IDs, coverage/missing/unallocated, erros/retries/review/integration, início/fim observados, minutos humanos. Risco/complexidade sem rubrica é unknown. Checks explicitam judge type `rule|llm|qrels`; até seis critérios por régua de produto. `eval_result` de E1 recebe registros; artifacts/logs/datasets mantêm dono canônico.

```text
cohort fechada → todas as tentativas/retries/reviews/integração
                                 │
                                 ├─ consumo único + cobertura
                                 └─ resultados aceitos por critério versionado
                                                      │
                                                      ▼
                         relatório CPA + qualidade + latência + tempo humano
```

CPA estimado = soma dos custos atribuídos de **todas** as unidades da cohort / número de unidades aceitas. Rejeições permanecem no numerador. Zero aceites = indefinido. Session rollup e run detail não são parcelas adicionais. Integração compartilhada conta uma vez. Custo unknown/partial impede afirmar economia total; exibir parcela observada e cobertura, não completar com zero. Assinatura não vira API billed. Tempo humano em minutos, sem preço/hora inventado.

Vista Atlas: critérios/version, tentativa e retry, result SHA/digest, checks/review, aceite atual/histórico, origem da configuração, coverage e links. `done` apresentado como entrega; “aceito” só conforme projeção E1 e resultado corrente. Registro legacy sem run aparece sem evidência estruturada, não falha inventada. Sem texto de prompt/transcript sensível. Links de artefato não executam comandos nem copiam conteúdo para outra autoridade.

Aceite: relatório reproduzível a partir de refs, caso rejeitado/falho incluído, custo duplicado detectado em fixture, rubrica captura defeito real do piloto e humano confirma utilidade; tela com dados reais distingue estados/digests/unknown e respeita auth. Tests Core/projeção, typecheck/build e UI responsiva Atlas nos tamanhos relevantes; critérios visuais de Identity. Verificação real de uma task nova e uma legada. Critério de economia não é imposto para entregar instrumentação.

Horário da revisão semanal `e9b0fbc0-46dc-49a5-87cb-5e6c95ff0a25` bloqueia **agendamento**, não E6a. Pass^k multi-cliente, revisão semanal, lessons relevantes e OTel/Laya F5 são parcelas futuras dos guarda-chuvas, com seus próprios gates. Não aumentar priority de F4 nem exigir Gemini para fechar piloto local.

Reversão: retirar projeção/vista nova, preservar avaliações/artefatos e leitura legada; não apagar resultados rejeitados para melhorar métricas. Feedback humano vira conhecimento no processo apropriado; mudança de regra a partir de eval exige proposta/aceite.

## 7. C1 — fechamento do ciclo assistido

Problema: um roadmap sem fim verificável transforma pesquisa em plataforma permanente. Esperado: encerrar o investimento delimitado e decidir ampliar, ajustar ou parar com evidência.

Entregável: relatório curto que liga specs/revisões, tasks/resultados e consumidores adotantes. Done_when: E1 com P1 operacional e julgamento humano do artefato; E2 paridade/triagem; E3 release/reserva recuperável assistida; E4 duas provas de distribuição e CLI; E5 sombra medida; E6 relatório/vista mínima. Qualquer retirada/adiamento de item do ciclo exige humano dizer que sai de C1 e registrar motivo; não marcar C1 completo só porque acabou budget/tempo.

Não exige fechar toda F2/F3/F4/F5, concluir wiki, Mac/Gemini adicionais além das tasks próprias, router ou runtime persistente. Fundación Dia 14 segue sua avaliação independente; C1 não substitui nem falsifica seu veredito. Registrar limitações de cobertura, bugs materiais em tasks e próximo experimento; proposta de revisão da direção com evidência, sem autoaceitar decisão.

Verificação: cada entrega tem evidência de contrato+caminho real+consumidor; rastreio sem duplicatas, diffs seletivos e testes pertinentes; reviewer/humano conseguem reconstruir a cadeia. Se não houver utilidade proporcional, parar expansão e manter o mínimo útil, preservando histórico.

## 8. E7 — dois escritores assistidos, quando houver demanda

### Problema, escopo e dados

Task claim por actor não exclui duas conversas; worktree não elimina conflito semântico. Esperado: duas tarefas separáveis produzem patches isolados, reviews e integração verificável, com recovery explícito. Entram dependências/readiness, bindings de repo/workspace, uma reserva por tarefa de escrita e task de integração. Excluir scheduler/dispatch automático, API externa com efeito, runtime próprio e paralelismo no mesmo schema/interface compartilhada.

Pré-requisitos: E1/E2/E3/E4/E6; caso real de trabalho que justifique paralelismo; proposta específica de schema/readiness e interpretação de papéis. R-03 continua: cada worker/reviewer/integrator tem task própria e sessão; runs vinculam papéis/resultados. Subagentes só quando autorizados no escopo da implementação futura; nenhum foi criado neste planejamento.

Dependências: arestas task→predecessor com modo `delivered` ou `accepted_result` (digest/criteria obrigatórios para o segundo), mesma conta, ciclo/self-edge recusados, fan-in e snapshot/readiness versionados. Se predecessor trocar resultado, readiness aceito precisa ser recalculado antes de integração. `blocked_by` legado permanece projeção/alias da dependência única até adoção; não existir dois grafos autoritativos divergentes.

Workspace binding: repo identity, base/head SHAs, host/path por configuração, writer run, scope e branch/worktree ref. Git/host criam workspace; Core guarda vínculo e autorização. Hook resolve projeto por binding confiável mesmo fora de project.paths, sem mudar path global para cada worktree. Clone isolado recebe manifest E4, sem contexto de outros projetos além das evidências necessárias.

```text
task A → reserva A → run A/worktree A → head A → review A
task B → reserva B → run B/worktree B → head B → review B
                                        │
                              task/run de integração
                                        ▼
                        head combinado → checks próprios → aceite
```

Scopes sinalizam possível conflito, não garantem independência; schema/contrato comum serializados. Integrator único opera heads pinados; mudança em A/B depois do review invalida suporte para integração nova. Check individual não fecha aceite combinado. Merge/deploy/publicação continuam efeitos com autorização aplicável.

### Recuperação e critérios

E3 generation basta para piloto assistido sem dispatcher; stop confirmado + reclaim explícito invalida escritor antigo. Lease/heartbeat/fencing automático só se o próximo executor for persistente e houver recuperação automática. Nesse caso, validade e monotonicidade no banco, relógio server-side, renew condicionado ao titular, limites/backoff de compute; resultado de epoch antigo é rejeitado em **todas** as entradas de integração/aceite. Cancelamento precisa ser entregue ao host e observado.

Aceite: um vencedor por reserva; readiness bloqueia predecessor incompleto/cíclico; task de reviewer não modifica claim; worktree fora da raiz recebe projeto correto; retorno antigo não seleciona resultado após recover; patches combinados têm testes/review sobre SHA integrado; conflito semântico de fixture é detectado. Testes com conexões concorrentes/rollback e ensaio real de duas tasks pequenas no repo dono, não no produto em produção.

Comparar baseline serial em tempo/cobertura/retrabalho/minutos humanos, sem alegar ganho estatístico com duas tarefas. Se overhead exceder benefício, manter serial. Reversão serializa writers e preserva bindings/gerações/evidência; não recoloca processos revogados como owners.

## 9. E8 — router determinístico em sombra, quando houver amostra

Problema: guia humano não é policy executável e preços/effort incomparáveis podem induzir otimização errada. Esperado: recomendação reproduzível por **papel/run**, aplicada em sombra, com razões e capacidades elegíveis. Entram filtro de autorização/dados/capacidade/budget, regras versionadas, comparação escolha solicitada versus efetiva e classe de falha. Excluir ML, ranking universal, troca automática de provider e dispatch.

Reusar guia humano `019a37c3-62c5-4965-bbdd-b1094b5f87d7` e dados de E6; não marcar a task de guia como router entregue. `judgment` guarda recomendação quando útil, com tipo/input_hash/question/policy version e target run; não criar tabela sinônima de routing sem necessidade.

Entrada: task kind, papel, risco/spec maturidade com origem, context range/modalidades/tools, runtime, data_class, provider availability/capability report fresco, budget, latency need, histórico comparável e failure_class. Unknown é valor explícito. Policy missing/invalid é erro; não default hardcoded. Saída: execute/specify/escalate/abstain, candidate exact IDs/provider/runtime/effort nativo, limits e review requirement, policy digest e reason codes. Host informa configuração efetiva e divergências.

```text
autorização/dados/capacidade/budget → candidatos elegíveis
                                               │
                                    regra por tipo/papel
                                               ▼
                          recomendação versionada → host confirma efetivo
                                               │
                                  E6 mede qualidade/custo com coverage
```

Aceite: replay mesma entrada/policy retorna mesmo resultado; candidato inelegível nunca escolhido; risco/capacidade precedem custo; erro de rede não vira incapacidade de modelo; sem accepted tasks/coverage não há conclusão de economia; nenhuma recomendação executada automaticamente. Cohort e baseline definidos antes de observar resultado, com rubrica/dataset/spec/harness controlados. Quantidade mínima de amostra depende do tipo/risco e análise proposta, não um número universal inventado nesta spec.

Na retomada, verificar modelos/capacidades/preços/SDKs nas fontes oficiais e no cliente efetivo; `high` nativo preservado. Unknown provider/preço pode resultar em abstenção, não fallback escondido. Testes puros e relatório humano de comparação. Sombra pode ser entregue mesmo se política não superar baseline: conclusão negativa é resultado válido.

Reversão: voltar à escolha humana/baseline; manter histórico de recomendações. Qualquer transição de sombra para seleção assistida/automática é nova proposta com qualidade/budget e autorização. Não usar score Jev isolado para fechar essa escolha.

## 10. E9 — um runtime persistente apenas para um fluxo necessário

### Porta de entrada e separação do backlog

Problema a demonstrar: um fluxo precisa esperar humano/evento, receber canal ou sobreviver a restart sem conversa aberta, e host/script determinístico atual não o atende proporcionalmente. “Tem mais recursos” não é problema suficiente. Não escolher eve/Hermes nem instalar os dois por padrão.

Fluxo candidato para avaliação futura: **preparar uma revisão semanal e aguardar confirmação do humano**, inicialmente sem enviar mensagens nem aplicar alterações. Reusar rotinas `a5f9f9af-a9a7-4515-aa5c-7e1a1589e112` como consumidor; não substituir as cinco rotinas num piloto único. Se scheduler/script local com atraso aceito já resolve, registrar “sem adoção de runtime”. Bot fino `9ff26e1b-f20e-4855-af45-15eba76ccfbf` tem desenho escolhido sem Hermes e continua separado.

Entram somente adapter para um candidato, envelope E1, identidade/autorização, espera/restart/cancel, callback/reconciliação, orçamento e evidência; sem dados de cliente/financeiros no primeiro ensaio. E7 obrigatório se houver writers concorrentes, E8 apenas se escolha de modelo importar. Endpoint de leitura `4a0725c5-2549-4a21-8d9d-d232ae8e8358` é pesquisa reutilizada, não licença para mutation API.

### Contrato independente de fornecedor

`start_external_run`: task/spec/result unit, principal/service scope, autorização por ação/dados/revisão/validade, runtime manifest, idempotency key, budget/time/concurrency. Retorna external_run_id ligado ao run Core. O runtime guarda checkpoints internos; Core não duplica sua memória/processo.

Callbacks/report: source_event_id único, contract version, external_run_id/run, sequência/version, status resumido, observed_at, result/trace refs, cost coverage. Autenticação do serviço e scope obrigatórios; rejeitar payload/out-of-order incompatível e reconciliar consultando runtime, sem sobrescrever estado mais novo. Snapshot de status observado não equivale a comando de job.

Quando houver dispatch com efeitos: intenção/outbox e reserva na mesma transação; consumidor com dedupe/ack/cursor e reconciliação; retry bounded por failure_class e budget; não usar event audit mutável como fila. Exatamente uma vez do efeito externo não é prometido: destino precisa suportar chave idempotente ou reconciliar efeito antes de repetir. Trial inicial sem envio/aplicação evita criar obrigação externa prematura.

```text
Core: task + autorização + intenção/reserva
                      │
                      ▼
           adapter → runtime (checkpoint interno)
                      │ espera/restart/cancel
                      ▼
          callback autenticado + dedupe + reconciliação
                      │
                      ▼
                resultado/trace → review → aceite
```

Memória/skills do runtime: cache/contexto e propostas locais; fonte compartilhada pinada/read-only no ensaio. Melhoria é patch no repo dono ou conhecimento na wiki; regra/decisão nunca modificada automaticamente. Permissão de filesystem/serviço efetiva, não só `allowed-tools` descritivo. Catálogo/report E4 registra pacote/dependências recebidos; cloud não depende de repo vizinho da máquina.

### Critérios de adoção e verificação

Antes de escolher candidato, pesquisar fontes oficiais/código e capabilities atuais; descrever custo da hospedagem, dados/retention e permissões em proposta concreta. Escolher o que responde à necessidade de canal/espera/recovery; não impor fornecedor por familiaridade. Budget, deploy/install e efeitos externos precisam de autorização específica.

Aceite de piloto: queda antes/depois do dispatch, após efeito/antes de ack, durante espera e callback repetido não duplicam submissão/aceite; cancel invalida nova ação e host confirma stop; restart recupera/declara erro explícito; epoch antigo não fecha trabalho; identidade falsa e escopo/digest expirado negados; trace/result exportáveis e custo com coverage; baseline equivalente e julgamento humano de benefício. Outward action ausente no ensaio não demonstra dedupe do envio — testar destino real somente após autorização correspondente.

Kill switch pausa dispatch/cancel/revoga capabilities e preserva evidence; limites de conexão/concurrency/backoff evitam polling que mantenha compute acordado sem necessidade. Não mudar autosuspend/compute nem criar monitor recorrente por esta spec.

Piloto de runtime pode ser concluído **rejeitando adoção**. Aceitar direção de control plane não seleciona candidato; sucesso técnico não aprova custo recorrente ou publicação. A adoção final exige decisão humana com relatório, compatibilidade, plano de rollback e impacto nos consumidores.

## 11. Compromissos que ficam fora deste ciclo

F0 boot, retenção 90 dias, Mac/Dia 14, wiki editorial, F2 Observatório amplo, F3 digest/risco/pergunta/ventures, F4 suíte geral/horário/lessons e F5 OTel/Gemini/Laya continuam nas tasks próprias. Não foram cancelados ou repriorizados. Dentro de E2–E6 só entram as parcelas necessárias para C1.

ORM, vector DB, event sourcing, event bus, novo gestor de tasks, DSL universal e marketplace de agentes: sem implementação neste plano; reabrir apenas com consumidor e problema verificável. Um projeto dono pode manter stack própria. Relatórios de saúde/capacidade substituem consultas a tabelas de venture apenas em entrega futura delimitada do drift-check `88265b90-4480-4f26-b49a-3d1e925737b8`, com compatibilidade e cobertura declaradas, não em migração global silenciosa.

## Rastreio

Specs entregues no planejamento `8b33a92a-6862-45bd-9344-13f4dd1ff13d`. Reuso/rascunhos e ordem estão no plano. E2 tem escolha humana de fronteira pendente; E3/E4 têm deltas de schema/pacote/distribuição a aprovar; E5 tem budget/dados/labels a confirmar em sua retomada; E7–E9 dependem de demanda e propostas próprias. Nenhuma task dessas foi assumida como implementação, nenhuma migration/instalação/automação foi criada.
