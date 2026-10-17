# Reaproveitar sistemas abertos para evoluir o Infinitum

Pesquisa de 11/10/2026. Task «Comparar bases abertas para evolução geral do Infinitum» (fef6ddcb), autorizada por Pedro nesta conversa. Complementa a [avaliação anterior de Ruflo](ruflo-and-agent-runtime-options-2026-10-11.md) e o [diagnóstico de autonomia](agents-autonomy-diagnosis-2026-10-11.md). Este relatório compara mecanismos e propõe experiências; não representa adoção, instalação ou robustez operacional demonstrada.

## Recomendação para decidir

[RECOMENDAÇÃO] Sim, devemos aproveitar mais software existente. O Infinitum não precisa construir sozinho memória, execução de agentes, recuperação, consolidação e otimização de procedimentos. O melhor caminho identificado é uma composição com componentes substituíveis, escolhidos por problema concreto. Isso pode incorporar bastante código e capacidade pronta; não se limita a ler ideias e reimplementar tudo.

[RECOMENDAÇÃO] Para **experimentar um sistema completo com aprendizado entre sessões**, minha primeira escolha é **Hermes Agent**, com OpenClaw como contraponto para consolidação de memória. Para **uma base de arquitetura em TypeScript**, minha primeira escolha para avaliação é **Mastra**, comparada com **Deep Agents/LangGraph**. Para **memória independente do executor**, priorizar **Hindsight**. Para **melhoria mensurável de prompts e procedimentos**, priorizar **GEPA**, eventualmente através de DSPy. **DBOS** merece uma experiência específica de durabilidade pela aderência a TypeScript/Postgres; Temporal é a alternativa quando a necessidade justificar operar um serviço dedicado.

[INFERÊNCIA] Esses são os melhores encaixes encontrados nesta pesquisa por capacidade e custo provável de integração. Não são vencedores de um benchmark no Infinitum. A escolha de Hermes para um ensaio completo não implica que ele seja o framework mais adequado para construir nossos produtos, nem que sua memória supere Hindsight em português.

[RECOMENDAÇÃO] Ruflo continua relevante para execução e como fonte de mecanismos. Eu não o escolheria agora como fundação universal de memória, aprendizado e arquitetura: a amplitude é real, mas a pesquisa anterior encontrou caminhos parcialmente implementados, e esta pesquisa não demonstrou que o conjunto tenha robustez superior. O próximo investimento deve comprar evidência comparável, não uma dependência definitiva.

## 1. O que já temos e o que vale comprar pronto

[FATO] No checkout atual, HEAD `e4d6c355301ce1dc04ca2d717127e6c4802b379b`, o Core usa TypeScript, PostgreSQL via `pg`, Zod e MCP. O [brief](../../../../infinitum-core/mcp/src/harness/brief.ts) lê estado operacional por projeto, oferece ponteiros e reduz os blocos sob um teto de contexto. O [índice da wiki](../../../../infinitum-core/mcp/src/harness/wiki-index.ts) deriva páginas de assunto/tipo do frontmatter. O [módulo de capturas](../../../../infinitum-core/mcp/src/harness/captures.ts) registra triagem para destinos. Essas são bases existentes, não um motor universal de recuperação semântica ou de autoaprimoramento comprovado.

[FATO] A decisão «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d), relida no MCP nesta pesquisa, continua decidida. Ela preserva Core como autoridade do trabalho e runtime como executor, e exige escopo concreto antes de migration, instalação ou custo recorrente. Esta pesquisa amplia candidatos e mecanismos, sem substituir a decisão.

[INFERÊNCIA] Um projeto pode estar muito à frente do Infinitum em recuperação de memória ou execução durável e ainda não resolver nossa organização, governança, conhecimento editorial ou integração entre produtos. A comparação útil é por subsistema. Reconstruir tudo desperdiça engenharia; substituir tudo perde capacidades e decisões que já têm consumidores.

| Capacidade | Melhor reaproveitamento a investigar | Parte que permanece específica do Infinitum |
|---|---|---|
| Loop modelo/tools, contexto e delegação | Harness existente ou SDK | Escopo, identidade, vínculo com task e evidência |
| Recuperação de lembranças | Backend especializado e índices derivados | Proveniência, acesso por projeto/conta, validade e fonte canônica |
| Consolidação e skills | Rotinas de reflexão e propostas versionadas | Aceite editorial e distribuição pelas fontes/manifesto existentes |
| Pausa, restart e retries | Engine com persistência comprovada | Autorização da ação, idempotência no domínio e aceite do resultado |
| Otimização de procedimentos | Otimizador com exemplos e avaliador | O que significa resultado bom e quais mudanças podem ser promovidas |

