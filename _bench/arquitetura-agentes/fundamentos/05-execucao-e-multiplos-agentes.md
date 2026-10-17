# Execução e múltiplos agentes

## Recomendação

Usar workflows explícitos para coordenar trabalho e agentes para resolver etapas que exigem julgamento. Começar com poucos workers, tarefas delimitadas e uma saída verificável por tarefa. Aumentar a concorrência quando houver ganho medido, capacidade de integração e orçamento.

O coordenador não precisa ser um LLM sempre ativo. Fila, limites, prazos, seleção de tarefas prontas e persistência podem ser código convencional. Um modelo pode ajudar a decompor trabalho quando a decomposição não é conhecida de antemão.

## Escolher o padrão pelo trabalho

| Padrão | Quando funciona | Exemplo | Cuidado |
|---|---|---|---|
| Um agente com ferramentas | Tarefa coerente e contexto compartilhado | Corrigir um erro localizado | Dar testes e limite de tentativas |
| Pipeline | Etapas conhecidas com dependências | Capturar → extrair → revisar → publicar | Não publicar antes do aceite |
| Fan-out/fan-in | Subtarefas independentes | Pesquisar três mercados | Sintetizar divergências e duplicações |
| Especialista como ferramenta | Precisão local ou contexto separado | Auditoria de métricas | Retornar evidências e limites |
| Handoff | Outro agente assume a próxima etapa | Triagem → atendimento especializado | Transferir responsabilidade explicitamente |
| Autor e revisor | Critério verificável ou risco de erro | Código e revisão; texto e checagem factual | Evitar que revisão vire concordância ritual |
| Debate/ensemble | Questão ambígua e ganho comprovado | Comparar hipóteses | Consenso pode ser erro correlacionado |
| Rede de agentes entre serviços | Organizações e runtimes independentes | Parceiro externo recebe uma tarefa | Identidade, status, cancelamento e contratos |

## Paralelismo útil versus aparente

Pesquisar fornecedores diferentes pode ser independente. Escrever cinco arquivos que implementam o mesmo contrato exige alinhamento prévio. Agentes mexendo no mesmo parágrafo, schema ou configuração disputam uma região compartilhada.

Antes de delegar, definir entradas, saída, áreas de escrita, dependências e critério de aceite. Cada worker recebe um pacote suficiente para sua parte, não uma cópia de todas as conversas.

Uma aproximação de planejamento:

```text
tempo total = parte sequencial + maior ramo paralelo + coordenação + integração + revisão
```

Pela decomposição de Amdahl, se 40% de uma tarefa são sequenciais, quatro workers dariam no máximo cerca de 1,82× de aceleração antes de contar coordenação. É um exemplo matemático, não previsão de desempenho dos modelos.

## Contrato de trabalho do worker

| Campo | O que precisa dizer |
|---|---|
| Identidade | task_id, run_id, attempt_id e responsável |
| Objetivo | Resultado esperado e para quem ele serve |
| Escopo | O que pode ler, alterar e entregar |
| Entradas | IDs, revisões e referências dos materiais |
| Restrições | Orçamento, tempo, ferramentas e efeitos permitidos |
| Aceite | Critérios e verificações obrigatórias |
| Saída | Artefatos, resumo, evidências e limitações |
| Falha | Como sinaliza bloqueio, pede informação e encerra |

Um papel como “especialista de marketing” não preenche esses campos. A especialização real vem de procedimento, ferramentas, dados e avaliação adequados.

## Ciclo de execução proposto

```mermaid
stateDiagram-v2
  [*] --> Queued
  Queued --> Running: dependências prontas e reserva válida
  Running --> WaitingHuman: informação ou decisão necessária
  WaitingHuman --> Running: resposta vinculada à revisão
  Running --> Verifying: entrega registrada
  Verifying --> Accepted: critérios satisfeitos
  Verifying --> Running: correção delimitada
  Running --> Retryable: falha transitória
  Retryable --> Queued: orçamento e política permitem
  Running --> Failed: falha terminal
  Queued --> Cancelled
  Running --> Cancelled
  Accepted --> [*]
```

