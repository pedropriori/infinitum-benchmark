# Base de evidências — comparação de arquitetura de agentes

**O que sustenta a entrega:** pesquisa anterior reaproveitada, atualização focal de fontes primárias e inspeção pontual do Infinitum. Não houve benchmark de modelos, instalação de candidatos ou teste de recuperação em produção.

17/10/2026 · Documento de apoio à [comparação e recomendação](comparacao-arquitetura-agentes.md). Integridade dos arquivos locais examinados: [manifesto de inspeção](evidencias-inspecao.json).

## 1. Método, origem e classificação

### Material reaproveitado

Retomada fornecida pelo usuário: [retomada-pesquisa-agentes.md](../historico/retomada-apos-revisao.md).

Pacote original desta continuação: [índice da pesquisa](../fundamentos/00-leia-primeiro.md).

Foram lidos método, registro, crítica das fontes, matriz e arquitetura de referência; aprofundados capítulos de memória, armazenamento, execução, modelos, hardware e confronto com o sistema, além dos registros de fontes pertinentes. As contagens de 78 referências selecionadas e 351 localizadas são declarações do pacote anterior; não foram refeitas como métrica de qualidade nesta entrega.

Conversas de proveniência informadas na retomada: pesquisa original 01a149c5-9826-7e93-9678-48097e7080de; revisão/correção 01a149e6-c96c-7341-9ec8-50f5021b0893. Não foi necessário reler seus transcripts para substituir os documentos preservados.

Uma consulta leve à memória de trabalho local indicou a auditoria anterior e os pontos a reconferir. As afirmações atuais centrais sobre evidência, ownership e decisão de piloto foram verificadas em código ou no MCP nesta conversa; o histórico não foi tratado como confirmação atual.

### Classes de evidência

| Rótulo | O que significa | O que não prova |
|---|---|---|
| Fato documental | Capacidade/condição descrita em fonte primária atual | Funcionamento na conta ou máquina de Pedro |
| Relato de operador | Experiência publicada pelo próprio construtor | Reprodução independente ou ganho transferível |
| Estudo empírico | Resultado de paper/experimento com método delimitado | Ranking universal de produtos atuais |
| Fato local de implementação | Arquivo/símbolo/configuração encontrado | Implantação ou uso recorrente |
| Fato de interface atual | Resposta do MCP ou comando local nesta conversa | Todos os caminhos internos e casos de falha |
| Inferência/recomendação | Julgamento de engenharia com premissas expostas | Decisão de adoção já aceita |

Não foram misturados percentuais de LoCoMo/LongMemEval de fornecedores diferentes. A shortlist é uma seleção por responsabilidade e adequação; não é ranking obtido por benchmark desta máquina.

### Perguntas novas que orientaram as verificações

1. A harness oficial evita reconstruir execução e pode ser integrada pela superfície instalada?
2. Quem persiste sessão, etapa, tarefa e resultado em cada alternativa?
3. Uma recomendação anterior de memória aplica-se à versão/produto atual ou a outro serviço/SDK?
4. Há condição de licença ou acesso que inviabilize uso interno ou produto futuro?
5. O Windows e a máquina atual mudam o custo operacional?
6. O que já existe no Infinitum e o que ainda é proposta?

Não se repetiu uma busca ampla por todos os frameworks. As alternativas secundárias do levantamento anterior continuam preservadas; nenhuma foi promovida a vencedora sem evidência.

## 2. Verificação do Infinitum e da máquina

Leitura em 17/10/2026, no checkout local. O manifesto JSON registra caminhos absolutos, bytes e SHA-256 dos 13 arquivos centrais usados como evidência. Git retornou Permission denied no sandbox; por isso não foi confirmado HEAD, clean/dirty ou vínculo com commit. Hash dos bytes lidos não equivale a commit, versão implantada ou aprovação.

