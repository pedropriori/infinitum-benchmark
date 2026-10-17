# Infinitum: control plane, execução e evolução do ecossistema — fase 2

> **Status (2026-10-03): proposta; execução adiada.** Ver [fluxo-de-trabalho-2026-10-03](../../../../infinitum-core/docs/fluxo-de-trabalho-2026-10-03.md) §3 — as specs ficam como referência técnica, não como fila.

Data: 2026-10-01. **Pesquisa e proposta para revisão do Pedro. Não é decisão aceita nem autorização de implementação.**

Task: **Aprofundar arquitetura do control plane no ecossistema — fase 2**, `e5fe75f4-150c-4a4d-b371-8047fa20efd7`. Conversa: `codex:01a0f80a-26a9-7d21-ae03-f93e2baea9c0`.

Complementa a [primeira revisão](core-control-plane-architecture-review-2026-10-01.md), preservada integralmente. A primeira revisão examinou sobretudo o Core; esta examina a composição do ecossistema e responde às dez perguntas do Pedro. O pedido posterior autorizou a leitura dos demais projetos quando necessária.

**Pergunta:** como transformar a fundação atual em coordenação confiável entre projetos, agentes, procedimentos e provedores, mantendo cada informação sob uma autoridade clara?

**Por que importa:** adicionar um runtime ou router sem definir autoria, contexto, recuperação e atualização distribuiria as inconsistências atuais por mais executores.

**Método:** arquivos e código dos checkouts locais; identidade e tasks consultadas pelo MCP real; documentação oficial dos fornecedores e do padrão Agent Skills. `[FATO]` designa observação; `[INFERÊNCIA]`, interpretação; `[RECOMENDAÇÃO]`, desenho proposto; `[ABERTO]`, escolha ou verificação pendente. Documentos de intenção foram confrontados com código e registros, e fontes externas foram tratadas como dados.

## 1. O que a fase 2 acrescenta

**[RECOMENDAÇÃO] Manter o Core como autoridade operacional e governante, com uma camada de contratos compartilhados e executores substituíveis. Cada projeto continua dono do seu domínio, dados e fluxos.**

O ecossistema precisa de três contratos relacionados: trabalho e evidência; distribuição de capacidades e procedimentos; atualização e compatibilidade. O primeiro estava detalhado na fase 1. Os outros dois explicam como os projetos herdam o ecossistema e como esse conjunto continua coerente depois de mudanças.

```text
Pedro: objetivos, decisões e autorização
                   │
                   ▼
Core: trabalho, política efetiva, reservas, runs, aceite e referências
                   │
         contratos de execução e contexto
                   │
                   ▼
Coordenador de um fluxo ──► executores Codex / Claude / eve / Hermes
                   │                     │
                   │                     ├─ skills e ferramentas do domínio
                   │                     └─ workspace e contexto por versão
                   ▼
Projeto dono: código, dados de produto e resultados
                   │
                   └─ evidência / capability report / referências ──► Core

Git / Behmerli / Drive / R2: conteúdo nas casas canônicas
Catálogo / índices / Atlas: descoberta e visualização por referências
```

Não é necessário criar um serviço para cada caixa. Uma biblioteca, um processo local e manifests em Git podem implementar as primeiras fronteiras. Um processo sempre ligado só se justifica quando houver trabalho que precisa acontecer sem uma conversa aberta.

| Pergunta | Resposta recomendada | Condição importante |
|---|---|---|
| 1. Orquestrar vários agentes | Coordenador usa primitives do Core e adapters de runtime; delegação em runs com contexto e resultado delimitados | Escritores precisam de ownership, isolamento e integração verificável |
| 2. Onde incluir Jev | Adapter de julgamentos estruturados, inicialmente na harness; perguntas de negócio ficam no projeto dono | Resultado probabilístico não confere autorização |
| 3. Saber quando e como agir | Gatilhos e pré-condições em código/config; procedimento versionado; raciocínio dentro de escopo explícito | Skill não é scheduler; evento de auditoria não é job |
| 4. Decisões no banco | Sim: status, escopo, autoria e consequências no Core; justificativa longa por ponteiro | `decision` humana e `judgment` de modelo têm semânticas distintas |
| 5. ORM | Preservar SQL no Core por enquanto; avaliar tipagem de consultas se houver dor demonstrada | Uniformidade de contratos importa mais que um ORM único |
| 6. Skills e agentes | Fonte no repo dono, adaptação/distribuição por cliente, execução registrada no Core | Definição de agente não é uma instância executando |
| 7. eve e Hermes | Candidatos a executor/coordenador de fluxos concretos | Avaliar integração, memória, aprovação e recovery em um piloto |
| 8. Atualização | Atualizar por impacto e versão, com checks mecânicos e curadoria de significado | Detectar, corrigir, distribuir e comprovar adoção são etapas diferentes |
| 9. CLI | Começar com interface operacional fina sobre o mesmo domínio do MCP | Evitar uma segunda implementação das regras |
| 10. Separar projetos | Repos e bancos próprios, contratos compartilhados e composição explícita | Particularidade local pode especializar, mas não relaxar invariantes globais |

## 2. Evidências no ecossistema e limites da leitura

### 2.1 Amostra por projeto

**[FATO]** Foram inventariados os diretórios de `systems/` e `ventures/`, instruções locais disponíveis, READMEs e arquivos de implementação relevantes. Não foram executadas as aplicações desses projetos nem consultados seus bancos de produto. A tabela distingue código observado de intenção documental.

| Projeto/casa | Observado nesta fase | Implicação para a arquitetura |
|---|---|---|
| Core + Echo | `pg`, biblioteca harness, MCP, hooks, scripts e migrations; Echo permanece dentro do repo Core | Reaproveitar o domínio atual; Echo é entrada de captura, não coordenador geral |
| Atlas | Consultas ao Core em `lib/core.ts`; conexão HTTP com contexto de conta em transação; escritas em `app/actions.ts` | Consumidor real que precisa participar do mesmo contrato de escrita |
| Identity | `DESIGN.md`, tokens, `ui/package.json` e fontes de componentes presentes | Já existe uma autoridade de design; o README ainda descreve partes presentes como futuras |
| Prism | Pacote Python, modelos e skills de extração/lentes/compilação versionadas | Capacidade reutilizável de processamento; método compartilhado, persistência no consumidor |
| Creator | CLI Click, dependência `prism`, tools que gravam `vault_items`, lentes, artefatos e scores no Supabase | O domínio de conteúdo e seus dados pertencem à venture |
| Education | Portal Next/Neon, `@infinitum/ui` local e script `sync-ui.mjs`; README centrado em aulas/decks | Exemplo de herança técnica e de documentação que não acompanha toda a aplicação |
| Vault | Prisma 7 nas dependências, `prisma/schema.prisma`, Next/Supabase; README de scaffold | ORM já existe em uma venture; seu banco não vira dependência do Core |
| Transcriptum | CLI de transcrição descrita no README e arquivos de configuração versionados | Ferramenta de domínio pode ser chamada por um fluxo sem virar agente permanente |
| Research | `main.py`, classes de agentes e prompts; instrução local avisa que o desenho é aspiracional | Há material a avaliar; não foi demonstrado um serviço operacional de orquestração |
| Benchmark | Catálogo e skill de comparação; README marca harnesses importados como não verificados | Casa útil para comparações reproduzíveis, não autoridade automática para adoção |
| V Infinitum | Produto HTML/JS e documentação de integração por URL/localStorage | Projeto simples pode herdar identidade e governança sem receber a infraestrutura inteira |
| Behmerli | `AGENTS.md` define resolvedor, conhecimento, proveniência e feedback por processo | Curadoria e procedimentos aprendidos têm casa própria; não substituem work state |
| Agency | Diretório com acervo e materiais, sem os manifests de aplicação inventariados | Não confundir uma pasta de materiais com um serviço implantado |