“Processo terminou”, “modelo respondeu” e “tarefa aceita” são eventos diferentes. Uma resposta de sucesso sem artefato verificável não encerra o trabalho.

## Concorrência e recuperação

Proposta para uma operação que começa a ter vários workers:

1. Reservar tarefa e orçamento de forma atômica, com revisão esperada.
2. Emitir uma concessão temporária de execução: owner, validade e número crescente de geração.
3. Renovar por heartbeat; recuperar trabalho abandonado quando a concessão expirar.
4. Rejeitar gravações de um worker antigo após uma nova geração assumir. Esse número é um *fencing token*.
5. Persistir checkpoints nas fronteiras úteis e registrar a saída antes de declarar conclusão.
6. Cancelar execução e filhos; tratar chamadas já em andamento e efeitos já realizados separadamente.

A proteção só vale se o serviço que grava o efeito também verificar a concessão ou a revisão. Colocar um token no prompt não aplica bloqueio algum.

## Repetição e efeitos externos

Workflows duráveis podem retomar o controle, mas uma ação pode acontecer e a confirmação se perder. Enviar um anúncio, cobrar, publicar ou escrever num sistema externo requer identificação do efeito e reconciliação.

Usar uma chave estável por intenção de efeito, independente da tentativa. Se houver suporte, enviá-la ao provedor. Persistir o identificador retornado. Quando o resultado for ambíguo, consultar o destino antes de repetir. Se o destino não oferece idempotência nem consulta confiável, parar em estado “resultado desconhecido” e resolver explicitamente.

Não prometer *exactly once* para efeitos arbitrários. Retry seguro, deduplicação, consulta do destino e compensação são mecanismos complementares.

## Opções de runtime e harness

As capacidades abaixo são documentais. O encaixe é julgamento desta pesquisa; não houve benchmark local.

| Opção | Responsabilidade principal | Quando considerar | Custo de engenharia/limite |
|---|---|---|---|
| Codex exec/SDK/app-server | Harness de trabalho com ferramentas e arquivos | Reaproveitar execução competente e interfaces oficiais | Integração, acesso e estado de negócio continuam seus |
| Claude Agent SDK | Harness do Claude Code como biblioteca | Trabalho com arquivos/ferramentas e ecossistema Claude | Autenticação e termos próprios; não é SDK multivendor neutro |
| OpenHands SDK | Agentes de software e ambientes locais/remotos | Engenharia de código com controle do runtime | Operar sandbox, modelos e integração |
| OpenAI Agents SDK | Loop, ferramentas, agentes e handoffs | Aplicação que controla seu próprio workflow | Persistência e hospedagem precisam ser configuradas |
| Deep Agents/LangGraph | Harness pronto ou grafo customizado com checkpoints | Fluxos multivendor e controle de estado | Escolher backend persistente; RAM não sobrevive a restart |
| Mastra | Framework TypeScript com workflows, agentes e memória | Produto em TypeScript e desenvolvimento integrado | Inspecionar persistência e compatibilidade de versões |
| Pydantic AI | Agentes Python com contratos tipados e integrações duráveis | Equipe Python e validação de saídas | Tipagem valida estrutura, não verdade |
| Microsoft Agent Framework | Agentes/workflows e integrações empresariais | Ecossistema Microsoft, Python/.NET e afins | Avaliar a superfície atual, não assumir AutoGen antigo |
| Google ADK | Agentes e composição de workflows | Integração com ferramentas e serviços Google | Confirmar recursos por linguagem e runtime |
| CrewAI | Crews e Flows orientados a tarefas | Composição de papéis e workflows | Papéis não substituem verificações nem recuperação |
| DBOS | Workflows e filas duráveis apoiados em banco | Serviço pequeno/médio com necessidade real de retomada | Determinismo, steps e versionamento exigem disciplina |
| Temporal | Coordenação durável de trabalho distribuído | Longas esperas, vários serviços e operação mais exigente | Maior complexidade e custo operacional |
| Hermes | Assistente persistente com memória e skills | Explorar rotina pessoal e reutilização de procedimentos | Perfis isolados; não compartilhar diretório de estado sem protocolo |
| OpenClaw | Gateway de assistente, sessões e integrações | Assistente conectado a canais e ferramentas | Não presumir que gateway seja controle de produção completo |
| n8n/Dify | Integração e workflows visuais | Captura, eventos, aplicações e automações previsíveis | Licenças/planos e limites de cada modo; evitar duplicar autoridades |

