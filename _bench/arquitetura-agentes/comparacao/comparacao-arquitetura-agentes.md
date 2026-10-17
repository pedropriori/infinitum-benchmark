# Arquitetura de agentes para o Infinitum: comparação e escolha

**Recomendação:** aproveitar Core e Behmerli como base, comprar ou reutilizar a execução e construir somente as conexões específicas da operação. Começar pelo Codex já disponível, com tarefa, contexto e resultado portáveis; comparar Claude na mesma régua. Acrescentar memória especializada, workflows duráveis e canais quando resolverem um problema observado.

**A escolha é uma composição, não um framework vencedor.** Minha composição para implementar aqui é: Core + Behmerli/Git + executor oficial + ferramentas existentes do Prism/Mantic + manifesto de resultado e revisão. Hindsight é o primeiro candidato de memória a testar; DBOS é o primeiro motor durável a testar quando houver trabalho que precise sobreviver ao processo. Nenhum dos dois é pré-requisito para começar.

17/10/2026 · Comparação decisória posterior à pesquisa documental. Recomendações do autor, ainda não decisões de adoção de Pedro. Abrange pesquisa, código, conhecimento, conteúdo, copy, roteiros, anúncios, métricas, notícias, ideias e rotina pessoal.

**Navegação:** [escolhas](#1-escolhas-por-camada) · [como os construtores resolvem](#2-o-que-aproveitar-dos-construtores-experientes) · [comparações](#3-execução-orquestração-e-recuperação) · [memória](#4-contexto-busca-e-memória) · [modelos e custo](#5-modelos-acesso-e-custo) · [encaixe no Infinitum](#8-o-que-aproveitar-adaptar-ou-substituir-aqui) · [implementação](#9-caminho-de-implementação) · [lacunas e testes](#10-testes-pequenos-que-podem-mudar-a-escolha).

Método, proveniência, fontes e evidências locais: [Base de evidências](base-evidencias-agentes.md). O levantamento anterior foi reaproveitado; as buscas novas se concentraram em contratos, acesso, licença, persistência, compatibilidade e diferenças capazes de mudar a escolha.

## 1. Escolhas por camada

Todas as escolhas desta tabela são **[RECOMENDAÇÃO]**. “Agora” significa caminho recomendado; não significa componente instalado ou mudança já aplicada.

| Capacidade | Escolha agora | Melhor evolução ou concorrente | Por que essa composição |
|---|---|---|---|
| Estado, tarefas, decisões e autorização | Core existente | Plataforma dominante apenas se uma jornada provar economia líquida de migração | A semântica específica já existe; refazê-la numa plataforma também custa |
| Execução com arquivos e ferramentas | Codex oficial; execução assistida primeiro, interface programática fina depois | Claude Agent SDK como comparação direta; OpenHands se sandbox multivendor virar requisito | Reutiliza uma harness pronta sem reconstruir loop, compactação e ferramentas |
| Coordenação de etapas | Sequência explícita e poucos contratos próprios | Mastra para aplicação TypeScript integrada; LangGraph se o grafo e seus checkpoints forem centrais | Evita adotar uma plataforma inteira para chamar um executor |
| Recuperação durável | Retomada assistida por tarefa/artefato, com limites explícitos | DBOS; Temporal quando a operação distribuída justificar sua infraestrutura | Checkpoint de conversa não é recuperação automática de trabalho |
| Contexto | Pacote por tarefa/etapa, com leitura sob demanda | Recursos de compactação e delegação da harness | Preserva fontes sem encher toda janela com histórico |
| Conhecimento e procedimentos | Behmerli/Git e skills existentes | Busca híbrida derivada; SQLite FTS5 local, pgvector se serviço compartilhado | Conhecimento continua revisável e exportável |
| Memória entre trabalhos | Registros curados e recuperação com origem | Hindsight como primeiro teste; Mem0 como alternativa para personalização | Aprendizagem de experiência é distinta de consultar documentos |
| Modelos | Forte para julgamento; barato para tarefas delimitadas depois de validar | GPT-6.1 Sol como ponto de partida programático; Claude Opus 5.5 como desafiante | Seleção inicial concreta, sem fingir benchmark no trabalho de Pedro |
| Artefatos | Git/Behmerli para documentos; política existente de Drive/R2 para bytes | Manifestos com revisão/digest e restauração testada | Trocar executor não exige perder o trabalho |
| Integrações, canais e rotina | Ferramentas atuais e automações delimitadas | n8n para integrações; Hermes para assistente pessoal; OpenClaw para canais | Cada candidato resolve uma responsabilidade diferente |
| Avaliação e telemetria | Critérios por entrega, revisão real e cobertura de custo existente | LangSmith já integrado ao Prism; Langfuse quando houver necessidade multivendor comum | Telemetria ajuda a avaliar; não substitui aceite |
| Máquina e disponibilidade | PC atual, inferência remota, concorrência limitada inicialmente | Worker remoto quando houver necessidade 24/7; RAM após medição | Evita transformar uma compra em resposta para um problema ainda desconhecido |

### O desenho que une as escolhas

~~~mermaid
flowchart TB
  P[Pedro e interfaces existentes] --> C[Core: tarefa, escopo e decisão]
  C --> H[Host de execução: despacho assistido inicialmente]
  K[Behmerli e skills versionadas] --> X[Contexto por etapa]
  S[Fontes e ferramentas Prism / Mantic] --> X
  C --> X
  X --> H
  H --> E[Codex ou Claude por adaptador]
  E --> A[Workspace e artefatos com revisão]
  A --> V[Checks, revisão e aceite]
  V --> C
  M[Memória especializada opcional] -. recuperação com fonte .-> X
  D[Motor durável opcional] -. etapas e retomada técnica .-> H
  I[n8n ou Gateway opcional] -. eventos e canais .-> C
~~~

“Host de execução” começa como a interface oficial conduzindo uma tarefa delimitada. Não implica construir um serviço novo agora. O motor durável, se adotado, controla etapas internas; o Core controla o significado da tarefa e seu resultado de negócio.

### Como priorizei

**[INFERÊNCIA]** Para este contexto, a ordem útil é: qualidade aceita → contexto e retomada → efeitos/falhas → integração → dinheiro e atenção humana → manutenção → licença e saída. Requisitos bloqueadores não devem ser compensados por uma média: um componente barato que perde autoria, não exporta fontes ou repete publicação não fica adequado por pontuar bem em outros itens.

Há três custos diferentes: desenvolver a conexão, operar o componente e revisar o trabalho que ele produz. A melhor opção reduz a soma desses custos no uso real. Popularidade, número de agentes e quantidade de recursos não são critérios de vitória.

## 2. O que aproveitar dos construtores experientes

**[FATO DOCUMENTAL/RELATO]** Os exemplos abaixo são relatos dos próprios operadores ou documentação dos autores. Demonstram mecanismos e experiências; não estabelecem produtividade equivalente no Infinitum.

| Construtor | Como resolveu o problema | O que eu transportaria para cá | Limite da evidência |
|---|---|---|---|
| Stripe, Minions | Ambientes isolados; blueprints combinando código determinístico e etapas de agente; regras locais e ferramentas selecionadas; correção com número limitado de ciclos | Captura, cálculo, validação e registro previsíveis em código; julgamento em etapas de agente; feedback perto da execução | Infraestrutura e testes próprios da Stripe; volume de PRs relatado não prevê ganho aqui |
| Anthropic, Research | Coordenador distribui investigações independentes, subagentes devolvem achados, síntese e atribuição de fontes fecham a resposta | Paralelizar perguntas independentes e devolver evidência suficiente para síntese | Avaliação interna; maior consumo de tokens; inadequado generalizar para qualquer tarefa |
| Cursor, experimentos longos | Planejadores e workers após dificuldades com coordenação compartilhada; simplificação do desenho conforme os experimentos | Separar regiões de escrita, responsabilidades e integração; revisar arquitetura quando o custo de coordenação aparece | Experimento do fornecedor; linhas geradas não provam produto aceito |
| OpenAI, Codex como plataforma | Reutilização da harness por exec, SDK ou app-server, conforme o controle de ciclo necessário | Escolher a interface mínima que entrega iniciar, observar e retomar o trabalho | Código aberto da harness não equivale a acesso gratuito aos modelos |
| Anthropic, Managed Agents | Separação entre sessão, harness e ambiente; fornecedor opera a execução por interfaces estáveis | Manter tarefa/resultado externos e deixar o fornecedor evoluir a harness | Serviço gerenciado e acesso comercial próprios; não elimina integração da aplicação |

Fontes: [Stripe](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2), [Anthropic Research](https://www.anthropic.com/engineering/multi-agent-research-system), [Cursor](https://cursor.com/blog/scaling-agents), [Codex como plataforma](https://developers.openai.com/blog/codex-as-a-platform), [Managed Agents](https://www.anthropic.com/engineering/managed-agents).

**[INFERÊNCIA]** A convergência útil é selecionar contexto, conter o escopo do agente, observar resultados e tornar previsíveis as partes que já conhecemos. Não há convergência que obrigue todo sistema a usar grafo, memória vetorial, enxame ou um coordenador LLM permanente.

**[RECOMENDAÇÃO]** Reutilizar a competência dos executores e personalizar o método de trabalho. Para código, a competência inclui ambiente, testes e revisão. Para copy e roteiro, inclui repertório, evidências do público, direção editorial, estilo e avaliação humana. Dar ao agente o título de especialista não fornece essas competências.

## 3. Execução, orquestração e recuperação

### 3.1 Harness de execução: comparação direta

| Opção | O que entrega | O que continua com a aplicação | Quando eu escolheria |
|---|---|---|---|
| Codex exec / SDK / app-server | Harness com trabalho em arquivos e ferramentas; interfaces para execução e sessões | Tarefa, escopo, artefatos canônicos, reconciliação de efeitos e aceite | **Primeiro executor aqui**, pelo acesso já observado e interface oficial |
| Claude Agent SDK | Harness do Claude Code por biblioteca, com ferramentas e sessões | Autenticação comercial, ambiente, limites e contrato de negócio | **Desafiante principal**, sobretudo se produzir entregas melhores no corpus |
| OpenHands SDK | Agente de engenharia com ambientes e controle do runtime, orientado a modelos substituíveis | Operar ambientes, selecionar modelos e validar segurança/qualidade | Se precisar controlar sandbox e modelo com mais liberdade |
| Deep Agents + LangGraph | Harness e composição sobre grafo, arquivos/contexto e subagentes | Backend persistente, deployment e integração de domínio | Se precisar alterar a própria harness com frequência |
| Agents API / Claude Managed Agents | Operação da harness por fornecedor; opções de ambiente e eventos | Aplicação, autorização de negócio, fontes e aceite; ambiente próprio quando escolhido | Se disponibilidade e operação pesarem mais que controle da harness |

Fontes: [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk), [Claude SDK](https://code.claude.com/docs/en/agent-sdk/overview), [OpenHands](https://docs.openhands.dev/sdk), [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview), [Agents API](https://developers.openai.com/api/docs/guides/agents-api/architecture), [Claude gerenciado](https://www.anthropic.com/engineering/managed-agents).

**[RECOMENDAÇÃO]** Para lote delimitado, começar por exec; adotar o SDK quando simplificar a integração TypeScript; usar app-server se a interface precisar acompanhar eventos, interrupção e aprovações em uma conversa persistente. São interfaces do mesmo ecossistema, não três motores para manter simultaneamente.

**[FATO LOCAL]** Há Codex CLI 0.163.0-alpha.10.2 e Claude Code 2.1.282 neste host. A ajuda do Codex expõe execução não interativa, retomada, eventos JSONL e saída com schema. Isso confirma a superfície instalada; não valida login do Claude, execução programática, sandbox ou recuperação sob falha. O Codex atual é uma versão alpha: qualquer integração deve fixar e testar a versão efetivamente usada. Ver [evidências locais](base-evidencias-agentes.md#2-verificação-do-infinitum-e-da-máquina).

**[INFERÊNCIA]** Codex é a escolha inicial de menor atrito, não um vencedor demonstrado em copy, pesquisa ou código. Claude pode substituí-lo por domínio sem levar junto backlog, documentos ou aceites.

### 3.2 Framework de aplicação: quando vale usar

| Opção | Força | Custo ou limite | Posição para o Infinitum |
|---|---|---|---|
| Conexão fina em código | Poucas interfaces, usa o executor e sistemas que existem | É preciso implementar cancelamento, estado de tentativa e falhas que o produto requer | **Escolha inicial**, mantendo escopo pequeno e sem inventar um loop de agente |
| Mastra | TypeScript integrado: agentes, ferramentas, workflows e Studio; schemas e suspensão/retomada | Adota sua estrutura e armazenamento; core Apache-2.0, diretórios enterprise têm outra licença | **Primeiro framework TS a considerar** se houver aplicação própria com vários fluxos |
| LangGraph | Grafo explícito, checkpoints por thread, store entre threads e controle de estado | Mais decisões de grafo/backend; persistência em RAM não sobrevive a restart | Preferível se transições complexas e depuração do grafo forem o centro |
| Pydantic AI | Contratos Python tipados e integrações com motores duráveis | Acrescenta runtime Python de aplicação; tipagem não valida verdade | Boa escolha para um fluxo do Prism predominantemente Python |
| OpenAI Agents SDK | Loop, ferramentas, handoffs e integração com o ecossistema de agentes | Não é o mesmo produto que Codex SDK; operação e recuperação dependem da composição | Útil se construir um agente de aplicação, em vez de chamar uma harness existente |

Fontes: [Mastra workflows](https://mastra.ai/docs/workflows/overview) e [licenciamento](https://github.com/mastra-ai/mastra#licensing), [LangGraph persistence](https://docs.langchain.com/oss/javascript/langgraph/persistence), [Pydantic AI](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/), [Agents SDK](https://developers.openai.com/api/docs/guides/agents-sdk).

**[RECOMENDAÇÃO]** Não reescrever o Prism em TypeScript nem o Core em Python para padronizar ferramentas. O contrato de entrada/resultado deve atravessar as linguagens. CrewAI, ADK e Microsoft Agent Framework continuam candidatos válidos se surgir uma necessidade específica de sua composição/ecossistema; não identifiquei uma vantagem decisiva para acrescentá-los à shortlist de implementação atual.

Ruflo e outros coordenadores amplos também não recebem preferência pelo tamanho do catálogo. Precisariam superar o executor oficial e a conexão fina em qualidade, recuperação e custo de manutenção. Esta continuação não fez nova auditoria de suas implementações.

### 3.3 Persistência técnica: DBOS, Temporal ou a do framework?

| Alternativa | Vantagem | Responsabilidade residual e trade-off | Escolha |
|---|---|---|---|
| Retomada assistida | Zero serviço adicional; referências e artefatos permitem continuar | Pessoa/host precisa reiniciar; não há garantia de progresso enquanto o PC dorme | **Agora**, explicitamente assistida |
| Persistência de Mastra/LangGraph | Etapas e conversas próximas da lógica do agente | Configurar backend, retenção, reexecução e comportamento de cada efeito | Se já escolher esse framework, testar sua recuperação antes de adicionar outro motor |
| DBOS | Workflows e steps duráveis próximos de TypeScript e banco | Determinismo do workflow, operações em steps, versões e reconciliação de efeito externo | **Primeiro teste de durabilidade para serviço pequeno em TS** |
| Temporal | Coordenação de workflows distribuídos, workers e esperas longas | Operar serviço ou contratar Cloud, atividades, versionamento e políticas | Quando vários serviços/workers e importância da disponibilidade justificarem o custo |
| Harness gerenciada | Fornecedor opera sessão/loop e pode operar ambiente | Persistir IDs, tratar eventos, limites e aplicação; testar retomada e exportação | Concorrente sério de operar o worker, especialmente 24/7 |

Fontes: [DBOS](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial), [Temporal](https://docs.temporal.io/develop/typescript), [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/persistence), [Agents API](https://developers.openai.com/api/docs/guides/agents-api/architecture).

**[FATO DOCUMENTAL]** DBOS exige workflow determinístico e coloca chamadas de banco/API, tempo e aleatoriedade em steps. Cancelamento é cooperativo em etapas; não é uma garantia de matar qualquer subprocesso ou desfazer chamada externa. MIT no SDK não torna hospedagem e banco gratuitos. [Contrato de workflow](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial), [licença](https://raw.githubusercontent.com/dbos-inc/dbos-transact-ts/main/LICENSE).

**[RECOMENDAÇÃO]** Adotar um dono para retries em cada nível. O motor pode repetir uma etapa técnica; só a camada responsável pelo efeito decide se pode reenviar uma publicação. Uma sessão recuperada não prova que o anúncio foi publicado uma única vez.

### 3.4 Um agente, pipeline ou vários em paralelo?

**[RECOMENDAÇÃO]** Escolher o padrão pelo trabalho, sem manter uma equipe de personagens permanente:

| Trabalho | Padrão inicial | Onde o paralelismo agrega |
|---|---|---|
| Pesquisa ampla | Coordenador + investigações independentes + síntese | Fornecedores, hipóteses ou mercados distintos, com retorno de fontes e divergências |
| Código | Um autor por região de escrita + revisão posterior | Módulos independentes depois de acordar interfaces; checks independentes |
| Conteúdo/copy/roteiro | Um responsável editorial; briefing → produção → revisão | Repertório, checagem factual e explorações distintas antes da integração |
| Métricas/anúncios | Extração e cálculo determinísticos → interpretação → revisão | Fontes de dados independentes, mantendo definições e janelas comuns |
| Captura/conhecimento | Pipeline com original, extração, síntese e validação | Itens sem dependência; um integrador publica a versão canônica |
| Rotina pessoal | Agente com ferramentas e passos previsíveis | Só tarefas realmente independentes; simples lembrete não precisa de subagentes |

Esses são padrões de execução, não número obrigatório de processos. Um especialista pode ser uma etapa com contexto/ferramentas próprios. O coordenador pode ser código; o responsável pela integração pode ser o autor principal ou uma pessoa.

**[FATO — ESTUDOS]** MAST identifica falhas de desenho, alinhamento e verificação, em sistemas e modelos delimitados. O estudo de scaling mostra dependência entre arquitetura, tarefa e capacidade; não fornece uma regra universal de que mais agentes melhora o resultado. A atualização da METR explicita dificuldades de seleção ao medir produtividade. Essas evidências impedem transportar ganhos promocionais diretamente para a operação de Pedro. [MAST](https://arxiv.org/html/2503.13657v3), [Scaling Agent Systems v3](https://arxiv.org/html/2512.08296v3), [METR 2026](https://metr.org/blog/2026-02-24-uplift-update/).

**[RECOMENDAÇÃO]** Comparar tempo até a entrega aceita e custo total, incluindo síntese/revisão. Quando testar o efeito de paralelismo, equiparar orçamento tanto quanto possível; quando testar produtividade prática, registrar a diferença de orçamento. Assim um ganho por gastar mais não é atribuído automaticamente à arquitetura.

## 4. Contexto, busca e memória

### 4.1 Contexto: arquivos selecionados ou todo o histórico?

| Abordagem | Onde ajuda | Onde falha | Recomendação |
|---|---|---|---|
| Histórico completo | Poucos documentos, trabalho curto e coerente | Custo, ruído, fatos antigos e dificuldade de reencontrar a evidência | Usar quando cabe e passa na régua |
| Resumo/compactação | Continuidade da etapa corrente | Omissão de restrições ou detalhes; resumo não é fonte integral | Guardar objetivo, restrições, refs e pendências; reabrir fonte quando necessário |
| Recuperação sob demanda | Acervo amplo, tarefas variadas e assuntos que mudam | Consulta mal formulada ou documento mal indexado | **Padrão recomendado** |
| Subagentes | Linhas independentes de investigação e contexto especializado | Duplicação, custo e síntese sem nuances | Usar por independência real da tarefa |

**[RECOMENDAÇÃO]** O pacote de contexto deve conter objetivo e critério de aceite, decisões aplicáveis, referências versionadas, procedimentos pertinentes e registro do que já ocorreu. O restante entra por consulta. Compartilhar esse pacote e os artefatos permite trocar de executor; tentar transportar o estado privado do modelo não oferece a mesma portabilidade.

**[FATO DOCUMENTAL]** Anthropic descreve leitura sob demanda, compactação e subagentes como mecanismos distintos. **[INFERÊNCIA]** Portanto memória especializada não é o primeiro conserto para um brief ruim ou uma instrução de domínio que nunca foi carregada. [Context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents).

### 4.2 Busca de conhecimento: o índice é substituível

| Opção | Benefício | Custo/limite | Quando escolher |
|---|---|---|---|
| Metadados + busca textual nos arquivos | Nomes, IDs e expressões exatas; origem fácil de abrir | Sinônimos e perguntas vagas exigem mais navegação | **Baseline agora** |
| SQLite FTS5 local | Índice textual persistente com ranking, sem servidor dedicado | Não entrega semântica nem coordenação multiusuário remota por si | Primeiro índice se o uso continuar local |
| PostgreSQL FTS + pgvector | Texto e vetores no serviço compartilhado; aproveita operação relacional | Chunking, embedding, filtros, reranking e atualização ainda são trabalho da aplicação | Primeiro candidato compartilhado, em armazenamento de conhecimento separado do Core |
| Qdrant | Serviço especializado com busca vetorial e filtros de payload | Outro serviço, backups e sincronização com o acervo | Quando carga e requisitos de busca justificarem operação dedicada |
| Busca/knowledge da plataforma | Entrega rápida, ingestão integrada | Cobrança, regras do serviço e saída do acervo | Quando evitar construir ingestão/indexação compensa o acoplamento |

Fontes: [FTS5](https://sqlite.org/fts5.html), [pgvector](https://github.com/pgvector/pgvector), [Qdrant filtering](https://qdrant.tech/documentation/search/filtering/).

**[RECOMENDAÇÃO]** Não colocar chunks, embeddings e originais no banco de governança do Core só porque ele usa PostgreSQL. O Core atual é voltado a metadados; a indexação deve ser derivada do acervo e respeitar as fronteiras do projeto. Um teste deve distinguir “não encontrou” de “a fonte não existe”.

### 4.3 Memória persistente: Hindsight, Mem0, Graphiti ou Letta?

| Opção | O que entrega | Onde ganha | Trade-off e responsabilidade residual |
|---|---|---|---|
| Registros curados | Preferências e procedimentos com fonte e revisão humana | Regras estáveis e conhecimento editorial | Curadoria e descoberta; não captura automaticamente toda experiência |
| Hindsight | Retenção, recuperação e reflexão; banks e diferentes tipos de informação | Reuso de fatos/experiências entre tarefas e executores | Extração/reflexão podem errar; ingestão/consulta custam; governança e PT-BR precisam de teste |
| Mem0 | Camada de memória por usuário/agente com SDK e serviço | Personalização recorrente e integração de memória focada | Serviço gerenciado contém otimizações que não estão no SDK aberto |
| Graphiti / Zep | Grafo temporal de entidades, fatos e relações; biblioteca e serviço são ofertas distintas | Perguntas sobre relações e mudanças ao longo do tempo | Operação do grafo e resolução de entidades; complexidade maior que notas e busca |
| Letta | Agente com memória integrada; MemFS apoiado em Git e atualização entre conversas | Produto centrado num agente persistente e sua memória | Mais acoplamento ao modelo de agente; mudanças automáticas precisam ser auditáveis |

Fontes: [Hindsight](https://github.com/vectorize-io/hindsight), [Mem0](https://github.com/mem0ai/mem0), [Graphiti](https://github.com/getzep/graphiti), [Letta](https://docs.letta.com/configuration/memory).

**[RECOMENDAÇÃO]** Manter a memória curada como autoridade para preferências, procedimentos e decisões. Testar **Hindsight primeiro** para a lacuna diferente: experiências e fatos dispersos que deveriam ser recuperados em novos trabalhos. Escolho-o para esse experimento pela interface separável de retenção/recuperação/reflexão e possibilidade de inspeção/substituição, não por um ranking de percentuais. Se o problema real for somente personalização de um assistente conversacional, Mem0 passa a ser o primeiro concorrente.

**[FATO DOCUMENTAL]** Hindsight declara MIT e hoje documenta Windows, inclusive banco embarcado. Mem0 e Graphiti declaram Apache-2.0. O paper de Hindsight e a crítica metodológica da pesquisa anterior não demonstram qualidade em português no corpus de Pedro. O README atual do Mem0 avisa que seus benchmarks recentes são da plataforma gerenciada e não garantem os mesmos números no SDK aberto. Não usar o paper antigo para declarar o produto atual inferior. [Hindsight e plataformas](https://github.com/vectorize-io/hindsight), [Mem0 e escopo dos números](https://github.com/mem0ai/mem0), [Graphiti](https://github.com/getzep/graphiti), [paper](https://aclanthology.org/2026.acl-demo.27/).

**[ABERTO]** A página atual de Hindsight Cloud confirma cobrança por tokens, mas o conteúdo legível não apresentou tarifas unitárias. Os valores da estimativa de 12/10 não foram reconfirmados; não são orçamento atual. Antes de um teste pago, confirmar tarifa e teto. [Preço oficial](https://vectorize.io/pricing).

**[RECOMENDAÇÃO]** Para comparar, usar uma cópia delimitada do material, manter fontes fora do índice e exigir correção, exclusão e export/restore. Uma memória pode sugerir “Pedro prefere X”; não pode converter isso em autorização para gastar, publicar ou mudar uma decisão vigente.

## 5. Modelos, acesso e custo

### 5.1 Uma seleção inicial concreta, com limites

**[FATO DOCUMENTAL]** As fontes atuais apresentam os modelos e preços abaixo. **[RECOMENDAÇÃO]** As atribuições de trabalho são minha seleção inicial, não superioridade empírica demonstrada aqui.

| Uso | Ponto de partida | Concorrente ou escalada | Critério para manter/trocar |
|---|---|---|---|
| Código, pesquisa e trabalho geral com ferramentas | GPT-6.1 Sol | Claude Opus 5.5 | Entrega funcional/factual, retomada, esforço humano e custo total |
| Estratégia difícil e síntese com conflitos | GPT-6.1 Sol em esforço maior quando necessário | GPT-6 Astra ou Claude Fable 5.1 | Escalada só se remover erros/omissões que importam |
| Copy, conteúdo e roteiro | GPT-6.1 Sol com método editorial e fontes | Claude Opus 5.5; Sonnet 5.5 como alternativa econômica | Revisão cega de precisão, mecanismo persuasivo, clareza, voz e utilidade |
| Extração e classificação delimitadas | Código quando suficiente; GPT-6 Luna como candidato econômico | Claude Haiku 5.5 | Casos ambíguos, abstenção e custo dos erros |
| Lotes multimodais e insumos longos | Ferramenta apropriada; Gemini 3.8 Flash como candidato | Executor/modelo principal com extração equivalente | Fidelidade, acesso às mídias, preço e latência no caso concreto |
| Métricas | SQL/código para números; modelo principal para interpretação | Revisor quando a conclusão puder mudar uma decisão | Reconciliação numérica e distinção entre fato e hipótese causal |

Fontes atuais: [família GPT-6](https://developers.openai.com/api/docs/guides/latest-model), [Claude modelos](https://platform.claude.com/docs/en/models/overview), [Gemini modelos](https://ai.google.dev/gemini-api/docs/models).

Não há razão para comprar todos os acessos para preencher essa tabela. Usar primeiro os disponíveis. Acesso ao modelo em uma interface não comprova acesso pela API nem todas as modalidades. “High” entre fornecedores também não é unidade comparável de computação.

### 5.2 Preço por token ajuda; custo por entrega decide

Valores públicos em USD por milhão de tokens, em 17/10/2026. Taxas padrão de texto, sem cache, ferramentas, prioridade, impostos ou descontos; GPT no regime de contexto curto. Condições podem mudar.

| Modelo | Entrada | Saída | Exemplo aritmético: 100 mil tokens de entrada + 10 mil de saída |
|---|---:|---:|---:|
| GPT-6.1 Sol | 2,00 | 10,00 | 0,30 |
| GPT-6 Luna | 0,10 | 0,50 | 0,015 |
| GPT-6 Astra | 10,00 | 50,00 | 1,50 |
| Claude Opus 5.5 | 4,00 | 20,00 | 0,60 |
| Claude Sonnet 5.5 | 2,00 | 10,00 | 0,30 |
| Claude Fable 5.1 | 10,00 | 50,00 | 1,50 |

Fontes: [preços OpenAI](https://developers.openai.com/api/docs/pricing), [GPT-6.1 Sol e condições](https://developers.openai.com/api/docs/models/gpt-6.1-sol), [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna), [tabela Claude](https://platform.claude.com/docs/en/models/overview). Os valores do exemplo foram calculados, não medidos. Chamadas de um loop reenviam contexto; raciocínio, cache, ferramentas e retries alteram o consumo.

**[INFERÊNCIA]** Um modelo mais caro pode ganhar se reduzir tentativas e minutos de revisão. Um barato pode ganhar em extração repetitiva e perder em uma decisão editorial ruim. Por isso não prescrevo Fable/Astra para todo trabalho nem Luna para tudo que parece curto.

### 5.3 Assinatura, CLI e API são escolhas de acesso

| Modalidade | Boa para | Limite que altera a arquitetura |
|---|---|---|
| Aplicativo/CLI oficial já contratado | Trabalho pessoal assistido e custo incremental baixo | Cotas, disponibilidade e continuidade do host; assinatura não é capacidade infinita |
| API com cobrança por uso | Integração, execução desassistida e contabilidade por chamada | Precisa acesso, orçamento e limites próprios |
| Sign in with ChatGPT elegível | Aplicações que podem usar oficialmente o plano do usuário | Registro/consentimento e limitações de ferramentas/modelos da rota |
| Harness gerenciada | Reduzir operação de sessão e ambiente | Custos e dependência comercial; manter saída e referências externas |

**[FATO DOCUMENTAL]** A documentação do Codex distingue login com ChatGPT de chave de API. A rota oficial de Sign in with ChatGPT tem limitações: não equivale à superfície completa de ferramentas hospedadas da API. A documentação do Claude SDK restringe oferecer login/limites claude.ai em produtos de terceiros sem aprovação. Não basear um produto em reaproveitamento informal de credenciais de assinatura. [Codex auth](https://learn.chatgpt.com/docs/auth), [SIWC](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations), [Claude SDK](https://code.claude.com/docs/en/agent-sdk/overview).

**[RECOMENDAÇÃO]** No Prism Python, preservar sua abstração de modelos e verificar pacote/acesso ao adicionar um provider. Numa nova interface TypeScript, AI SDK pode reduzir código de integração. Acrescentar LiteLLM somente se houver vários consumidores precisando de roteamento e limites centralizados. Gateway roteia chamadas; não valida qualidade nem resolve efeitos duplicados de um agente. [AI SDK](https://ai-sdk.dev/docs/introduction), [LiteLLM](https://docs.litellm.ai/docs/routing).

## 6. Armazenamento, ferramentas e plataformas prontas

### 6.1 O que permanece fora do executor

| Informação | Autoridade proposta aqui | O que o executor pode possuir |
|---|---|---|
| Task, decisão vigente, escopo e autorização | Core | Cópia referenciada para a execução |
| Conhecimento e procedimentos revisados | Behmerli/Git | Contexto selecionado e propostas de mudança |
| Fonte, mídia e arquivos grandes | Política existente de Behmerli/Drive/R2, conforme tipo | Cache temporário e referência ao original |
| Sessão e passos internos | Harness/motor escolhido | Estado técnico de sua própria execução |
| Resultado revisado | Artefato identificado por versão/digest + registro de avaliação | Rascunhos e evidência bruta |
| Busca e memória extraída | Índice derivado, com origem | Candidatos recuperados, nunca aprovação implícita |

**[RECOMENDAÇÃO]** O trabalho precisa sobreviver à troca de ferramenta. Um manifesto simples liga tarefa, tentativa, executor/modelo, entradas, arquivos, hashes, checks e limitações. A autoridade continua no sistema responsável por cada campo. Exportar a conversa inteira pode ser útil para auditoria, mas não é o contrato principal de continuidade.

**[FATO LOCAL]** Mantic já possui registro de artefatos, hash e scores. Isso é capacidade reutilizável **do domínio Mantic**, não prova de um contrato geral de resultado/aceite no Core. Não migrar todas as áreas para o banco da venture por conveniência. [Evidência E07](base-evidencias-agentes.md#2-verificação-do-infinitum-e-da-máquina).

### 6.2 n8n, Dify, Hermes e OpenClaw

| Opção | Quando seria melhor do que construir a capacidade | O que não resolve automaticamente | Minha posição |
|---|---|---|---|
| n8n | Muitas integrações SaaS e rotinas previsíveis, com edição visual útil | Semântica da tarefa, aceite e deduplicação do efeito de negócio | Primeiro candidato de integração, quando houver rotinas concretas repetidas |
| Dify | Uma família de apps IA, equipe editando prompts/workflows e produto cabendo na plataforma | Acervo exportável completo, governança externa e engenharia de código geral | Escolher por aplicativo/produto que ele acelere, não para governar todo o ecossistema |
| Hermes | Assistente pessoal com memória, skills e rotinas cuja continuidade seja o gargalo | Promoção correta de aprendizagem, autorização e portabilidade integral | Concorrente real de montar um assistente pessoal próprio |
| OpenClaw | Canais, mensagens, dispositivos e Gateway são requisitos imediatos | Políticas de negócio, operação segura no host e aceite | Preferir para a porta de entrada por canais se esse requisito vier primeiro |

Fontes: [n8n](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md), [Dify](https://docs.dify.ai/en/self-host/deploy/quick-start/docker-compose), [Hermes](https://github.com/NousResearch/hermes-agent), [OpenClaw](https://docs.openclaw.ai/platforms/windows).

**[FATO DOCUMENTAL]** Hermes documenta Windows nativo e WSL2. OpenClaw oferece Windows nativo e mantém WSL2 como runtime Gateway mais compatível com Linux. A afirmação genérica “precisa de WSL” já não descreve bem esses candidatos. Dify local envolve uma pilha de serviços; n8n em queue mode acrescenta banco, Redis e workers. Mínimo documentado de RAM não comprova estabilidade junto do trabalho diário de Pedro.

### 6.3 Licença e saída podem inverter a escolha

| Componente | Condição relevante verificada | Consequência |
|---|---|---|
| n8n Community | Sustainable Use License; FAQ diferencia execução para clientes de configuração da lógica por clientes | Uso interno pode caber; cliente configurando via UI/API/MCP/agente muda o caso comercial |
| Dify | Apache modificada, com condições para multi-tenant/workspaces e marca no frontend | Mapear o produto concreto antes de planejar plataforma para clientes |
| Mastra | Core Apache-2.0; diretórios enterprise sob licença própria | Não assumir todos os recursos gratuitos para produção |
| Hindsight / Mem0 / Graphiti | MIT / Apache-2.0 / Apache-2.0 no código consultado | Separar biblioteca de serviço hospedado, dependências e termos dos modelos |
| DBOS / LangGraph | MIT nos SDKs consultados | Licença permissiva não elimina operação, hosting e compatibilidade |

Fontes: [FAQ n8n](https://support.n8n.io/article/can-i-use-your-license-for-my-use-case), [Dify LICENSE](https://github.com/langgenius/dify/blob/main/LICENSE), [Mastra](https://github.com/mastra-ai/mastra#licensing), [Hindsight](https://github.com/vectorize-io/hindsight), [Mem0](https://github.com/mem0ai/mem0), [Graphiti](https://github.com/getzep/graphiti), [DBOS](https://raw.githubusercontent.com/dbos-inc/dbos-transact-ts/main/LICENSE), [LangGraph](https://raw.githubusercontent.com/langchain-ai/langgraph/main/LICENSE). Síntese de condições públicas, não parecer jurídico.

**[FATO DOCUMENTAL]** O DSL do Dify exporta configuração, mas exclui conteúdo de bases de conhecimento, chaves de ferramentas e logs/analytics. **[INFERÊNCIA]** Exportar definição de fluxo permite reconstruir o produto na mesma plataforma; não equivale a mudar de motor sem adaptação nem a restaurar todo o acervo. [Exportação Dify](https://docs.dify.ai/en/cloud/use-dify/workspace/app-management).

**[RECOMENDAÇÃO]** Se o gargalo dominante for integração visual, n8n pode vencer a conexão própria. Se for operar um agente 24/7, uma harness gerenciada pode vencer o worker local. Se for continuidade pessoal, Hermes pode vencer uma composição manual. A recomendação modular só se sustenta enquanto sua economia de adaptação superar o custo de integração.

## 7. Qualidade, falhas, concorrência e máquina

### A avaliação precisa mudar com o domínio

| Trabalho | Verificação objetiva | Julgamento que permanece |
|---|---|---|
| Pesquisa | Fontes existem, afirmações têm apoio, conflitos e limites aparecem | Suficiência para decidir e recomendação coerente |
| Código | Checks pertinentes, comportamento reproduzido, revisão do diff | Adequação da solução, manutenção e experiência |
| Copy/roteiro/conteúdo | Fontes e números corretos, restrições respeitadas | Voz, clareza, persuasão, originalidade e direção editorial |
| Métricas/anúncios | Cálculo reconciliado, janela e definição consistentes | Interpretação e ação; resultado no mercado vem depois |
| Conhecimento/ideias | Original reencontrável e relação entre fonte/interpretação | Organização que permite uso posterior |
| Rotina pessoal | Data, compromisso e escopo corretos | Relevância do lembrete e atenção poupada |

**[RECOMENDAÇÃO]** Usar checks determinísticos onde existe resposta objetiva e revisão separada onde há julgamento. O revisor recebe critérios e artefato exatos, sem depender da autodeclaração do autor. Outro modelo pode ajudar a detectar erros; concordância entre dois modelos não é aceite humano nem prova de qualidade.

**[FATO DOCUMENTAL]** A engenharia de evals da Anthropic distingue tentativas, graders e estado final. **[INFERÊNCIA]** Isso favorece medir o que aconteceu e o artefato entregue, sem impor que todo executor siga uma sequência idêntica de ferramentas. [Evals para agentes](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents).

### Recuperação e efeitos

~~~text
tarefa e entradas identificadas
        → execução em área própria
        → resultado com revisão e evidência
        → checks e revisão
        → aceite daquela versão

queda antes do resultado → retomar do último estado confiável
efeito remoto ambíguo    → consultar destino antes de repetir
nova versão             → revisão anterior permanece histórica
~~~

**[RECOMENDAÇÃO]** Manter identificador por intenção de efeito, e não gerar um novo a cada retry. Quando o destino não permite deduplicação ou consulta confiável, registrar resultado desconhecido. Testar publicação com destino simulado antes de usar a integração real.

Para múltiplos workers, separar workspace e região de escrita; serializar gravações canônicas quando necessário. A reserva de tarefa atual não é fencing contra worker antigo. Worktree separa checkout; não separa credenciais, banco, bucket ou ação externa. O modelo não deve receber poder adicional por delegação.

### Observabilidade proporcional

**[FATO LOCAL]** O Core já possui contrato de custo com cobertura completa/parcial/desconhecida e identifica modelos sem preço e fontes de subagentes ausentes. O Prism declara LangSmith entre suas dependências. Isso é reaproveitável; não comprova coleta completa de todas as execuções.

**[RECOMENDAÇÃO]** Começar com IDs correlacionados, duração, erros, entradas/saídas referenciadas, custo com cobertura e minutos de revisão. Aproveitar LangSmith onde já faz sentido no Prism. Escolher Langfuse para centralização multivendor se essa necessidade aparecer; evitar operá-lo localmente como requisito inicial.

**[FATO DOCUMENTAL]** O self-host atual do Langfuse inclui aplicação/worker e componentes como PostgreSQL, ClickHouse, Redis/Valkey e objetos. **[INFERÊNCIA]** Essa pilha tem custo material para uma estação de 16 GB, mesmo sem cobrança de licença. [Langfuse self-host](https://langfuse.com/self-hosting).

### Hardware e disponibilidade

**[RELATO DE PEDRO]** Ryzen 7 5700X3D, 16 GB de RAM e RX 6750 XT. Não medi RAM livre, paginação, GPU ou throughput nesta continuação.

**[RECOMENDAÇÃO]** Inferência remota e PC como estação de ferramentas. Começar com um executor principal; liberar um segundo trabalho leve conforme medição. Browser/build/transcrição compartilham recursos mesmo com modelos remotos. Isso é ponto de partida para teste, não limite de capacidade da máquina.

**[FATO DOCUMENTAL]** A matriz HIP Windows 7.2 continua sem suporte à RX 6750 XT nas colunas publicadas. llama.cpp documenta Vulkan; suporte genérico ao backend não valida o conjunto placa/driver/modelo daqui. [AMD](https://rocm.docs.amd.com/projects/install-on-windows/en/latest/reference/system-requirements.html), [llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md).

**[RECOMENDAÇÃO]** Se houver benefício concreto de inferência local, testar llama.cpp/Vulkan com tarefa delimitada antes de comprar hardware. Se houver pressão de memória, avaliar RAM antes de GPU. Se o requisito for funcionar com o PC desligado, escolher worker remoto ou gerenciado: mais RAM não resolve disponibilidade.

Backup também tem seu próprio teste: restaurar documento, fonte, referência de resultado e registro operacional. Git e sincronização não provam que todos esses dados são recuperáveis.

## 8. O que aproveitar, adaptar ou substituir aqui

Esta é uma verificação **pontual de implementação e interfaces atuais**, não auditoria completa da produção. Arquivos lidos, hashes, consultas e limitações estão na [base de evidências](base-evidencias-agentes.md).

| Parte atual | Evidência observada | Ação recomendada |
|---|---|---|
| Core / MCP | Brief, tasks e decisão vigente consultados pelo MCP conectado; contratos de task/sessão no código | **Aproveitar** para governança e estado; não substituir pelo scheduler de uma plataforma |
| Ownership | Claim atômico; escrita de outra conversa pode gerar aviso e continuar | **Adaptar** antes de escrita concorrente desassistida; não vender a reserva como isolamento |
| Done / evidência | Validador verifica presença/formato de ponteiro | **Completar** a verificação da evidência; qualidade/aceite exigem contrato adicional |
| Tentativa / resultado / aceite | Spec E1 explicitamente proposta/adiada; task correspondente aberta; superfície MCP consultada sem ferramentas de runs | **Reaproveitar a spec como referência**, não declarar recurso operacional |
| Behmerli e skills | Roteamento/versionamento existentes; procedimento watch separa fonte, contexto, síntese e geração | **Aproveitar** o acervo e os métodos; não criar outro vault dentro do executor |
| Prism | Python, LangChain e seleção por modelo/env; provider extra precisa pacote e chave | **Adaptar** catálogo e testes de capacidade; preservar execução Python onde agrega |
| Mantic | Artefatos com hash, produtor e scores; lentes separadas | **Aproveitar no domínio**, sem torná-lo banco geral de todas as áreas |
| Atlas | Consome pacote de domínio do Core; UI existente | **Preservar** como interface; mostrar resultado/revisão quando houver contrato verificável |
| Custos | Contrato com cobertura explícita | **Aproveitar**; separar equivalente de lista de gasto real e de disponibilidade de assinatura |
| Dispatcher, recovery e cancelamento global | Não demonstrados nas superfícies verificadas | **Adicionar somente com necessidade e teste**; integrar motor pronto antes de construir equivalente |

**[FATO LOCAL]** A decisão vigente «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) foi relida no MCP. Ela preserva Core para trabalho/governança e runtime para execução. Não autoriza automaticamente migration, instalação ou custo recorrente.

**[INFERÊNCIA]** A recomendação final converge com essa direção, mas sua justificativa aqui é a comparação de custos e responsabilidades. A existência do Core não basta para mantê-lo: se um produto pronto reduzir claramente integração e operação mantendo fontes, autorização e saída adequadas, deve vencer a capacidade correspondente.

**[RECOMENDAÇÃO]** Substituir primeiro o trabalho manual repetitivo de transferir contexto, identificar versões e reconstruir evidência. Não há evidência suficiente para substituir o Core inteiro, o Behmerli ou os pipelines de domínio. Também não há justificativa para implementar de uma vez todas as entidades do desenho anterior.

## 9. Caminho de implementação

São etapas propostas com entregas verificáveis, não uma mudança de backlog já aplicada.

### Etapa 1 — tornar uma entrega portátil

**Resultado visível:** uma tarefa de pesquisa, código ou conteúdo executada no cliente atual, com pacote de entrada, resultado identificado, verificações e retomada por outra sessão. Pode usar staging local e manifesto por entrega, sem migration inicial. A tarefa e decisões continuam no Core.

O contrato mínimo contém: task e critério de aceite; executor/modelo e tentativa; entradas com revisão; arquivos produzidos e digest; checks realizados; limitações; estado de revisão. A segunda sessão consegue continuar sem depender de todo o transcript.

**Por que vem primeiro:** serve tanto para Codex quanto Claude, Hermes ou serviço gerenciado e permite comparar com baixo custo de saída. Não construir dispatcher, memória automática e painel novo para realizar esse ensaio.

### Etapa 2 — comparar o executor e remover a principal falha de contexto

**Resultado visível:** pares de entregas sobre o mesmo material, em pelo menos três domínios, com avaliação cega e esforço humano registrado. Comparar inicialmente o executor atual com Claude disponível; não comprar acesso só para completar a lista.

Se a falha vier de descoberta do acervo, melhorar busca/contexto. Se vier de esquecimento de experiência entre trabalhos, testar Hindsight contra o baseline. Se vier de falta de competência editorial, melhorar procedimento, exemplos e avaliação; adicionar memória não resolve esse problema por si.

### Etapa 3 — automatizar o que já passou

**Resultado visível:** um fluxo delimitado inicia, produz resultado e se recupera de uma interrupção simulada, sem repetir efeito externo. Escolher DBOS, persistência do framework já adotado ou harness gerenciada conforme o requisito real; somente um mecanismo principal de coordenação.

Levar para worker remoto quando houver demanda de disponibilidade. Adicionar n8n se conectores e edição visual trouxerem economia concreta. Hermes/OpenClaw entram numa jornada pessoal/canal definida, consumindo o mesmo estado canônico.

**Não usar essas etapas como obrigação de construir tudo.** Cada uma pode encerrar com “o baseline basta”. Um piloto que mostra que uma plataforma inteira é desnecessária já evita manutenção futura.

## 10. Testes pequenos que podem mudar a escolha

| Lacuna decisória | Menor verificação útil | O que muda se o candidato vencer |
|---|---|---|
| Qual executor entrega melhor aqui? | Mesmo pacote em pesquisa, código e copy; ordem de revisão cega; registrar correções, tempo humano e consumo disponível | Executor preferencial por domínio |
| Retomada funciona fora desta conversa? | Interromper antes da entrega; outra sessão recebe pacote/artefatos; conferir restrições e revisões | Interface de integração e necessidade de persistência |
| Hindsight melhora memória PT-BR? | Corpus delimitado com mudanças, correções, relações e perguntas sem resposta; mesmo modelo leitor e orçamento comparável | Adotar memória especializada ou permanecer com curadoria/busca |
| Banco de memória é necessário? | Separar falha de busca documental de falha de experiência entre sessões | Investir em FTS/híbrido ou em memória, conforme a falha |
| Automação repete ações? | Destino simulado executa efeito e perde confirmação; reinício consulta antes de repetir | Motor/contrato de efeitos; bloquear publicação automática se falhar |
| Precisa ser 24/7? | Uma rotina real perde valor se aguardar o próximo uso do PC? Medir impacto e esforço | Worker remoto/gerenciado ou continuidade local |
| O PC suporta concorrência útil? | Mesmo trabalho com um e dois executores; observar RAM/paginação, browser/build e tempo aceito | Limite de concorrência e eventual upgrade |
| Uma plataforma reduz manutenção? | Reproduzir uma integração existente e exportar/restaurar definição + dados necessários | n8n/Dify/Gateway pode substituir conexão própria |

### Corpus mínimo que representa a operação inteira

**[RECOMENDAÇÃO]** Um conjunto inicial de seis trabalhos permite detectar diferenças grandes sem criar um programa infinito de avaliação:

| Caso | Entrada e tarefa | Critério de resultado |
|---|---|---|
| Pesquisa | Reaproveitar duas fontes com conclusões conflitantes e recomendar uma ação | Separar apoio factual, divergência e decisão |
| Código | Corrigir comportamento delimitado numa área isolada | Reprodução do problema, checks pertinentes e diff revisável |
| Conteúdo/copy/roteiro | Tema, briefing ou rascunho com repertório e restrições explícitas | Precisão, voz, promessa, mecanismo e utilidade editorial |
| Métricas/anúncios | Tabela fixa com definições e janelas informadas | Números reconciliados e recomendação sem inventar causalidade |
| Conhecimento/fontes | Localizar uma fonte e aplicar um procedimento já existente | Origem reencontrável e distinção entre fonte/interpretação |
| Pessoal/notícias/ideias | Notas datadas, uma preferência corrigida e um compromisso simulado | Atualidade, abstenção e nenhuma ação externa indevida |

Usar uma execução por candidato como triagem; repetir os casos que mudariam a decisão ou tiveram grande variação. Esse conjunto não fornece significância estatística ou ranking universal.

Para memória, acrescentar uma pequena bateria PT-BR com quatro classes: fatos estáveis, correções, ordem temporal e ausência de resposta. A ausência de resposta é essencial: recuperar algo parecido não autoriza inventar.

### Regra de adoção

**[RECOMENDAÇÃO]** Adotar quando o candidato passa pelos requisitos de origem, escopo, retomada e saída, mantém a qualidade mínima e melhora o principal gargalo observado sem elevar de forma injustificável dinheiro ou atenção humana. Fixar o critério antes do teste; não escolher pesos depois de ver o vencedor.

Se a comparação não mostrar vantagem, manter a solução menor. Se mostrar ganho apenas num domínio, adotar apenas ali. Se o ganho depender de um serviço pago, registrar acesso, teto e efeito financeiro antes de ativá-lo.

## 11. Rastreio e fronteira desta entrega

| Consequência | Rastreio atual |
|---|---|
| Verificar ponteiro de evidência no fechamento | Task existente «Exigir evidência verificável no done: commit que existe» (606d1bb1), aberta e relida |
| Envelope de tentativa/resultado/aceite com mudança de schema | Task existente «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), aberta/esperando; exige revalidar necessidade e delta concreto |
| Seleção de modelos/esforço | Task existente «Escrever o guia de modelo e esforço por tipo de trabalho (Claude e Codex)» (019a37c3), aberta e relida; esta tabela é insumo, não fecha seu aceite |
| Experimentos novos de memória, durabilidade e plataforma | Sem ação no backlog nesta entrega: são alternativas condicionais, ainda não decisões de adoção |
| Implementação nos repositórios e contratação | Sem ação nesta entrega: o pedido atual é a comparação com verificação das lacunas; não houve instalação, migration, gasto novo ou publicação |

Não assumi, reclassifiquei ou fechei tasks. A única escrita operacional foi o checkpoint desta conversa. As leituras do código não confirmam migrações aplicadas ou comportamento em produção; as verificações locais não substituem um benchmark.

**Próximo passo concreto:** executar o teste de retomada de uma entrega de pesquisa com o Codex atual, usando manifesto e fontes identificadas; só então repetir o mesmo pacote no concorrente disponível.