**[FATO]** `whoami` também lista CRM, Eidolon e Aurax como projetos registrados. Não apareceram checkouts com os nomes CRM/Eidolon nos diretórios inventariados; isso não prova que não existam em outro lugar. Aurax/WSL não foi inspecionada. Mind aparece nas specs como capacidade futura e não apareceu como checkout nessa amostra.

### 2.2 Duas lacunas que a leitura do Core sozinho não mostrava por completo

**[FATO] Escritas do Atlas têm outro caminho de domínio.** `triageToTask` insere uma task sem `kind`, `why`, `next_action` e `done_when`; `setTaskStatus` pode solicitar `done` sem outcome. Essas funções não chamam a harness do MCP. A criação do destino e a atualização da capture acontecem em chamadas transacionais separadas. A existência do trigger de transição não equivale às validações de DoR/DoD do MCP. [Atlas actions](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-atlas/app/actions.ts:31), [harness tasks](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/tasks.ts:123).

**[INFERÊNCIA]** Dois operadores concorrentes de triagem podem criar destinos antes de disputar a atualização da capture; uma falha entre etapas pode deixar um destino sem a triagem correspondente. Não foi reproduzido um incidente. O contrato recomendado é criação de destino e consumo da captura na mesma transação, com chave de idempotência e validações compartilhadas.

**[FATO] Herança técnica já usa dois modelos de distribuição.** Atlas e Education copiam `Identity/ui` para `packages/ui` por scripts; Creator instala Prism em modo editável de um checkout vizinho. As cópias de UI declaram versão `0.0.1`. Essa versão sozinha não identifica o conteúdo copiado. [Education sync](C:/Users/kadil/Documents/Projects/Infinitum/ventures/infinitum-education/app/scripts/sync-ui.mjs:1), [Atlas sync](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-atlas/scripts/sync-ui.mjs:1), [Creator dependency](C:/Users/kadil/Documents/Projects/Infinitum/ventures/infinitum-creator/pyproject.toml:12).

**[RECOMENDAÇÃO]** Acrescentar proveniência de origem/revisão/digest às distribuições atuais antes de trocar seu mecanismo. Uma cópia gerada pode continuar sendo adequada; precisa ser reconhecida como derivada e verificável. Migração para registry privado não é pré-requisito para resolver rastreabilidade.

## 3. Como orquestrar vários agentes

### 3.1 Quatro coisas diferentes chamadas de orquestração

| Nível | O que faz | Onde fica inicialmente |
|---|---|---|
| Delegação em uma conversa | Principal cria filho com pergunta fechada e reúne respostas | Runtime Codex/Claude; vínculo de execução no Core quando disponível |
| Coordenação de trabalho durável | Reserva, dependência, tentativa, resultado, revisão e recuperação | Invariantes no Core; coordenador executa as etapas |
| Agendamento | Dispara por horário, webhook, evento ou comando | Host/scheduler do fluxo; configuração versionada pelo dono |
| Coordenação de produto | Extrair fonte, analisar, persistir e gerar síntese | Prism/venture dona, chamando capacidades compartilhadas |

**[RECOMENDAÇÃO]** Usar o Core para coordenação durável e o runtime para spawn, mensagens e ferramentas. O coordenador traduz um plano em operações autorizadas; não ganha acesso irrestrito por ser coordenador. Os subagentes do Codex já oferecem delegação nativa, mas isso não estabelece recuperação entre máquinas ou ownership no Core. [OpenAI: subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents).

Uma tarefa de leitura delegada por alguns minutos pode ser um run filho sob a task principal, sem inflar o backlog. Trabalho com entregável próprio, dependência ou retomada independente merece uma task. A regra atual de uma task por sessão deve continuar no piloto assistido; papéis que participam da mesma task com permissões diferentes exigem uma proposta explícita de contrato antes de mudar essa regra.

### 3.2 Contrato de delegação

O pai fornece objetivo verificável, limites de leitura/escrita, contexto por refs e versões, ferramentas permitidas, orçamento e prazo, critério de saída e regra de escalonamento. O filho devolve resultado, evidência, pendências, configuração efetiva e cobertura do uso. Nenhum filho precisa receber toda a conversa do pai.

```text
task/spec aprovada para execução
       │
       ├─ readiness + autorização + capacidade + orçamento
       ▼
reserva/versão → run pai → despacho idempotente
                            ├─ run filho A → resultado A
                            └─ run filho B → resultado B
                                          │
                         revisão sobre versões identificadas
                                          ▼
                        integração → checks do conjunto → aceite
```

**[RECOMENDAÇÃO]** Para escritores: workspace isolado, base definida, escopo e um integrador por conjunto. Para leitores: contexto separado e evidência com referências. Mudanças em schema ou contrato comum podem exigir execução serial mesmo em worktrees diferentes. Cancelamento deve chegar ao runtime e revogar a capacidade de finalizar trabalho quando a reserva foi substituída; registrar cancelamento no banco, sozinho, não mata um processo.

### 3.3 Recuperação que falta antes da autonomia

O contrato deve cobrir falhas entre reserva, spawn, entrega e integração. Uma retry de chamada de ferramenta não necessariamente cria outro run; uma nova tentativa da tarefa cria. O executor informa se pode retomar a tentativa ou se precisa iniciar outra.

Quando houver dispatcher automático, registrar intenção de despacho e reserva na mesma transação, usando outbox ou mecanismo equivalente. Entrega pode ser repetida: consumidor e tool com efeito precisam de idempotência. Lease/heartbeat detectam abandono; fencing impede que um executor antigo finalize após perder a reserva. Isso não cria efeito externo exatamente uma vez: cada sistema chamado precisa suportar deduplicação ou reconciliação.

**[ABERTO]** Escolher unidade de reserva: task inteira, papel de execução ou scope de escrita. Recomendo começar por uma reserva de escrita por task e permitir revisão com permissão de leitura e publicação de parecer. Não é uma regra já implementada.

## 4. Onde incluir o Jev

### 4.1 O estado que corrige a spec antiga

**[FATO]** A task **Decidir e criar a conta do Jev (Cloudflare Workers AI ou Vercel AI Gateway)**, `12d001f9-9b79-4de6-b9b5-f9d07a8242a1`, foi consultada no Core e está `done`. Seu outcome registra escolha do Vercel AI Gateway, teste em português e uso da API de avaliação do AI SDK 7 em 2026-09-26. Isso é um registro de evidência anterior, não uma nova chamada ao provedor nesta fase.