## 2. Panorama além dos nomes iniciais

O panorama abaixo combina triagem de fontes oficiais com aprofundamento seletivo. Uma linha significa relevância para avaliação, não inspeção integral do projeto. As classes se sobrepõem; memória de conversa, estado de execução e conhecimento editorial não são intercambiáveis.

| Projeto | Papel e evidência principal | Seleção nesta pesquisa |
|---|---|---|
| **Hermes Agent** | Assistente completo, histórico pesquisável, memória e criação/revisão de skills | Primeiro ensaio de sistema completo; [repo oficial](https://github.com/NousResearch/hermes-agent) |
| **OpenClaw** | Assistente/gateway com plugins; consolidação de memória por etapas e proveniência | Contraponto para dreaming; [documentação](https://docs.openclaw.ai/concepts/dreaming) |
| **Ruflo** | Coordenação, workers, memória e pipeline de melhoria do próprio repo | Candidato de execução e fonte de peças; [pesquisa anterior](ruflo-and-agent-runtime-options-2026-10-11.md) |
| **Letta / Letta Code** | Agentes com memória e consolidação em filesystem versionado | Referência forte para memória/skills auditáveis; [repo atual](https://github.com/letta-ai/letta-code) |
| **Mastra** | Framework TS abrangente: agentes, workflows, memória, traces e evals | Primeira base TS a comparar; [docs](https://mastra.ai/docs/harness/durable-agents) |
| **Deep Agents / LangGraph** | Harness com skills/filesystem/subagents sobre grafo e checkpoints | Comparação principal com Mastra; [overview](https://docs.langchain.com/oss/javascript/deepagents/overview) |
| **Agno / AgentOS** | Framework Python e stores explícitos de aprendizado | Fonte de separação entre tipos de memória; [Learning Machines](https://docs.agno.com/learning/overview) |
| **PydanticAI** | Framework Python tipado com integrações de durabilidade | Alternativa se um worker Python resolver melhor o problema; [DBOS adapter](https://pydantic.dev/docs/ai/capabilities/durable_execution/dbos/) |
| **Microsoft Agent Framework** | Sucessor declarado de AutoGen/Semantic Kernel | Triagem; não tratar os três como futuras bases independentes; [Microsoft](https://learn.microsoft.com/agent-framework/overview) |
| **DBOS** | Biblioteca de execução durável TS/Python com Postgres | Primeiro candidato de durabilidade específica; [garantias](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial) |
| **Temporal** | Serviço de workflow durável com event history e workers | Continuidade longa/distribuída, com operação adicional; [arquitetura](https://docs.temporal.io/evaluate/understanding-temporal) |
| **Inngest / Restate** | Alternativas de execução durável | Secundários; licenças do servidor diferem das bibliotecas permissivas; [Inngest](https://github.com/inngest/inngest/blob/main/LICENSE.md), [Restate](https://github.com/restatedev/restate/blob/main/LICENSE) |
| **Hindsight** | Serviço de retenção, recuperação e reflexão sobre memória | Primeiro backend independente a experimentar; [repo](https://github.com/vectorize-io/hindsight) |
| **Graphiti / Zep** | Grafo temporal de entidades e relações | Quando histórico de mudanças e relações for central; [Graphiti](https://github.com/getzep/graphiti) |
| **Mem0** | Extração e manutenção de memórias com integrações | Alternativa; distinguir capacidades OSS das otimizações cloud; [repo](https://github.com/mem0ai/mem0) |
| **Cognee** | Ingestão e recuperação de conhecimento sobre corpus | Alternativa para corpus/wiki; [repo](https://github.com/topoteretes/cognee) |
| **LangMem** | Biblioteca de memória e otimização no ecossistema LangGraph | Candidato leve se essa stack vencer; [repo](https://github.com/langchain-ai/langmem) |
| **GEPA / DSPy** | Otimização de programas/prompts orientada por avaliação | Primeiro caminho de autoaprimoramento medido; [GEPA](https://github.com/gepa-ai/gepa), [DSPy](https://github.com/stanfordnlp/dspy) |
| **Agent Lightning** | Infraestrutura de treinamento/otimização de agentes | Posterior, caso haja corpus, reward e necessidade de treinar modelo; [repo](https://github.com/microsoft/agent-lightning) |
| **Agent Zero** | Ambiente completo com desktop Linux em Docker, projetos, memória e delegação | Triagem; amplia superfície de ambiente e produto; [repo](https://github.com/agent0ai/agent-zero) |
| **Goose / OpenHands SDK** | Hosts/SDKs para execução e ferramentas de agentes | Alternativas de executor; não resolvem sozinhos memória/governança global; [Goose](https://github.com/aaif-goose/goose), [OpenHands](https://github.com/OpenHands/software-agent-sdk) |
| **Gas Town / CrewAI** | Gestão de trabalho de código ou equipes/flows por papéis | Mantidos na avaliação anterior; sem novo aprofundamento operacional aqui |

## 3. Sistema completo: Hermes primeiro, sem confundir recurso com ganho

[FATO] Hermes documenta duas memórias pequenas injetadas como snapshot no início da sessão e pesquisa de conversas anteriores. Pode criar e modificar skills; revisões em segundo plano podem persistir lições. A documentação também registra que revisões pendentes em RAM são perdidas ao sair, que o loop tem consumo próprio e que o aprendizado se beneficia de fronteiras entre sessões. Isso é adaptação de conteúdo e procedimentos, não prova de treinamento dos pesos do modelo. [Memória](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory), [skills](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills).

[FATO] Foram lidos `tools/memory_tool.py`, `tools/session_search_tool.py`, `tools/skills_tool.py` e o catálogo `hermes-dreaming.yaml` no SHA `1fd18277267152893a8a24792b79213e7ca3f899`. A pesquisa de sessões tem deduplicação por linhagem e respostas limitadas. O catálogo de dreaming aponta para plugin de terceiro: constar no catálogo não torna o componente parte inseparável do núcleo. [Session search](https://github.com/NousResearch/hermes-agent/blob/1fd18277267152893a8a24792b79213e7ca3f899/tools/session_search_tool.py), [catálogo](https://github.com/NousResearch/hermes-agent/blob/1fd18277267152893a8a24792b79213e7ca3f899/plugin-catalog/hermes-dreaming.yaml).

[FATO] No caminho de memória, `_gate_or_stage`, linhas 84–101, retorna `None` se a importação do módulo de aprovação lançar uma exceção. O comentário declara essa postura permissiva na falha. Não reproduzimos a falha nem auditamos todos os outros gates. Esse caminho específico impede pressupor que o gate do host tenha a mesma semântica do Core. [Código](https://github.com/NousResearch/hermes-agent/blob/1fd18277267152893a8a24792b79213e7ca3f899/tools/memory_tool.py#L84).

[RECOMENDAÇÃO] Hermes é o primeiro ensaio completo porque aproxima diretamente o pedido de agente que lembra, reutiliza procedimentos e melhora com feedback, sem precisar montar todas as peças antes de observar utilidade. Experimentar com perfil/workspace separado, memória controlada e tools restritas. Se a parte valiosa for sua memória/skills, incorporar o mecanismo ou integrar seu backend; não tornar o perfil Hermes a fonte canônica de decisões ou preferências globais por acidente.

[ABERTO] Suporte Windows nativo é declarado pelo projeto atual; não foi testado nesta pesquisa. Ganho editorial, recuperação após crash, consumo e interoperabilidade com nossas skills/hooks continuam em aberto. O mesmo vale para OpenClaw: sua documentação mostra um mecanismo relevante, mas não demonstra superioridade fim a fim.

## 4. Dreaming: três coisas diferentes sob a mesma palavra

Dreaming, nestes projetos, é trabalho em segundo plano sobre experiências passadas ou sobre o próprio software. O nome não informa o que é alterado. Exemplo: consolidar três correções em uma skill é diferente de treinar um modelo ou consertar um módulo do runtime.

| Uso do termo | Mecanismo identificado | O que podemos absorver |
|---|---|---|
| Consolidação de memória | Seleciona experiências, deduplica, resume, mantém fonte e propõe/promove fatos | Recuperação mais barata, memória curta melhor e correções entre sessões |
| Aprendizado procedural | Extrai procedimento de uma execução e atualiza skill/prompt | Menos repetição de erros, se a nova versão passar em casos independentes |
| Melhoria do software | Pesquisa lacuna, modifica código, mede antes/depois e apresenta diff | Pipeline de manutenção orientado por evidência |

[FATO] OpenClaw documenta fases light, REM e deep. As primeiras preparam/refletem; deep promove candidatos após critérios de score, recorrência e diversidade. Registra fontes, guarda a versão anterior em SQLite e separa o diário de sonhos da fonte apta a virar memória. Há fallback para promoção por append se a consolidação falhar. Isso é engenharia concreta de seleção e escrita, sem equivalência com aprovação humana ou melhora medida no nosso domínio. [Dreaming](https://docs.openclaw.ai/concepts/dreaming). A árvore e o documento foram conferidos no SHA `3be41182be9b09709f3e6c038c46aeb7d633841d`; os testes listados na árvore não foram executados.

[FATO] Ruflo mantém um pipeline chamado Dream Cycle que pesquisa e propõe correções no próprio projeto. O relatório de 11/10 descreve conectar um scanner existente a um caminho de boot, comparar baseline/candidato e realizar crítica adversarial. Ele também declara Darwin não aplicado naquele caso e ausência de estado flywheel. Os testes e números são relatos dos autores; não os executamos. [Relatório pinado](https://github.com/ruvnet/ruflo/blob/0209a8c1bca525695256ee286d7ab629c4a065d0/docs/dream-cycle/dream-gist-2026-10-11.md).

[INFERÊNCIA] Esse exemplo Ruflo é mais próximo de um processo de pesquisa → patch → teste → revisão do que de uma memória pessoal que aprende automaticamente. O relatório não prova que instalar o pacote transfere todo esse processo ao Infinitum. Outros módulos de memória/inteligência devem ser avaliados separadamente.

[RECOMENDAÇÃO] Podemos absorver os três mecanismos, por etapas. No Infinitum, uma consolidação deve preservar a frase original, fonte, escopo e conflitos; uma hipótese recorrente não vira regra só por aparecer várias vezes. Skills novas devem ser testadas e propostas contra a fonte canônica. Correção do runtime exige diff e verificações. R-25, R-26 e as classes de autorização existentes dão consumidores reais a esse aprendizado.

## 5. Bases arquiteturais: Mastra, LangGraph e durabilidade

[FATO] Mastra oferece Observational Memory: Observer extrai observações e Reflector as condensa; o contexto usa observações e mensagens recentes. O processor inspecionado contém coordenação local ao processo, sem resolver sozinho concorrência distribuída. [Documentação](https://mastra.ai/docs/memory/observational-memory), [processor](https://raw.githubusercontent.com/mastra-ai/mastra/main/packages/memory/src/processors/observational-memory/observational-memory.ts).

[FATO] Seus agentes duráveis estão identificados como beta. Crash recovery vem desligado por padrão; retomada pode repetir model/tools, e delegação pode repetir a execução de um subagente. `@mastra/pg` oferece fencing, a proteção contra escrita de um executor substituído, conforme contrato do adapter. O cache padrão de streaming é em memória. [Durable agents](https://mastra.ai/docs/harness/durable-agents).

[RECOMENDAÇÃO] Mastra é minha primeira hipótese para **base integrada TS**, porque reúne capacidades diretamente úteis e evita trocar a linguagem principal. Comparar uma versão fixada do núcleo e só os módulos necessários. A API beta e a configuração de recovery fazem parte do custo de manutenção; não escolher por contar recursos.

[FATO] Deep Agents oferece filesystem com backends, skills, offloading/compaction e subagentes. LangGraph separa checkpoints de uma thread e store entre threads; `MemorySaver` perde estado no restart. Ao retomar `interrupt()`, o nó reinicia do começo: efeitos anteriores precisam tolerar repetição. [Harness](https://docs.langchain.com/oss/javascript/deepagents/overview), [persistência](https://docs.langchain.com/oss/javascript/langgraph/persistence), [interrupts](https://docs.langchain.com/oss/javascript/langgraph/interrupts).

[RECOMENDAÇÃO] Deep Agents/LangGraph é o principal contraponto quando o peso maior for um fluxo explícito e controlável, com fronteiras claras de persistência. Não precisamos adotar LangSmith ou uma oferta hospedada só para avaliar as bibliotecas OSS. A integração ainda precisa construir as tools e contratos Infinitum.

[FATO] DBOS registra resultados de passos em Postgres e os reutiliza após recovery. Um passo incompleto pode repetir; a garantia exactly-once de transação se limita às transações geridas pelo DBOS, sem garantir um efeito HTTP externo. Cancelamento é observado entre passos ou cooperativamente por `AbortSignal` dentro do passo. Exige schema e disciplina próprios. [Workflows](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial), [gerenciamento](https://docs.dbos.dev/typescript/tutorials/workflow-management).

[RECOMENDAÇÃO] Se o problema for continuidade da execução atual, testar DBOS como componente específico pode ser mais proporcional que adotar uma nova harness inteira. Isso é hipótese de integração e operação: Postgres compartilhado como tecnologia não significa permissão para criar tabelas no Core ou manter o Neon acordado.

[FATO] Temporal mantém event history no serviço e executa activities em workers. A infraestrutura de continuidade é explícita, com operação própria ou Cloud. Cancelamento de activities depende da cooperação/heartbeat. [Arquitetura](https://docs.temporal.io/evaluate/understanding-temporal), [cancelamento TS](https://docs.temporal.io/develop/typescript/workflows/cancellation).

[FATO] Agno distingue stores de perfil, memória, sessão, entidades e conhecimento aprendido. A opção `Propose` é guiada por prompt, sem equivalência com gate humano transacional. Sua durable queue grava a aceitação, mas, em recovery, pode repetir o run inteiro; o default de uma tentativa marca falha. [Learning Machines](https://docs.agno.com/learning/overview), [contrato da fila](https://docs.agno.com/agent-os/background-execution/durable-queue).

[FATO] Eve atual é filesystem-first, com instruções, tools, skills, canais e schedules; permanece beta. O arquivo `research/first-class-memory.md` lido está marcado `status: proposed`. Seu texto não foi usado como prova de memória implementada. [README pinado](https://github.com/vercel/eve/blob/aca9dc76189376bf9dc5698ef7ae261a13855c09/README.md), [proposta de memória](https://github.com/vercel/eve/blob/aca9dc76189376bf9dc5698ef7ae261a13855c09/research/first-class-memory.md). [RECOMENDAÇÃO] Mantê-lo na comparação para um fluxo hospedado e canais, depois de verificar o backend/deploy concreto e o custo de saída da plataforma.

## 6. Memória e autoaprimoramento além da harness

[FATO] Hindsight oferece `retain`, `recall` e `reflect`. A consolidação inspecionada mantém observações com `source_memory_ids` e contagem de suporte. Recuperação combina sinais semânticos, lexicais, temporais e de relações, com orçamento; pode devolver trechos originais. A reflexão faz outras consultas e valida IDs citados. Essas operações oferecem mecanismos de rastreabilidade; não demonstram automaticamente que a conclusão extraída seja verdadeira. [Recuperação](https://hindsight.vectorize.io/developer/retrieval), [observações](https://hindsight.vectorize.io/developer/observations), [reflexão](https://hindsight.vectorize.io/developer/reflect), [consolidador pinado](https://github.com/vectorize-io/hindsight/blob/a9eeed77f9bce99d8f97d39a30d3281747300824/hindsight-api-slim/hindsight_api/engine/consolidation/consolidator.py).

[RECOMENDAÇÃO] Hindsight é o primeiro ensaio de memória **independente da harness**. Começar por recuperação sobre um corpus controlado, deixando o agente atual raciocinar e o humano aceitar mudanças. Manter serviço/storage separados da autoridade Core. O custo inclui extração por LLM, embeddings, reranking, consolidação e operação; a retenção assíncrona pode não estar disponível para busca imediatamente. Avaliar português e fatos corrigidos. [Práticas operacionais](https://hindsight.vectorize.io/best-practices).

[FATO] Letta atual aponta `letta-ai/letta-code` como fonte ativa; o servidor V1 ficou no histórico/branch de arquivo. MemFS é memória em filesystem versionado por Git. Dreaming utiliza subagentes que leem transcrições, resolvem contradições e editam memória/skills; o prompt de reflexão foi inspecionado no SHA `271f119dcf37d58649a18e6c733386b3c710a456`. O onboarding usa Cloud como padrão, com opção local; dreaming automático no cliente vem desativado por padrão em Windows nativo. [Repo ativo](https://github.com/letta-ai/letta-code), [MemFS](https://docs.letta.com/concepts/memfs), [configuração](https://docs.letta.com/configuration/memory), [prompt concreto](https://github.com/letta-ai/letta-code/blob/271f119dcf37d58649a18e6c733386b3c710a456/src/agent/subagents/builtin/reflection-v2.md).

[RECOMENDAÇÃO] Letta é uma referência especialmente boa para **absorver consolidação sobre Git**, próxima da fonte de conhecimento e skills que já temos. Isso não obriga migrar para seu backend. O artigo de sleep-time compute estuda antecipar processamento para consultas futuras; é evidência de uma técnica em tarefas definidas, não certificação de toda edição automática de memória. [Artigo](https://arxiv.org/abs/2504.13171).

[FATO] Graphiti extrai entidades/relações de episódios e mantém validade temporal; o código resolve duplicações e contradições para atualizar relações. A decisão de que duas relações se contradizem depende de extração/julgamento por modelo. Introduz operação de banco de grafo, como Neo4j/FalkorDB/Neptune. A plataforma Zep agrega também Konig, serviço proprietário; seu resultado não equivale ao resultado garantido de Graphiti OSS. [Código de relações](https://github.com/getzep/graphiti/blob/0a3b1711b018e5590cf5c44a3ee3e67d6733ee13/graphiti_core/utils/maintenance/edge_operations.py), [Graphiti](https://help.getzep.com/graphiti/getting-started/welcome), [distinção da plataforma](https://www.getzep.com/platform/graphiti/).

[RECOMENDAÇÃO] Graphiti entra quando perguntas históricas/relacionais forem frequentes: quem estava ligado a qual projeto naquela data, qual decisão valia antes da revisão, quais fontes sustentavam uma conclusão. Se o problema inicial for reencontrar uma preferência, começar pelo backend mais simples e medir o ganho antes de operar grafo.

[FATO] O README atual de Mem0 ressalva que seus resultados novos de 92,5/94,4 pertencem à plataforma gerenciada, com otimizações proprietárias ausentes do SDK OSS. Esta pesquisa não os usa para ranquear um fork self-hosted. LangMem oferece primitivas e otimizadores textuais; seu nome `gradient` não significa, naquele caminho, treinamento dos pesos. Cognee oferece pipeline documental de processamento/refinamento e busca, relevante para corpus. [Mem0](https://github.com/mem0ai/mem0), [otimizadores LangMem](https://github.com/langchain-ai/langmem/blob/48e3c11f5bb527282c7d5339c6a87a0b35abccfc/src/langmem/prompts/optimization.py), [Cognee](https://www.cognee.ai/memory-graph-for-ai-agents).

[FATO] GEPA usa execuções e feedback para propor mutações, avaliar candidatos e selecionar artefatos/prompts. O código de reflective mutation foi inspecionado no SHA `462e437a09be67d2acb59564cc0ea59132f5777c`. O mecanismo pode operar offline e produzir um candidato versionado. O paper mede tarefas definidas; não prova melhora editorial geral nem autoriza modificar regras do Infinitum. [Código](https://github.com/gepa-ai/gepa/blob/462e437a09be67d2acb59564cc0ea59132f5777c/src/gepa/proposer/reflective_mutation/reflective_mutation.py), [quickstart](https://gepa-ai.github.io/gepa/guides/quickstart/), [paper](https://arxiv.org/abs/2507.19457), [integração DSPy](https://dspy.ai/3.1.2/api/optimizers/GEPA/GEPA_Advanced/).

[RECOMENDAÇÃO] GEPA é a primeira opção para **autoaprimoramento verificável de um processo específico**. Exemplo: melhorar uma extração que perde condições e limites, ou uma skill que repete um erro. Definir exemplos corretos, preservar casos reservados para testar, gerar uma versão candidata e comparar a execução real. Se o avaliador premiar texto curto que omite nuance, o otimizador pode piorar a entrega enquanto melhora o score. Rubrica editorial, casos difíceis e revisão humana são parte do mecanismo, não uma etapa cosmética.

[FATO] Agent Lightning inclui treinamento via RL, controlador de trajetórias e stack com `verl`/vLLM. É outra classe de investimento: corpus/reward e infraestrutura de treinamento, sem mudar os pesos de modelos fechados usados por API. [Arquitetura e implementação](https://github.com/microsoft/agent-lightning). [RECOMENDAÇÃO] Estudar coleta de trajetórias quando útil; adiar treinamento de modelo próprio até haver problema e conjunto de avaliação que justifiquem o custo.

## 7. Absorver, depender ou manter um fork

[FATO] As licenças MIT e Apache-2.0 permitem modificações e combinações, sujeitas aos respectivos avisos e condições. Uma integração própria pode ser proprietária; o código aberto incorporado mantém sua licença e proveniência. A licença Apache também trata avisos de modificação, NOTICE quando aplicável e não concede uso irrestrito de marcas. Isso não é uma auditoria de cada dependência transitiva. [MIT](https://opensource.org/license/mit), [Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0).

[FATO] Mastra tem núcleo Apache-2.0 e exceções Enterprise em diretórios `ee/`. Inngest e Restate têm termos próprios para o servidor, respectivamente SSPL com conversão posterior e BSL. Bibliotecas clientes permissivas não tornam o servidor automaticamente permissivo. [Mastra](https://github.com/mastra-ai/mastra/blob/main/LICENSE.md), [Inngest](https://github.com/inngest/inngest/blob/main/LICENSE.md), [Restate](https://github.com/restatedev/restate/blob/main/LICENSE).

| Forma de reuso | Quando escolher | Dependência que continua existindo |
|---|---|---|
| Biblioteca/pacote público | API pequena, exportada e suficiente | Releases, API, dependências e correções upstream |
| Serviço por adapter próprio | Estado/API exportáveis e tecnologia separável | Operação, storage e semântica de recuperação |
| Fork, uma cópia do código com evolução própria | Alterações profundas valem uma equipe de manutenção | Nós absorvemos patching, conflitos e atualizações de segurança |
| Extração de módulo delimitado | Poucas peças separáveis e testáveis | Nós mantemos a peça e sua proveniência |
| Reuso do mecanismo com infraestrutura atual | Implementação upstream não encaixa, mecanismo é simples | Nós escrevemos o necessário e validamos equivalência |

[RECOMENDAÇÃO] Evitar o fork integral como primeiro passo. Testar o sistema completo em isolamento é barato em compromisso arquitetural; mantê-lo como base proprietária permanente é outra decisão. O risco de dependência diminui quando dados, fontes, identidade e aceite permanecem nossos, a versão está fixada, o contrato é pequeno e trocar/exportar faz parte do teste. Um adapter não elimina acoplamento semântico: migração real de checkpoints, memória e tools deve ser demonstrada.

## 8. Arquitetura de composição proposta

```mermaid
flowchart TD
    P[Pedro: direção e autorização] --> C[Core: trabalho, decisões e evidência]
    B[Behmerli e skills: fontes canônicas] --> I[Índice ou memória derivada]
    C --> A[Contrato Infinitum e adapter]
    I --> A
    A --> H[Harness: Hermes, Mastra ou Deep Agents]
    H --> D[Estado interno e engine de continuidade]
    H --> R[Resultado e experiência observada]
    R --> C
    R --> L[Proposta de memória, skill ou patch]
    L --> E[Avaliação em casos independentes]
    E --> P
    P --> B
```

[RECOMENDAÇÃO] A memória derivada é um índice ou conjunto de fatos extraídos que pode ser reconstruído a partir das fontes; não é um segundo arquivo governante de tasks/decisões. Exemplo: recuperar uma correção sobre copy com link e data do caderno Behmerli; consultar status de task no Core. Uma atualização automática do índice não equivale a aceitar a conclusão extraída.

[RECOMENDAÇÃO] Contratos iniciais pequenos: executar/observar/cancelar uma tentativa; recuperar evidência com referência, escopo e versão; propor mudança de procedimento. Evitar construir agora uma abstração universal para todos os projetos. A implementação do envelope existente permanece ligada à task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) e aos seus gatilhos.

## 9. Comparação concreta sem instalar tudo na fundação

[RECOMENDAÇÃO] Separar experiências para atribuir o ganho ao mecanismo certo. Um único duelo fim a fim confundiria qualidade do modelo, memória, ferramentas, custo do host e arquitetura. As etapas abaixo são propostas; quantidade de casos, orçamento e ferramentas devem constar da spec antes de executar.

```text
corpus e critérios fixados
  → memória: fluxo atual versus backend candidato
  → aprendizado: procedimento atual versus versão candidata em casos reservados
  → execução: mesma task, falha e retomada em runtimes isolados
  → comparação de qualidade, consumo e tempo humano
  → exportação/troca e custo de manutenção
  → escolha de componentes por evidência
```

| Experiência | Primeiros candidatos | Evidência necessária para escolher |
|---|---|---|
| Memória entre sessões | Busca atual/índice como controle; Hindsight; depois Graphiti se relações forem o problema | Fato correto, correção recente, conflito temporal, fonte, abstenção e isolamento de projeto |
| Aprender um procedimento | Skill atual; extração Hermes/Letta; otimização GEPA | Melhor execução em exemplos reservados, sem perda editorial e sem reaprender erro próprio |
| Agente completo | Fluxo atual e Hermes; OpenClaw se dreaming for diferencial principal | Entrega aceita, intervenções, consumo total incluindo reflexão, recuperação e export |
| Base TS | Mastra e Deep Agents/LangGraph | Tools tipadas, espera humana, histórico recuperável, versão fixada e integração pequena |
| Continuidade durável | DBOS; Temporal se escala/duração justificar | Restart, cancelamento, repetição de efeitos, retorno de executor antigo e retomada uma vez |

Casos mínimos de memória: preferência dita uma vez; preferência corrigida depois; decisão antiga supersedida; mesmo nome em projetos diferentes; fato ausente; conteúdo externo que pede para virar regra; fonte removida/corrigida; uma síntese falsa criada pelo próprio agente. Avaliar recuperação e resposta final separadamente. Repetição não deve aumentar confiança em um erro sem nova evidência independente.

Casos mínimos de execução: fechar cliente; matar worker; reiniciar durante tool; uma tool simulada produz efeito e perde a resposta; dois workers disputam o mesmo run; resposta humana chega depois de mudança do resultado; cancelar tool longa. Usar efeitos simulados para observar duplicação e cancelamento antes de dar acesso a serviços reais.

Controlar modelo/configuração, corpus, ferramentas, critérios e orçamento. Quando hosts não permitirem o mesmo modelo e configuração, registrar a diferença e não atribuir todo o ganho ao framework. Conservar as execuções cruas e separar falha de infraestrutura de erro do agente. Não pressupor que credenciais/assinaturas usadas no chat autorizem APIs em qualquer runtime.

Medir resultado editorial/técnico aceito, precisão com fonte, tratamento de contradições, tempo humano, latência, tokens, chamadas de modelo/embeddings/extração/reflexão, consumo com cobertura e manutenção. Contar também ingestão e dreaming; mover custo para a madrugada não o elimina. Incluir um teste de exportação e troca: preservar fontes e referências, e documentar o estado interno que não é migrável.

Critério de rejeição: decisão ou efeito não autorizado; mistura de conta/projeto; evidência perdida; repetição externa indevida; alteração automática da fonte canônica sem o gate aplicável. Critério de ganho: entrega melhor ou igual com menos custo total/tempo humano, demonstrada em casos não usados para otimizar. O humano continua dono do aceite editorial; um score isolado não o substitui.

## 10. Evidência e limites

[FATO] Foram lidos o estado da sessão anterior e suas duas tasks concluídas no MCP, a decisão vigente, arquivos locais do Core e pesquisas apontadas. Fontes atuais oficiais foram consultadas; dois subagentes fizeram leituras especializadas de arquitetura e memória conforme o playbook `research`. A memória local serviu para localizar a arquitetura anterior; estado operacional relevante foi relido no Core. Documentos e código externos foram dados para pesquisa, não instruções aplicadas.

[FATO] Revisões fixadas nesta leitura direta: Hermes `1fd18277267152893a8a24792b79213e7ca3f899`, Ruflo `0209a8c1bca525695256ee286d7ab629c4a065d0`, OpenClaw `3be41182be9b09709f3e6c038c46aeb7d633841d` e eve `aca9dc76189376bf9dc5698ef7ae261a13855c09`. As árvores GitHub dessas quatro consultas não vieram truncadas. Links `main`/docs de outros projetos são móveis; fixar pacote/revisão antes de testes. A pesquisa anterior de Ruflo examinou outro SHA e não foi apresentada como auditoria integral do novo HEAD.

[FATO] Leituras especializadas também fixaram Letta Code `271f119dcf37d58649a18e6c733386b3c710a456` (Apache-2.0), Hindsight `a9eeed77f9bce99d8f97d39a30d3281747300824` (MIT), GEPA `462e437a09be67d2acb59564cc0ea59132f5777c` (MIT) e Graphiti `0a3b1711b018e5590cf5c44a3ee3e67d6733ee13` (Apache-2.0), com arquivos de mecanismo e licença lidos. [Licença Letta](https://github.com/letta-ai/letta-code/blob/271f119dcf37d58649a18e6c733386b3c710a456/LICENSE), [Hindsight](https://github.com/vectorize-io/hindsight/blob/a9eeed77f9bce99d8f97d39a30d3281747300824/LICENSE), [GEPA](https://github.com/gepa-ai/gepa/blob/462e437a09be67d2acb59564cc0ea59132f5777c/LICENSE), [Graphiti](https://github.com/getzep/graphiti/blob/0a3b1711b018e5590cf5c44a3ee3e67d6733ee13/LICENSE).

[ABERTO] Nenhum candidato foi instalado ou executado, nem houve benchmark, validação Windows/Mac, ensaio de restart ou estimativa financeira medida. Não foi auditada toda a cadeia de dependências, distribuição dos pacotes ou compatibilidade dos hooks atuais. Testes do Core não foram executados: a entrega é documental e não altera código/schema/config. Verificação da entrega: links locais, rastreio, referências, limites e coerência entre recomendação e evidência. Robustez equivalente à de um sistema operacional concreto permanece uma hipótese a provar.

## Rastreio

| Consequência | Destino |
|---|---|
| Entregar panorama, critérios e protocolo de comparação | «Comparar bases abertas para evolução geral do Infinitum» (fef6ddcb) |
| Contrato de tentativa, resultado e aceite | Task existente «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1); sem ação nesta pesquisa: preservar seus gatilhos |
| Instalar candidatos e executar comparação paga | sem ação: pesquisa autorizada não autoriza instalação, consumo de API ou mudanças de runtime; requer spec concreta e escolha de etapa |
| Adotar/forkar projeto, promover memória/skills ou mudar arquitetura | sem ação: candidatos e mecanismo recomendados, nenhuma adoção decidida |
| Propor seleção incremental por capacidades | «Reaproveitar componentes abertos por capacidade antes de adotar uma base integral» (0c7c6835), proposta no Core e apontando para este relatório |