| ID | Verificação e origem | Achado | Limite |
|---|---|---|---|
| E01 | MCP conectado: contexto de Infinitum Core; instruções da raiz e do repo | Core disponível para estado de projetos, tasks e decisões | Não foi feita auditoria do banco ou de RLS nesta sessão |
| E02 | [validate.ts, linha 9](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/validate.ts:9) e [validador de done, linha 116](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/validate.ts:116) | Evidência é detectada por padrões de texto; não abre artefato para validar conteúdo | Código lido; nenhum teste de fechamento falso foi executado |
| E03 | [owner.ts, linha 188](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/owner.ts:188) e [claim, linha 260](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/owner.ts:260) | Claim de open usa atualização condicional sob transação; há caminhos que avisam sobre outro dono e prosseguem | Não é ensaio concorrente nem demonstra fencing |
| E04 | [spec E1](../contexto-infinitum/control-plane-run-evidence-spec-v0.1.md:1); registro local de tools e catálogo conectado | Cabeçalho declara proposta/execução adiada; não foram identificadas tools de run/result/acceptance nas superfícies examinadas | Não comprova ausência de tabela em todo ambiente ou branch |
| E05 | [session-cost.ts](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/mcp/src/harness/session-cost.ts:5) | Schema distingue cobertura, modelos sem preço e fontes ausentes; formatação informa equivalente de lista | Contrato não comprova completude de toda sessão ou fatura |
| E06 | [Prism pyproject](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-prism/pyproject.toml:10), [models.py](C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-prism/prism/models.py:16), skill watch | Python/LangChain/LangSmith; modelo por argumento/env/default; extras por provider; ingest e geração separados | Default no arquivo é Sonnet 4.5 datado; não foi lido o valor efetivo do ambiente nem testado provider |
| E07 | [Mantic artifacts.py](C:/Users/kadil/Documents/Projects/Infinitum/ventures/mantic/mantic/tools/artifacts.py:35) | Hash, registro/upsert de artefato, produtor e inserção de scores | Implementação de domínio; banco Supabase e seu estado não foram consultados |
| E08 | [Atlas package.json](../../../../infinitum-atlas/package.json) | Dependência de pacote de domínio do Core e comandos de sincronização presentes | Nenhuma UI foi aberta ou validada nesta comparação |
| E09 | Resolução de executáveis e comandos de versão/ajuda | Codex 0.163.0-alpha.10.2; Claude Code 2.1.282; node, Python, Docker e WSL localizados | Localizar Docker/WSL não prova daemon, distro, backend ou recursos disponíveis |
| E10 | Ajuda do Codex instalado | exec, resume, JSONL e schema de saída expostos | Nenhuma execução de inferência adicional foi disparada; CLI emitiu avisos de acesso a diretórios temporários do sandbox |
| E11 | Dados da retomada | Ryzen 7 5700X3D, 16 GB RAM, RX 6750 XT e orçamento centrado em assinaturas | São informações fornecidas por Pedro; sem medição atual de uso/limites/faturas |

As buscas no Prism não localizaram implementação de busca híbrida nos caminhos consultados. Isso **não** permite afirmar que ela não existe em outro consumidor, serviço, ambiente ou parte do acervo. A proposta de índice novo permanece condicionada ao teste do mecanismo de recuperação efetivamente usado.

### Estado relido pelo MCP

| Registro | Estado retornado e implicação |
|---|---|
| Decisão «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) | Decidida por Pedro; mantém governança no Core, execução no runtime e não autoriza migration/instalação/custo automaticamente |
| Task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) | Aberta, na raia de espera; pede revalidar necessidade e propor delta concreto de schema |
| Task «Exigir evidência verificável no done: commit que existe» (606d1bb1) | Aberta; cobre verificação de existência da evidência, distinta de aceite editorial/funcional |
| Task «Escrever o guia de modelo e esforço por tipo de trabalho (Claude e Codex)» (019a37c3) | Aberta; prevê cruzamento com dados reais e não permite usar rankings/preços antigos como premissa |

Foram consultados contexto, decisão, lista de tasks e corpo das três tasks. Não houve claim, alteração de backlog, decisão aceita, migração ou acesso SQL direto. Checkpoint da conversa: conversation_id 01a14a8d-30b2-7021-93a7-6ed0d8d0e5f0.

## 3. Fontes primárias atualizadas nesta continuação

As páginas abaixo foram abertas, com leitura dos trechos pertinentes. São fontes vivas, consultadas em 17/10/2026; não foi fixado um commit de cada projeto externo nem preservada cópia integral das páginas. A implementação deve fixar releases e repetir os testes relevantes.

### Construção e interfaces de execução