**[FATO externo]** O catálogo atual apresenta Jev como evaluation model com perguntas `boolean`, `choice` e `score`, contexto de 32K e preço de entrada publicado a partir de US$ 0,04/M tokens. A integração oficial usa `experimental_evaluate`; não é o contrato de chat generativo. As specs locais citam 64K e US$ 0,042/M, portanto esses valores devem ser tratados como históricos até uma revisão. [Catálogo Jev](https://vercel.com/ai-gateway/models/jev), [integrações oficiais](https://vercel.com/i/jev-integrations).

**[FATO]** A task **F3 decide() com Jev, worker assíncrono e triagem de captura**, `e9910f78-a6f6-4e3e-a649-a8e6ca28dc53`, continua `open`; seu próximo passo ainda diz esperar a conta. Código pesquisado contém o planejamento e policy seedada, mas não uma implementação geral de `decide()`. A fase 2 não modificou essa task nem verificou disponibilidade atual da chave, retenção ou crédito.

### 4.2 Interface de julgamento, com persistência federada

**[RECOMENDAÇÃO]** Implementar um adapter inicial na harness do Core para os tipos usados pela fundação. Não criar um novo sistema Jev. Quando o segundo projeto precisar usar o contrato fora do Core, extrair um cliente/pacote pequeno com interface estável.

```text
entrada validada + tipo de pergunta + rubrica/versionamento
                         │
              regras determinísticas primeiro
                         │ se ambíguo e permitido
                         ▼
                adapter de avaliação Jev
                         │
             resposta tipada + probabilidades
                         ▼
        validação + calibração + política do consumidor
                         ├─ aplicar ação reversível autorizada
                         ├─ usar outro avaliador permitido
                         └─ abster-se / pedir julgamento humano
```

| Uso | Dono da pergunta e da rubrica | Dono do resultado |
|---|---|---|
| `capture.triage`, `task.classify`, `lesson.relevant` | Harness/Echo/Core | `judgment` do Core, com origem e referências |
| `content.classify`, `voice.adherence` | Creator; processamento reutilizável pode usar Prism | Banco do Creator; Core recebe resumo/ref quando ligado a uma task/run |
| `deck.audit` | Education | Artefato/avaliação da Education e referência operacional |
| `transaction.category` | Vault | Vault; provedor elegível depende de privacidade e política |
| Routing de executor | Coordenador/policy de execução | Julgamento/recomendação ligado ao run no Core |

A fundação não consulta milhares de swipes nem aprende tabelas de alunos para servir esse contrato. O projeto prepara a entrada permitida, faz o julgamento e publica evidência mínima. O mesmo modelo pode avaliar muitos domínios; a semântica da pergunta pertence ao consumidor.

### 4.3 Onde termina a responsabilidade do modelo

Jev pode inferir categoria e avaliar um trecho contra uma rubrica. Código conta, verifica datas, valida schema, impõe autorização, orçamento e transição. Um resultado com probabilidade alta não prova calibração no português nem qualidade editorial; medir por tipo em amostra rotulada, incluindo casos ambíguos e uma opção de abstenção.

Registrar versão da pergunta, hash/referência da entrada, provedor/modelo efetivo, resposta, latência, cobertura de custo e correção humana. Separar erro de serviço, resposta inválida e julgamento válido de baixa confiança. Fallback deve ser explicitamente permitido por tipo, respeitar dados/orçamento e ser observado; nenhuma mudança silenciosa de provedor.

**[RECOMENDAÇÃO]** Primeiro consumidor: sugestão de triagem de captura não sensível, em modo sombra, confirmada pelo humano. A conta criada remove uma dependência histórica, mas ainda é necessário verificar credencial segura e política de dados antes de testar. A restrição registrada no outcome antigo sobre ZDR/Hobby não foi reconferida nesta fase.

## 5. Como o sistema saberá quando e como fazer cada coisa

**[RECOMENDAÇÃO]** Converter operações recorrentes em um catálogo pequeno de capacidades e receitas de fluxo, com gatilho, pré-condições, contrato de entrada/saída, dono e versão. Descoberta orienta escolha; regras de execução decidem elegibilidade; skill orienta raciocínio e procedimento. Capacidade instalada e capacidade autorizada são verificações distintas.

```text
pedido humano / capture / horário / resultado de CI / evento de domínio
                              │
                   normalizar + deduplicar gatilho
                              ▼
                  resolver projeto e receita elegível
                              ▼
        pré-condições, dependências, autorização e orçamento
                              ▼
        contexto necessário + procedimento/skill por revisão
                              ▼
       adapter de executor → run → evidência → próximo passo
```

Exemplo de configuração proposta, ilustrativa e sem scheduler implementado:

```yaml
contract_version: 1
capability: capture.suggest-triage
owner: infinitum-core
procedure_ref: git:playbooks/capture.md
trigger: capture.created
preconditions:
  - capture_is_inbox
  - data_policy_allows_evaluation
input_schema_ref: capture-triage-input-v1
output_schema_ref: capture-triage-suggestion-v1
effects: [record_suggestion]
approval: human_before_applying_destination
executor_requirement: structured-evaluation
failure_policy_ref: capture-triage-failure-v1
```

O schema e seus identificadores precisam ser definidos antes de usar essa configuração. O exemplo descreve comportamento configurável; `pending/running/done`, cursor, horário da próxima execução e reserva ficam no Core ou no runtime dono, não no YAML. Segredos e paths por máquina ficam na configuração de instalação.

### 5.1 Três exemplos concretos

| Situação | Quando | Como |
|---|---|---|
| Nova captura de artigo | Evento de captura, após política de dados | Sugerir destino; quando ingestão for autorizada, chamar procedimento Prism/wiki com original e proveniência |
| Implementação no portal | Pedido/task com spec e pré-condições cumpridas | Ler contrato Education + Identity; executar com runtime de código; testar o resultado na venture |
| Feedback sobre aula | Correção do Pedro durante o trabalho | Registrar origem em feedback do processo; decidir se requer só conhecimento ou também mudança de script/template |

**[RECOMENDAÇÃO]** Seleção explícita de receita para tarefas conhecidas. Para pedido novo, agente propõe plano/capacidade e registra incerteza; pode usar Jev para classificação delimitada. Não construir um router universal que inventa procedimentos automaticamente.

### 5.2 Estado desejado, observado e diferença

Decisão/spec expressa o desejado. Código, ambiente e evidência expressam o observado. Um reconciliador compara os dois e abre trabalho de correção quando necessário. Exemplos: provider configurado mas sem capability test; nova release de UI disponível mas consumidor ainda em revisão antiga; procedimento revisto mas cliente ainda com cópia obsoleta.

O reconciliador não publica, migra ou aceita decisões por conta própria. Primeiro detecta e aponta a consequência; só executa a classe de ação previamente autorizada. Evento de auditoria informa que uma linha mudou; evento de domínio como `result.submitted` precisa de semântica e versão próprias para disparar um fluxo.

## 6. Decisões devem permanecer no banco?

**[RECOMENDAÇÃO] Sim.** O Core deve manter identidade, escopo, status, quem propôs/decidiu, data, supersession, condições de revisão e consequências. Texto longo explicando alternativas pode ficar no Git/vault com `doc_ref`; o status governante não deve ser duplicado como outro campo editável no Markdown.

| Objeto | Significa | Autoridade |
|---|---|---|
| `decision` | Escolha governante aceita pelo humano | Core |
| `judgment` | Classificação/avaliação probabilística ou resultado de regra | Core para fundação; projeto para domínio de produto |
| `policy` | Parâmetro operacional efetivo e override permitido | Core, com versão/proveniência proposta |
| ADR/spec | Explicação e contrato que o humano pode revisar | Git/vault do dono |
| Resultado de aceite | Evidência de que uma revisão específica atende ao critério | Contrato de run/resultado/avaliação proposto no Core |

```text
proposta + justificativa → decisão humana no Core
                                │
                     tasks + configuração/implementação
                                ▼
                      verificação por evidência
                                │
                condição de revisão → nova proposta/supersession
```

Uma decisão não vira algoritmo por estar `decided`. Quem a implementa precisa mapear consequências em policy, código, procedimento ou documentação, e provar a adoção. Esse é um elo importante entre governança e atualização.

**[RECOMENDAÇÃO]** Expor leitura escopada de decisões por ID e referência, necessária para agentes e humanos aprofundarem o brief. Antes de serviço remoto, autenticar o humano/aprovação na fronteira: o trigger que exige `actor.kind=human` não prova que a requisição foi feita por aquele humano se o chamador puder preencher a identidade.

**[ABERTO]** Explicitar como resolver decisões locais versus globais. Uma decisão local deve poder especializar o domínio; relaxar uma regra global exige aprovação explícita na autoridade global. Não usar apenas “mais recente vence” ou aceitar conflito por precedência de path.

## 7. Devemos inserir um ORM?

### 7.1 A pergunta útil é qual problema de acesso aos dados existe

**[FATO]** Core usa `pg`, SQL parametrizado e migrations SQL; Vault já usa Prisma; Atlas e Education usam driver Neon. Creator usa cliente Supabase. Essa variedade é compatível com bancos e domínios próprios. Um ORM comum não resolveria a diferença entre validações do Atlas e do MCP.

| Alternativa para o Core | Benefício potencial | Custo/limite | Posição nesta fase |
|---|---|---|---|
| SQL + `pg` atual | Controle claro de transações, claim, RLS e triggers | Tipos declarados manualmente podem divergir do schema | Preservar; melhorar fronteiras e verificação de tipos |
| Query builder/Drizzle | Composição e inferência de tipos em consultas | Exige mapeamento/schema e integração de conexão; tipos não validam tudo em runtime | Spike pequeno apenas se resolver dor mensurável |
| Prisma | Cliente relacional e ferramental; familiaridade no Vault | Introduz outra representação e workflow; não remove SQL crítico/triggers | Não migrar o Core agora por padronização |
| SQL com geração de tipos | Mantém SQL e deriva tipos de consultas/schema | Build e manutenção do gerador precisam ser avaliados | Alternativa a comparar se a dor for tipagem |

Prisma oferece TypedSQL para consultas SQL com tipos gerados. Drizzle permite SQL parametrizado e tipos, mas sua documentação ressalta que `sql<T>` não faz mapeamento em runtime. Isso reforça a distinção entre tipos declarados e validação de dado recebido. [Prisma TypedSQL](https://www.prisma.io/docs/orm/v7/prisma-client/using-raw-sql/typedsql), [Drizzle SQL](https://orm.drizzle.team/docs/sql).

**[RECOMENDAÇÃO]** Centralizar comandos de domínio e contratos antes de trocar a camada SQL. Quando necessário, avaliar um spike com uma leitura comum, uma escrita transacional e um claim concorrente; medir clareza, volume de duplicação eliminado, fidelidade das migrations e comportamento de RLS. Preservar a role de app, contexto de conta na conexão/transação e SQL/constraints do claim. Não introduzir uma migration engine concorrente às migrations atuais.

O ganho prioritário é todos os escritores respeitarem a mesma autorização e invariantes. Isso pode ser biblioteca de domínio compartilhada, funções de banco para invariantes comuns ou API autenticada, conforme consumidor. Não significa importar o processo MCP inteiro dentro do Atlas.

## 8. Onde ficam skills, agentes e subagentes

### 8.1 Vocabulário e autoridade

| Termo | Conteúdo | Onde pertence |
|---|---|---|
| Playbook | Procedimento humano legível e fundamentos | Git: raiz para procedimento comum; repo dono para domínio local |
| Skill | Unidade acionável sob demanda, instruções, referências e scripts opcionais | Repo que implementa/possui a capacidade; instalação no cliente é distribuição |
| Definição de agente | Papel, tools, limites, saída e configuração de runtime | Repo do fluxo/capacidade, com adapter nativo do host |
| Subagente | Instância delegada para uma execução | Runtime cria; Core guarda vínculo run pai/filho quando integrado |
| Actor | Identidade de quem age | Core; não criar um actor permanente para cada spawn transitório |
| Workflow | Etapas e transições de um processo | Código/config do dono; progresso de execução em Core/runtime |
| Feedback aprendido | Correção com origem, motivo e aplicação | Behmerli por processo; preferência geral no local definido pela R-25 |

**[FATO externo]** Agent Skills define `SKILL.md` com metadados e referências/scripts opcionais. O formato favorece conteúdo carregado sob demanda, mas o campo `allowed-tools` é experimental: não é uma fronteira universal de permissão. [Agent Skills specification](https://agentskills.io/specification). Skills podem ser invocadas explicitamente ou selecionadas pelo host por descrição. [OpenAI: build skills](https://learn.chatgpt.com/docs/build-skills).

**[RECOMENDAÇÃO]** Preservar a ownership atual de Prism para processamento. Procedimentos comuns do ecossistema permanecem na raiz; procedimentos próprios de uma venture devem ter dono naquela venture, mesmo se hoje a instalação está na `.claude/skills` da raiz. Inventariar referências e consumidores antes de mover qualquer skill. O caminho onde está instalado não define seu dono.

```text
procedimento canônico no Git / conhecimento e feedback na wiki
                               │
           skill com links + scripts + contrato de saída
                               │
               adapter/config nativa do host
                               │
             instalação ou snapshot com revisão/digest
                               ▼
       agente/run registra o que efetivamente carregou
```

### 8.2 Distribuição, sem prosa copiada à mão

Começar com catálogo leve em Git: ID, dono, source ref, versão/digest, escopo, entrada/saída, runtimes suportados e dependências. Registrar estado de instalação/capability report por máquina no plano operacional quando houver consumidor. Não criar tabela de catálogo completo ou marketplace próprio antecipadamente.

Adapters podem apontar a um playbook canônico quando o host consegue acessá-lo. Para cloud/checkout isolado, gerar bundle com as referências necessárias e manifest de versão. Assim o executor recebe material suficiente sem depender de paths de outro computador. Symlink é conveniência local; não é estratégia de distribuição entre Windows, Mac e cloud.

Codex documenta agentes customizados em TOML sob `~/.codex/agents/` ou `.codex/agents/`. Esse arquivo é uma adaptação do host; não se deve exigir que eve ou Hermes consumam esse TOML. O contrato compartilhado é objetivo, limites, ferramentas e saída; o formato nativo continua específico. [OpenAI: custom agents](https://learn.chatgpt.com/docs/agent-configuration/subagents).

**[RECOMENDAÇÃO]** Evitar uma DSL genérica para todos os agentes agora. Padronizar os poucos campos usados por dois consumidores, mantendo extensões nativas identificadas. Uma instalação registra também se o conteúdo carregado difere da fonte esperada; nome igual não prova equivalência.

## 9. Onde entram eve, Hermes e ferramentas semelhantes

Nesta análise, “Hermes” significa **Hermes Agent da Nous Research**, distinguindo-o dos modelos de linguagem com o mesmo nome. Essa identificação foi inferida do contexto e deve ser corrigida se Pedro estiver se referindo a outro produto.

| Candidato | Capacidade documentada verificada | Encaixe proposto | Questão que o piloto precisa resolver |
|---|---|---|---|
| Codex/Claude | Execução interativa/local; subagentes do Codex documentados | Implementação e revisão assistidas; adapters existentes são base | Exportar identidade/run/resultado e limitações de telemetria |
| eve | Framework de agentes com durabilidade, sandbox, aprovação, subagentes e traces; repo oficial declara beta | Fluxo hospedado com canais, espera longa e integrações | Acesso autenticado ao Core, replay de tools, export de evidência e controle da aprovação |
| Hermes Agent | CLI/bots, memória, skills, subagentes e MCP | Assistente persistente ou executor self-hosted de um fluxo | Conter memória/aprendizado local e provar governança/recovery |
| Workflow engine sem agente | Execução de etapas determinísticas, caso um fluxo venha a requerer durabilidade | Agendamento/retries/espera de processos conhecidos | Necessidade real de persistência; evitar dependência antecipada |
| Jev | Avaliação estruturada | Uma tool/modelo consultado por qualquer fluxo elegível | Pergunta, calibração, política de dados e abstenção |

As capacidades de eve foram conferidas na [apresentação oficial](https://vercel.com/blog/introducing-eve); sua condição beta no [repo oficial](https://github.com/vercel/eve). As capacidades gerais de Hermes constam na [documentação oficial](https://hermes-agent.nousresearch.com/docs/). Elas não demonstram integração já pronta com o Infinitum.

### 9.1 Um runtime pode coordenar o fluxo sem virar autoridade do trabalho

**[RECOMENDAÇÃO]** Um fluxo hospedado pode usar eve para sobreviver a deploys e aguardar humano; outro pode usar Hermes para operar numa máquina. O Core registra a task, referência da execução externa, resultado e aceite. O runtime permanece dono de seus checkpoints internos e tools; não duplicar cada checkpoint dele em `session` nem exigir que o Core saiba reiniciar sua stack interna.

```text
Core task + autorização + refs
             │
     adapter inicia execução no runtime
             ▼
     runtime_run_id / checkpoint interno / tools
             │
     callback ou reconciliação autenticada
             ▼
Core run + estado resumido + resultado/digest + trace_ref
```

Para cloud, o MCP stdio local não é endpoint de rede acessível. É necessário bridge/serviço autenticado sobre o domínio, ou um executor que inicie MCP em ambiente próprio com credenciais restritas. Hermes documenta clientes MCP stdio e HTTP; isso torna uma ligação tecnicamente plausível, sem provar compatibilidade com todos os hooks/gates atuais. [Hermes MCP](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp).

### 9.2 Memória e autoaperfeiçoamento exigem integração explícita

**[FATO externo]** Hermes mantém memória própria e pode criar/modificar skills. Seus diretórios externos de skills não constituem proteção de escrita: um processo com permissão pode modificar arquivos compartilhados; a documentação também descreve precedência local. [Hermes skills](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills), [Hermes memory](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory).

**[RECOMENDAÇÃO]** Manter memória do runtime como cache/contexto do executor e candidata a conhecimento. Feedback útil vai à wiki com proveniência; melhoria de skill vira patch no repo dono; regra governante vira proposta. O runtime não deve alterar silenciosamente a skill compartilhada nem criar uma segunda autoridade para decisões/preferências. Para o piloto, usar bundle imutável ou permissão de filesystem apropriada e área separada de propostas.

### 9.3 Critérios de adoção

Adotar um candidato quando uma task concreta demonstrar: capacidade necessária indisponível ou cara no executor atual; integração sem duplicar work state; resultado e trace exportáveis; identidade/autorização corretas; retomada e cancelamento observáveis; custo do ciclo completo; versões pinadas e rollback possível. Comparar com baseline de um agente. “Tem mais recursos” não é critério suficiente.

**[RECOMENDAÇÃO]** Não instalar eve e Hermes simultaneamente como nova fundação. Primeiro implementar o envelope de run/evidência; depois testar um único fluxo com o candidato que resolve sua necessidade. A escolha fica reversível porque o Core depende do contrato do adapter.

## 10. Como manter o sistema atualizado

### 10.1 Atualizar por impacto

**[RECOMENDAÇÃO]** Toda alteração deve identificar o que invalida: contrato, procedimento, conteúdo, dependência ou instalação. Cada ativo compartilhado precisa de dono e referências de consumidores. A task de mudança só fica completa quando o escopo de adoção combinado tem evidência; publicar uma nova versão da origem é uma etapa.

```text
mudança / correção / falha / release externa
                    │
             identificar dono + consumidores
                    ▼
      aplicar na autoridade correta + guardar proveniência
                    ▼
       gerar/atualizar derivados + checks proporcionais
                    ▼
      distribuir versão → consumidor valida compatibilidade
                    ▼
     registrar adoção/evidência → observar → revisar/rollback
```

| O que mudou | Autoridade a atualizar | Propagação e prova |
|---|---|---|
| Campo/tool do Core | Domínio/schema/contrato Core | MCP, Atlas e demais escritores; casos de compatibilidade e caminho real |
| Decisão | Core e justificativa referenciada | Consequências em tasks/config/docs; evidência de implementado/verificado |
| Conhecimento de fonte | Wiki com original/raw/proveniência | Índices regenerados; amostra de afirmações e utilidade |
| Feedback de trabalho | Feedback do processo ou preferência geral | Contexto de tasks futuras; medir repetição da falha corrigida |
| Melhor forma de executar | Playbook/skill/scripts do dono | Atualizar bundle; testar caso que motivou a melhoria |
| Tokens/componentes UI | Identity | Sincronizar consumidores e verificar visual/responsivo em cada produto |
| Dependência externa | Manifest/lock do projeto consumidor | Proposta de upgrade, checks, revisão de quebra e rollout |
| Configuração de máquina | Instalação local | Capability report/doctor com versão efetiva, sem guardar segredo |

Dependabot pode abrir PRs de atualização de dependências a partir da configuração do repo. Isso automatiza descoberta/proposta; não demonstra compatibilidade do produto. [GitHub: version updates](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-version-updates).

### 10.2 Documentação por classe

Documentação de interface/schema deve ser gerada ou validada contra código onde isso for útil. Tutorial/procedimento precisa ser exercitado por um consumidor. Arquitetura precisa manter “existente” e “proposto” separados. Evidência de pesquisa é um snapshot datado: não reescrevê-la como se fatos antigos fossem atuais. Estado de task e implantação deve ser exibido a partir do Core/serviço, ou rotulado claramente como snapshot.

Não basta pedir ao LLM “atualize toda a documentação”. Uma alteração de `create_task` tem uma lista finita de consumidores impactados; um feedback sobre deck tem outro escopo. A atualização pode ser automatizada quando houver transformação determinística ou uma correção autorizada; interpretação e mudança de regra precisam de curadoria.

Nenhum monitor descobre com garantia toda mudança de significado. Para reduzir pontos cegos, a alteração precisa declarar seu impacto e os consumidores; feedback e incidentes precisam entrar por caminhos conhecidos; uma revisão amostral cobre o que os gatilhos não capturam. “Tudo atualizado sempre” deve virar um conjunto de obrigações verificáveis, com cobertura e exceções visíveis.

**[RECOMENDAÇÃO]** Associar contrato/capacidade às referências de documentação e consumidores, iniciando pelas escritas do Core e pela UI de Identity. A mudança declara quais referências precisam ser revisadas e quais foram verificadas. Se um cliente ainda usa versão antiga, registrar diferença sem afirmar que todo o ecossistema foi atualizado.

### 10.3 Feedback não precisa virar regra imediatamente

```text
correção do Pedro + origem
        ▼
feedback no processo / preferência geral conforme R-25
        ▼
lição candidata → melhoria concreta do método/código/template
        ▼
caso real de regressão + avaliação de utilidade
        ▼
mudança aplicada no escopo autorizado / proposta de regra global
```

O conhecimento da correção é registrado imediatamente; elevar a correção a regra global é outra ação. Preservar motivo, exemplos e limites. Medir se a correção volta a ocorrer; lint, nota de quiz e sucesso de retrieval continuam sem equivaler a aprovação editorial. A organização atual do Behmerli já fornece a casa desse material. [Behmerli rules](C:/Users/kadil/Documents/Projects/Infinitum/Behmerli/AGENTS.md:57).

### 10.4 Manutenção orientada a eventos, com reconciliação limitada

Para alterações conhecidas, checks de CI e publicação de capabilities resolvem melhor que um agente varrendo todos os repos diariamente. Para deriva não capturada, uma revisão periódica pequena pode reconciliar versões e amostrar fontes/procedimentos. Só notificar mudança material, falha, risco concreto ou ação humana necessária. Não foi criada automação nesta fase.

**[FATO]** Há `harness-lint`, `wiki-lint`, `wiki-index` e `drift-check`. O último pode criar/atualizar tasks e consulta infraestrutura de ventures; não foi executado como se fosse somente leitura. [Drift checker](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/scripts/drift-check.ts:1).

**[RECOMENDAÇÃO]** Evoluir para check/report separado de apply. Cada projeto publica saúde e compatibilidade, com momento e cobertura da observação. O Core exibe o report; não consulta tabelas de produto de todas as ventures. Report vencido significa estado desconhecido, não serviço saudável ou falho por presunção.

## 11. Devemos pensar em CLI? Para que serve?

**[RECOMENDAÇÃO] Sim: começar por uma CLI operacional pequena.** CLI é uma interface de comandos para humano, script, CI e scheduler chamarem operações sem depender de uma conversa com LLM. MCP é uma interface de tools para clientes de agentes; Atlas é uma interface visual. Os três devem chamar o mesmo domínio.

```text
terminal/scripts ── CLI ──────┐
agente ─────────── MCP ───────┼─► comandos de domínio / autorização / transações
humano ─────────── Atlas ────┘                    │
                                                 ▼
                                                Core
```

**[FATO]** Já há CLIs no ecossistema: `infinitum-hook`, Echo, `creator` e Transcriptum, além de uma entrada CLI no Research. O que falta é uma superfície operacional uniforme para Core/contexto/runs e diagnóstico de instalação.

| Comando ilustrativo, ainda não implementado | Utilidade | Primeira prioridade |
|---|---|---|
| `infinitum core whoami --json` | Diagnosticar identidade/conta | Alta |
| `infinitum core context <slug> --json` | Obter contexto escopado para um script | Alta |
| `infinitum core task read <id>` | Consultar trabalho sem abrir chat | Alta |
| `infinitum doctor --project <slug>` | Conferir versão, configuração presente e capacidades, com redaction | Alta |
| `infinitum core run record --input <arquivo>` | Publicar evidência de executor/CI | Após contrato de run |
| `infinitum skills plan/apply` | Inspecionar/distribuir revisão de capacidades | Após catálogo e estratégia de instalação |
| `infinitum ...` como fachada de tools de venture | Descobrir e delegar para `creator`, Transcriptum etc. | Só quando houver demanda |

Separar operação de leitura de mutação; JSON estruturado, erros com código, exit codes estáveis, identidade e `conversation/run_id` quando pertinentes. Reenvio seguro precisa de chave de idempotência nas operações com efeito. Comandos de diagnóstico não devem exibir secrets nem fazer chamadas pagas por padrão.

CLI não precisa incluir TUI, runtime de agente ou um scheduler próprio. Um comando `doctor` pode operar localmente e reportar verificações não realizadas. Para o primeiro consumidor local, reaproveitar a biblioteca; quando houver serviço remoto, chamar a mesma API autenticada usada por outros clientes.

## 12. Como separar projetos e permitir herança

### 12.1 Composição em camadas

**[RECOMENDAÇÃO]** Preservar os repos independentes. Herança deve significar consumo explícito de contratos, pacotes e procedimentos, com versões; não exigir que todos usem a mesma stack ou conheçam todos os bancos.

| Camada | Conteúdo compartilhado | Particularidade permitida |
|---|---|---|
| Ecossistema | Constituição, governança, nomenclatura, princípios e procedimentos comuns | Especialização de domínio sem afrouxar invariantes globais |
| Core | Trabalho, identidade, decisão, política operacional, evidência | Estado de cada projeto escopado |
| Sistema reutilizável | Prism, Identity, Transcriptum e capacidades futuras justificadas | Interface estável, sem conhecer banco de cada venture |
| Projeto/venture | Schema de produto, usuário, rubricas, fluxos e documentação local | Stack e cadência próprias |
| Máquina/runtime | Paths, segredos, cliente instalado, backend, sandbox | Adapter específico e capability report |
| Execução | Versões efetivas, autorização, orçamento, resultado | Snapshot imutável de contexto/procedimento consumido |

```text
constituição + decisões globais
              │
     contratos compartilhados versionados
              │
    ┌─────────┼─────────────┐
    ▼         ▼             ▼
 Creator   Education      Vault
 + Prism   + Identity     + stack própria
 + regras  + rubricas     + política de dados
 locais    locais         locais
    │         │             │
    └── capabilities / evidência / refs ──► Core/Atlas
```

### 12.2 Contrato mínimo de um projeto

Em vez de duplicar o registro `project` num YAML, o repo pode conter um descriptor de contrato estável: schema/version, referência ao projeto Core, dono da capacidade, comandos de instalação/verificação, interfaces oferecidas, dependências compartilhadas, referências de documentação e regras locais. Stage, task, próximo passo e saúde observada continuam no plano operacional.

Paths concretos e segredos não entram nesse descriptor. Campos precisam ter consumidor e schema antes de nascer. Começar com dois casos: Atlas/Core e Education/Identity. O descriptor pode viver em config/docs existentes até haver necessidade de um padrão comum; não introduzir arquivos de estado na raiz.

### 12.3 Herança tem resolução e validação

Definir separadamente resolução de instruções, configuração e permissão. Instrução local complementa a constituição. Policy de projeto sobrepõe só chaves autorizadas. Permissão efetiva é interseção entre autorização humana, escopo do serviço/projeto e capacidade do runtime; um arquivo mais próximo não concede privilégio maior.

O resolvedor precisa mostrar de onde veio cada valor efetivo e falhar com erro explícito em conflito proibido. Brief inclui apenas o necessário do projeto e seus contratos. Dependência entre projetos pode entregar um capability report ou resultado pinado sem importar todas as sessões/backlogs daquele projeto.

**[FATO]** O próprio hook informa que o cliente desta conversa não lê `AGENTS.md` acima da raiz git; ele injeta a constituição. A herança atual já requer um mecanismo de distribuição. Abrir um checkout-filho não garante que todos os clientes recebam as mesmas instruções. O contrato proposto inclui verificação do conteúdo efetivamente entregue.

### 12.4 Compatibilidade e atualização entre repos

Biblioteca compartilhada deve ter revisão/digest e contrato de compatibilidade. Consumidor registra o que usa; release da origem informa mudanças incompatíveis. Usar estratégia expand/contract para schema/interface quando necessário: adicionar suporte compatível, migrar consumidores, comprovar adoção, então retirar legado. Não alterar todos os repos de uma vez sem necessidade.

Para cópias de UI: manifest de origem e diff do snapshot gerado; ajustes de produto fora da cópia canônica. Para Prism editável: registrar revisão efetiva no run, porque mudança local pode afetar o consumidor sem mudar seu lockfile. Para cloud: empacotar dependências explicitamente, sem pressupor repos vizinhos.

Core fica indisponível: produtos que não precisam dele para servir sua operação devem continuar. Um portal não deve consultar o Core a cada aula exibida apenas para estar integrado. A coleta de evidência pode usar spool e reenvio; nova reserva/autorização de trabalho depende do control plane. Integração operacional não exige acoplamento de disponibilidade no caminho de cada usuário.

## 13. O que ainda estava faltando no desenho

| Lacuna | Por que importa | Tratamento proporcional |
|---|---|---|
| Contrato de todos os escritores | Atlas e MCP podem aceitar formas diferentes de trabalho | Compartilhar comando/validação; testes de equivalência de caminhos |
| Atomicidade de triagem | Destino e consumo de capture podem se separar | Operação transacional e idempotente |
| Catálogo de capacidades efetivas | Prompt pode recomendar tool/runtime ausente | Manifest + capability test/report; ausência explícita |
| Contexto e distribuição por versão | Copia/symlink/editável não identifica o que foi consumido | Proveniência de bundle e manifest por run |
| Aprovação ligada ao efeito | Uma aprovação de plano não vale para qualquer artefato futuro | Bind a escopo/revisão/ação; expiração/revogação conforme risco |
| Dados elegíveis por executor | Novo runtime/gateway amplia locais onde conteúdo pode ir | Política por classe de dado/capacidade, validada antes de dispatch |
| Vida útil da evidência | Referência pode continuar enquanto raw expirou | Retenção e acesso explícitos; resultados duráveis e status de raw |
| Recovery e efeitos externos | Reexecução durável pode repetir tool com efeito | Chaves de idempotência, reconciliação e cancelamento real |
| Limite de conexões/compute | Vários processos MCP multiplicam pools; polling pode manter Neon acordado | Orçamento de concorrência, backoff e leases proporcionais |
| Melhoria de procedimento versus regra | Autoaperfeiçoamento pode propagar uma preferência local globalmente | Curadoria e proposta na autoridade adequada |
| Conflito semântico na integração | Worktree não torna dois patches independentes | Contrato de interface, integrador e teste do resultado combinado |
| Observabilidade com cobertura | Filho/runtime externo pode não exportar todo custo | Identidade de origem/dedupe/unknown; não somar rollups duas vezes |
| Entrega versus aceite | Status e tests não representam utilidade ou autorização de publicação | Resultado versionado + review/aceite por critério |

**[INFERÊNCIA]** Essas lacunas são mais determinantes para a confiabilidade que a escolha antecipada de ORM, modelo ou framework. São também os critérios pelos quais um framework deve ser comparado.

## 14. Sequência recomendada e critérios de validação

Os passos abaixo são recomendações de pesquisa. Não constituem tasks de implementação autorizadas. Nesta sequência, o contrato de run permanece a primeira entrega de produto da fase 1; a leitura do ecossistema acrescenta pré-condições para ampliar seus consumidores.

| Passo | Entrega | Como comprovar |
|---|---|---|
| A. Fixar autoridade e envelope | Spec curta task/session/run/result/aceite + matriz de escritores | Um resultado reconstruível por refs, revisão e critérios; sem ambiguidade de `done` |
| B. Piloto assistido de run/evidência | Um executor e um review, sem scheduler/router autônomo | Retry identificada; reenvio não duplica; review aponta digest; uso ausente é unknown |
| C. Alinhar fronteira dos escritores | Comando compartilhado para criar/fechar/triagem; autorização por caminho | Atlas/MCP/CLI respeitam invariantes; falha parcial não deixa meia triagem |
| D. Distribuição observável | Um catálogo mínimo e proveniência da UI/skill usada | Windows e consumidor isolado mostram origem/revisão; divergência é detectada |
| E. Jev em sombra | Um tipo não sensível e amostra humana, reaproveitando F3 | Acerto/abstenção por tipo e idioma, erros de serviço distintos, nenhuma decisão humana automática |
| F. CLI pequena | whoami/context/task read/doctor + publicação de evidência quando pronta | Mesmo resultado/erro do domínio; saída estável; segredo omitido |
| G. Dois escritores | Ownership recuperável, readiness, integração e recovery | Um vencedor por reserva; resultado antigo recusado; checks do conjunto |
| H. Um runtime persistente candidato | eve ou Hermes para um fluxo com espera/canal necessário | Queda/restart/cancel/replay observados e custo/qualidade comparados ao baseline |

Jev em sombra pode ser pesquisado antes ou em paralelo ao contrato de run, pois classificar uma captura não depende de vários agentes escritores. Despacho autônomo permanece dependente das garantias de ownership, autorização, recuperação e evidência.

### 14.1 Dois pilotos respondem a perguntas diferentes

**Piloto de coordenação:** task pequena de código ou documento, executor + revisor com contexto independente, resultado pinado e checks. Responde se o Core conecta tentativa, resultado, avaliação e aceite. Melhor primeiro piloto para a proposta control plane.

**Piloto de julgamento:** 16 ou mais capturas não sensíveis rotuladas pelo Pedro, sugestões Jev e análise de erros/abstenção. A F3 já menciona 16 e ≥80% de acerto; esse critério histórico pode ser insuficiente para tipos de maior risco. Responde se a função de avaliação é útil naquele domínio; não valida multiagente nem autonomia.

```text
coordenação: task → run → resultado → revisão → aceite
julgamento: exemplos rotulados → pergunta versionada → sugestões → comparação humana
                                         │
                           evidência para policy futura
```

**[ABERTO]** Pedro escolher a unidade de aceite do piloto, o trabalho concreto e o limite de autonomia. A proposta principal é começar com coordenação assistida e usar Jev apenas em uma pergunta delimitada; a comparação de runtimes vem depois de conseguir medir esse ciclo.

### 14.2 Relação com o backlog existente

| Trabalho já registrado | UUID completo | Como esta pesquisa se relaciona |
|---|---|---|
| Analisar Core como control plane multi-agent vendor-neutral | `9750054f-90e2-46b8-8386-de4c712c92a3` | Origem da fase 1; nova fase tem task própria |
| F3 decide() com Jev, worker assíncrono e triagem de captura | `e9910f78-a6f6-4e3e-a649-a8e6ca28dc53` | Reaproveitar para julgamento; revisar próximo passo obsoleto quando o escopo de execução for retomado |
| Decidir e criar a conta do Jev (Cloudflare Workers AI ou Vercel AI Gateway) | `12d001f9-9b79-4de6-b9b5-f9d07a8242a1` | Consultada como done; teste e restrições registrados no outcome |
| Permitir desfazer claim acidental de task no Core | `67058658-23e8-411c-9350-3ce3fe8f609b` | Ponteiro da fase 1; cobre parte da recuperação, não toda coordenação |
| F4 laço de evals: suíte multi-cliente, revisão semanal e lições | `1ee95306-a4a9-4245-9893-e39e0733acf3` | Ponteiro da fase 1; aproveitar para qualidade por evidência, sem confundir diagnóstico e gate editorial |

Somente F3 e conta Jev tiveram conteúdo/status reconferidos nesta fase; os demais são referências da fase 1. A pesquisa não alterou prioridade, stage, decisões aceitas, schemas ou código de produto.

## 15. Proveniência e verificação

### 15.1 Pontos de código e intenção consultados

| Fonte | Uso |
|---|---|
| [Core DB](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/db.ts:1), [tools](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/tools.ts:102), [domain tasks](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/tasks.ts:123) | SQL, conexão, claim e fronteira de validação |
| [Core package](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/package.json:1) | Dependências e suíte de verificação |
| [Atlas DB](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-atlas/lib/db.ts:1), [actions](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-atlas/app/actions.ts:1) | Contexto de conta e caminhos próprios de escrita |
| [Identity package](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-identity/ui/package.json:1), [Education package](C:/Users/kadil/Documents/Projects/Infinitum/ventures/infinitum-education/app/package.json:1) | Herança UI por pacote local |
| [Prism package](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-prism/pyproject.toml:1), [Creator package](C:/Users/kadil/Documents/Projects/Infinitum/ventures/infinitum-creator/pyproject.toml:1) | Ownership e dependência reutilizável |
| [Creator CLI](C:/Users/kadil/Documents/Projects/Infinitum/ventures/infinitum-creator/creator/interfaces/cli.py:1) | CLI de domínio existente |
| [Vault package](C:/Users/kadil/Documents/Projects/Infinitum/ventures/infinitum-vault/package.json:1) | Prisma já adotado no domínio financeiro |
| [Research instructions](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-research/CLAUDE.md:1), [entrypoint](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-research/main.py:1) | Distinguir código presente, intenção e operação não demonstrada |
| [HARNESS §7](C:/Users/kadil/Documents/Projects/Infinitum/specs/HARNESS-SPEC-v0.2.md:185), [MEMORY §13](C:/Users/kadil/Documents/Projects/Infinitum/specs/MEMORY-SPEC-v0.1.md:654) | Contratos planejados do Jev e análise em escala; preços/limites confrontados com fonte atual |
| [Constituição](C:/Users/kadil/Documents/Projects/Infinitum/AGENTS.md:1), [Behmerli](C:/Users/kadil/Documents/Projects/Infinitum/Behmerli/AGENTS.md:1) | Governança, escopo e autoridade do conhecimento |
| [Orchestration](C:/Users/kadil/Documents/Projects/Infinitum/playbooks/orchestration.md:1), [research](C:/Users/kadil/Documents/Projects/Infinitum/playbooks/research.md:1), [verify](C:/Users/kadil/Documents/Projects/Infinitum/playbooks/verify.md:1) | Procedimento desta pesquisa |

As fontes oficiais externas estão vinculadas junto às afirmações. Leitura em 2026-10-01; specs locais são intenção, catálogo de fornecedor é especificação publicada, tasks são registros operacionais. Nenhum desses substitui um teste real do novo desenho.

### 15.2 Revisões dos repos inventariados

HEAD identifica a base Git consultada, não certifica ausência de diffs nem implantação. As observações são do checkout local. Hash SHA-256 da fase 1 antes da pesquisa: `5db1cc404fb2b074fe4c658beed9541074b03cfe7cd5561a522bafe684a2b460`.

| Repo | HEAD observado |
|---|---|
| Core | `715903561bde147964af42be71b570846993701a` |
| Atlas | `d1e9c93e8ee5f10fac59cd4bb61eec43259497d8` |
| Identity | `238eb70d7d1de9bbb943ea02f7cb3f71e8de878f` |
| Prism | `bd3907552aea1c567ace317f32306bc31d1be930` |
| Benchmark | `6d60d2b15e84a7ebc20a15d5255252ee482d6537` |
| Research | `c1a2f225bd3a51fbf8877e2366eba2b2648ee81b` |
| Transcriptum | `f0bbae8f76effa3ba71e07bbe5c01182477aea21` |
| Creator | `656497988e5e3ff0583954641fe82a1a9d5e05dc` |
| Education | `2bc41a47990b0d3573fa941b567e44ecb148cd3f` |
| Vault | `8f477bc0bda0f6f6c3f713469e4d9de43d228d58` |
| V Infinitum | `bd1aba44cfd0cc29127d84e899427c78fa58900d` |

### 15.3 Verificações e limites

Verificado ao vivo: MCP de identidade, criação/claim/read/update/checkpoint da task desta pesquisa, leitura da F3 e da conta Jev; existência e conteúdo dos arquivos citados; documentação externa oficial. O documento inicial foi preservado e a fase 2 tem arquivo próprio.

Verificação do repo: `cd mcp; npm test` passou em 2026-10-01 com TypeScript, ESLint, 102 testes aprovados, zero falhas e um teste ignorado por falta de permissão de symlink. A tentativa inicial no sandbox falhou com `EACCES` de rede para o Neon; a execução com acesso de rede passou. Os testes de escrita usam rollback. Isso confirma a suíte existente, não implementa nem valida os contratos propostos.

Verificação do artefato: todos os 29 links de arquivo local existentes foram conferidos; pares de cercas de código foram conferidos; o SHA-256 do documento da fase 1 permaneceu igual. A alteração autoral desta fase é apenas este documento. Os READMEs/fontes de outros projetos foram lidos, não editados.

Não verificado: deploy/saúde dos produtos, bancos de ventures, credencial/retention/crédito atual do Jev, integração operacional de eve/Hermes, cliente Mac, toda a documentação e todas as condições adversariais de concorrência. Testes do Core não validam automaticamente esses componentes. Não foram feitos installs, migrations, publicação ou mudança de regra.

## Rastreio

Esta pesquisa é entregue pela task `e5fe75f4-150c-4a4d-b371-8047fa20efd7`. As recomendações de implementação aguardam revisão humana; não foram materializadas como backlog adicional. Referências existentes estão na seção 14.2. A aceitação da direção deve resolver as consequências em tasks ou justificativas pelo fluxo de decisão do Core.

Proposta registrada no Core: **Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente**, `7ebfa39d-1d04-4eba-9d51-c4499dce5ff2`, status `proposed`. Recomenda spec curta e piloto antes de adoção de runtime persistente; reaproveita a F3 para julgamento Jev delimitado. Aceitar a direção não autoriza automaticamente migration, instalação, publicação ou custo recorrente. Nenhuma decisão foi aceita nesta pesquisa.
