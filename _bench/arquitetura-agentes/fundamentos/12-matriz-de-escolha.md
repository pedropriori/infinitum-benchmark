# Matriz de escolha: o que adotar, comparar e adiar

## Escolha recomendada

Agora, operar com as interfaces oficiais e a máquina disponíveis. Como alvo, uma aplicação modular que controla tarefas e aceite, com executores substituíveis, fontes versionadas e retomada verificável. Não recomendo começar comprando hardware ou instalando uma pilha completa de agentes.

## Critério por componente

| Necessidade | Baseline | Candidato de evolução | Gatilho para adotar |
|---|---|---|---|
| Executar código e manipular arquivos | Harness oficial já disponível | Comparar Codex, Claude SDK ou OpenHands sob contrato comum | Melhor entrega/custo no corpus |
| Coordenar etapas | Código simples ou execução assistida | Mastra, Deep Agents/LangGraph ou Pydantic AI | Workflow complexo o suficiente para justificar framework |
| Sobreviver a falhas e esperas | Estado e checkpoints explícitos | DBOS para avaliar uma opção pequena; Temporal para requisitos distribuídos maiores | Recuperação necessária e teste de falha aprovado |
| Encontrar conhecimento | Catálogo, metadados e texto | Busca híbrida, com pgvector ou índice dedicado | Baseline erra consultas relevantes |
| Lembrar experiências e fatos | Registros curados com origem | Um piloto com Hindsight ou outro candidato adequado | Ganho em correção, tempo e recuperação em português |
| Entidades e tempo | Campos e consultas explícitas | Graphiti/Zep quando relações dinâmicas forem centrais | Perguntas multi-hop/temporais frequentes |
| Assistente persistente de rotina | Sessões e procedimentos existentes | Hermes, Letta ou OpenClaw em experimento isolado | Conveniência compensa acoplamento e manutenção |
| Trocar provedores | Adaptadores finos na aplicação | AI SDK; gateway como LiteLLM se houver consumidores suficientes | Necessidade real de rotas e orçamento central |
| Capturar eventos e integrar SaaS | Scripts e ferramentas existentes | n8n/Dify quando o fluxo visual ajuda | Tempo poupado supera operação e licença |
| Servir modelo local | Experimento pequeno sob demanda | llama.cpp; MLX no Mac; vLLM/SGLang em serving apropriado | Qualidade e conta econômica demonstradas |
| Observar execuções | IDs, logs e tabela de resultados | Plataforma como Langfuse e instrumentação padronizada | Diagnóstico manual fica caro ou insuficiente |

Não é uma recomendação de instalar todas as alternativas da coluna. Cada linha compara responsabilidades; algumas ferramentas cobrem várias, mas isso não exige entregar-lhes a autoridade de todo o negócio.

## Busca documental: opções adicionais

Haystack e LlamaIndex são opções para construir aplicações e pipelines sobre dados; Qdrant é um serviço de busca vetorial/híbrida. São componentes de famílias diferentes. Um mecanismo de busca recupera candidatos; não representa sozinho memória operacional, vigência de decisões ou autorização. [Haystack](https://docs.haystack.deepset.ai/docs/intro), [LlamaIndex](https://developers.llamaindex.ai/python/framework/), [Qdrant](https://qdrant.tech/documentation/overview/) — F76–F78.

Para um acervo que ainda pode ser atendido por texto/metadados ou por um banco relacional já operado, adicionar outro serviço de busca tem custo de sincronização, backup e manutenção. Um serviço dedicado pode valer a pena com volume, filtros, latência ou recuperação que o baseline não atende. Medir a consulta, não decidir por popularidade.

## Custo de operação, licença e saída

| Família | Custo que costuma ficar escondido | Como preservar substituição |
|---|---|---|
| Biblioteca aberta | Atualizações, integração, storage e avaliações | Domínio e artefatos fora dos tipos proprietários |
| Framework integrado | Migrações de estado e acoplamento aos padrões internos | Adaptador e exportação de checkpoints úteis |
| Serviço gerenciado | Uso, ferramentas, retenção, exportação e dependência comercial | Fontes canônicas e IDs externos |
| Memória especializada | Extração, embeddings, reflexão e resolução de conflitos | Exportar fatos com origem e preservar originais |
| Serving próprio | GPU ociosa, energia, drivers e manutenção | Endpoint com capacidades declaradas e benchmark portátil |
| Automação visual | Planos, edição de workflows, segredos e depuração | Contrato externo e exportação da definição |

Exemplos concretos verificados: Hindsight declara MIT; Mem0 e Graphiti declaram Apache 2.0; DBOS TypeScript declara MIT. Mastra distingue núcleo Apache 2.0 de diretórios enterprise. LiteLLM também exige observar a divisão entre código comum e enterprise. Licença do código não inclui inferência, hospedagem ou todas as dependências. [Hindsight](https://github.com/vectorize-io/hindsight), [Mem0](https://github.com/mem0ai/mem0), [Graphiti](https://github.com/getzep/graphiti), [DBOS](https://github.com/dbos-inc/dbos-transact-ts), [Mastra](https://github.com/mastra-ai/mastra), [LiteLLM](https://github.com/BerriAI/litellm/blob/main/LICENSE).

## O que adiar

- Uma rede aberta de agentes falando entre si sem contratos de tarefa.
- Vários sistemas de memória simultâneos.
- Um grafo de conhecimento antes de existir consulta que o exija.
- Compra de GPU para substituir modelos fortes sem benchmark de qualidade.
- Kubernetes e microsserviços apenas para simular maturidade.
- Autorreescrita de políticas e procedimentos sem avaliação e reversão.
- Um painel sofisticado antes de existir entrega útil recorrente.

## O que preparar desde agora

IDs estáveis, versão de entradas, fontes, artefatos, definição de pronto, pacote de retomada e separação entre proposta e autorização. Essas decisões organizam o trabalho assistido hoje e reduzem custo de automação depois.

## Recomendação que converge

**Escolher um fluxo real e fazê-lo funcionar de ponta a ponta com os recursos atuais.** Para suas áreas, o candidato inicial é uma newsletter curta baseada em pesquisa delimitada. O alvo de arquitetura permanece preparado para vários domínios; o piloto testa apenas uma fatia dele.