| Fonte | Uso na decisão | Natureza |
|---|---|---|
| [Stripe — Minions parte 2](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) | Blueprints, contexto e isolamento | Relato do operador |
| [Anthropic — Research](https://www.anthropic.com/engineering/multi-agent-research-system) | Divisão de pesquisa, limites e avaliação | Relato/avaliação interna |
| [Cursor — Scaling agents](https://cursor.com/blog/scaling-agents) | Dificuldades de coordenação e simplificação | Experimentos do fornecedor |
| [OpenAI — Codex como plataforma](https://developers.openai.com/blog/codex-as-a-platform) | Escolha entre exec, SDK e app-server | Orientação do construtor |
| [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk) | Interface programática | Documentação |
| [Claude SDK](https://code.claude.com/docs/en/agent-sdk/overview) | Harness e condição de autenticação | Documentação |
| [OpenHands SDK](https://docs.openhands.dev/sdk) | Alternativa de execução de software | Documentação |
| [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview) | Harness reutilizável sobre grafo | Documentação |
| [OpenAI Agents API architecture](https://developers.openai.com/api/docs/guides/agents-api/architecture) | Separação harness/ambiente/aplicação | Documentação |
| [Anthropic Managed Agents](https://www.anthropic.com/engineering/managed-agents) | Sessão, harness e ambiente separados | Relato de engenharia |
| [MAST v3](https://arxiv.org/html/2503.13657v3), [Scaling Agent Systems v3](https://arxiv.org/html/2512.08296v3) e [METR 2026](https://metr.org/blog/2026-02-24-uplift-update/) | Contraevidência e limites de coordenação/produtividade | Estudos e atualização metodológica; não ranking de candidatos |

### Orquestração, busca e memória

| Fonte | Uso na decisão |
|---|---|
| [Mastra workflows](https://mastra.ai/docs/workflows/overview) e [licença](https://github.com/mastra-ai/mastra#licensing) | Framework integrado em TS e fronteira enterprise |
| [LangGraph persistence](https://docs.langchain.com/oss/javascript/langgraph/persistence) e [licença](https://raw.githubusercontent.com/langchain-ai/langgraph/main/LICENSE) | Checkpointer/store e perda de estado em RAM |
| [Pydantic AI durable execution](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/) | Alternativa Python |
| [DBOS workflows](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial) e [licença](https://raw.githubusercontent.com/dbos-inc/dbos-transact-ts/main/LICENSE) | Determinismo, steps, timeout/cancelamento e MIT |
| [Temporal TypeScript](https://docs.temporal.io/develop/typescript) | Alternativa de coordenação distribuída |
| [SQLite FTS5](https://sqlite.org/fts5.html), [pgvector](https://github.com/pgvector/pgvector), [Qdrant](https://qdrant.tech/documentation/search/filtering/) | Comparação de mecanismos de índice |
| [Hindsight código](https://github.com/vectorize-io/hindsight), [paper](https://aclanthology.org/2026.acl-demo.27/), [preço](https://vectorize.io/pricing) | Interface, plataforma/licença e limites de confirmação comercial |
| [Mem0](https://github.com/mem0ai/mem0) | SDK versus otimizações da plataforma gerenciada |
| [Graphiti](https://github.com/getzep/graphiti) | Grafo temporal e licença |
| [Letta memory](https://docs.letta.com/configuration/memory) | Memória ligada ao agente e MemFS |
| [Context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | Contexto por necessidade e compactação |

### Modelos, ferramentas, operação e licenças

| Fonte | Uso na decisão |
|---|---|
| [GPT-6](https://developers.openai.com/api/docs/guides/latest-model), [Sol](https://developers.openai.com/api/docs/models/gpt-6.1-sol), [Luna](https://developers.openai.com/api/docs/models/gpt-6-luna), [preços](https://developers.openai.com/api/docs/pricing) | Catálogo, capacidades e custo público |
| [Claude models](https://platform.claude.com/docs/en/models/overview) | Modelos atuais e preços padrão |
| [Gemini models](https://ai.google.dev/gemini-api/docs/models) | Candidato multimodal atual |
| [Codex auth](https://learn.chatgpt.com/docs/auth) e [SIWC limitações](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations) | Acesso por superfície e limites |
| [AI SDK](https://ai-sdk.dev/docs/introduction), [LiteLLM](https://docs.litellm.ai/docs/routing) | Abstração de cliente versus gateway |
| [n8n licença](https://support.n8n.io/article/can-i-use-your-license-for-my-use-case) e [queue mode](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md) | Uso interno/cliente e operação |
| [Dify licença](https://github.com/langgenius/dify/blob/main/LICENSE), [deploy](https://docs.dify.ai/en/self-host/deploy/quick-start/docker-compose), [export](https://docs.dify.ai/en/cloud/use-dify/workspace/app-management) | Restrições, pilha e custo de saída |
| [Hermes](https://github.com/NousResearch/hermes-agent), [OpenClaw Windows](https://docs.openclaw.ai/platforms/windows) | Assistente/canais e suporte atual à estação |
| [Evals Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), [Langfuse self-host](https://langfuse.com/self-hosting) | Avaliação e custo de observabilidade |
| [AMD HIP Windows](https://rocm.docs.amd.com/projects/install-on-windows/en/latest/reference/system-requirements.html), [llama.cpp build](https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md) | Matriz específica e alternativa de backend |

Uma leitura focal de plataformas foi delegada conforme o playbook de pesquisa. Os achados centrais de licença e compatibilidade foram incorporados e as fontes críticas foram reabertas pelo autor da comparação. Não foi solicitado a outro agente implementar mudanças.

## 4. O que foi atualizado em relação à base anterior

| Ponto | Resultado da verificação | Efeito na escolha |
|---|---|---|
| Windows | Hindsight, Hermes e OpenClaw documentam caminhos nativos; há diferenças entre produtos | Não descartar candidato por exigir WSL sem verificar a versão |
| Mem0 | Benchmarks atuais do gerenciado não são promessa dos mesmos números no SDK aberto | Comparar a oferta exata, sem transportar resultado entre produtos |
| Mastra | Core e diretórios enterprise têm licenças diferentes | Identificar recurso utilizado antes da adoção |
| n8n/Dify | Cenário de cliente configurando plataforma altera licenciamento; DSL não é backup de tudo | Internal tool e SaaS futuro precisam de contas de custo diferentes |
| Hindsight Cloud | Confirmada modalidade por uso, sem tarifa numérica legível | Não reciclar estimativa histórica como preço atual |
| Core | Estado de E1 e evidência relidos; validador continua sintático no código | Priorizar resultado rastreável, sem presumir runtime operacional |
| Executores | CLI/ajuda instaladas confirmadas; credenciais e inferência do concorrente não testadas | Shortlist implementável, mas benchmark/acesso efetivo ainda pendentes |
| Modelos | Catálogos e preços atualizados em fontes oficiais | Evitar usar o default histórico do Prism como recomendação atual |

## 5. Lacunas residuais e suficiência

| Pergunta | Suficiência hoje | Fronteira |
|---|---|---|
| É possível recomendar uma composição? | Sim, para evolução incremental reversível | Comparação documental e implementação pontual sustentam a direção |
| Foi provado o melhor executor/modelo de Pedro? | Não | Necessário corpus pareado e avaliação da entrega |
| Hindsight deve entrar em produção? | Não demonstrado | PT-BR, correção, exportação, custo e ganho contra baseline pendentes |
| DBOS deve ser instalado agora? | Não | Necessidade de recuperação e teste delimitado devem vir primeiro |
| Core deve ser substituído? | Sem evidência suficiente | Não se demonstrou ganho líquido de migração nem jornada equivalente em plataforma |
| A máquina aguenta N agentes? | Não medido | Tipos de trabalho e consumo variam; número de agentes isolado não dimensiona |
| Backup e cancelamento funcionam integralmente? | Não verificados | Exigem ensaio e evidência próprios |
| Há autorização para custo/migration/publicação? | Esta entrega não a criou | Recomendação não é ativação comercial nem alteração de produção |

### Verificações da própria entrega

Foram conferidos arquivos locais, referências internas, integridade do manifesto e cálculos do exemplo de preços. Revisão editorial própria verificou cobertura dos domínios, coerência entre camadas e separação de fato/recomendação. Não foi feita revisão independente integral do documento nem ensaio operacional do desenho.

**Próximo passo concreto:** usar o teste de retomada descrito na comparação principal para verificar se a composição mínima preserva critérios, fontes e resultado ao mudar de sessão.