Fontes: [OpenAI](https://developers.openai.com/api/docs/guides/agents), [Codex](https://developers.openai.com/blog/codex-as-a-platform), [Claude SDK](https://code.claude.com/docs/en/agent-sdk/overview), [OpenHands](https://docs.openhands.dev/sdk), [LangGraph](https://docs.langchain.com/oss/python/langgraph/persistence), [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview), [Mastra](https://mastra.ai/docs/workflows/overview), [Pydantic AI](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/), [Microsoft](https://learn.microsoft.com/en-us/agent-framework/overview/), [ADK](https://google.github.io/adk-docs/agents/multi-agents/), [CrewAI](https://docs.crewai.com/en/concepts/flows), [DBOS](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial), [Temporal](https://docs.temporal.io/ai), [Hermes](https://github.com/NousResearch/hermes-agent/blob/main/website/docs/user-guide/features/memory.md), [OpenClaw](https://docs.openclaw.ai/concepts/architecture), [n8n](https://docs.n8n.io/hosting/scaling/queue-mode/), [Dify](https://docs.dify.ai/en/guides/application-orchestrate/creating-an-application).

## O que os contratos documentados realmente dizem

LangGraph separa checkpoint de thread e store entre threads; sua documentação alerta que `MemorySaver` perde dados no restart. Isso confirma a importância de escolher o backend. [Persistence](https://docs.langchain.com/oss/python/langgraph/persistence) — F26.

DBOS registra steps e retoma trabalho, mas exige controle do determinismo e trata mudanças de workflow por versão. Temporal fornece recuperação e esperas duráveis. Nenhum dos dois torna correta a interpretação de uma tarefa pelo modelo. [DBOS](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial), [Temporal](https://docs.temporal.io/ai) — F29–F30.

## Lições de construtores em operação

A Stripe combina nós de código determinístico e etapas de agente em seus *blueprints*, com feedback automatizado e revisão humana. A principal lição aplicável é codificar rotinas previsíveis e preservar liberdade somente onde ela ajuda. [Minions, parte 2](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) — F66.

A Cursor relata planejamento e workers em experimentos de grande escala e também dificuldades de coordenação e necessidade de reiniciar contextos. Volume de código e tempo de execução não provam produto aceito. Sua experiência de remover um integrador é um contraexemplo a exigir um agente integrador permanente para todo sistema. [Scaling agents](https://cursor.com/blog/scaling-agents) — F67.

O estudo MAST classifica falhas de especificação, alinhamento entre agentes e verificação/encerramento. É um mapa útil de testes, não uma taxa de falha aplicável a qualquer implantação. [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657) — F68.

## Recomendação prática de composição

Escolher **um harness inicial** e um protocolo de tarefas. Para código, comparar primeiro um executor pronto e um baseline humano assistido. Para workflows variados, testar uma implementação pequena com contratos próprios antes de adotar outro framework.

Adicionar DBOS ou Temporal quando recuperação de processo e esperas duráveis se tornarem requisito comprovado. Não sobrepor dois schedulers, duas filas autoritativas e dois mecanismos de retry sem definir qual controla cada nível.

A integração é uma responsabilidade obrigatória; não precisa ser um cargo, agente ou serviço permanente. O mesmo vale para planejamento e revisão.
