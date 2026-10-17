# Fontes — execução, acesso e portabilidade

Consulta em 17/10/2026. São notas próprias de leitura documental. Nenhuma linha indica validação operacional nesta máquina. A maior parte das documentações foi lida em trechos relevantes; a profundidade dos papers é detalhada em `05-leitura-critica.md`.

| ID | Fonte primária ou relato identificado | O que foi entendido e limite |
|---|---|---|
| F26 | [LangGraph — Persistence](https://docs.langchain.com/oss/python/langgraph/persistence) | Checkpointers de thread e stores entre threads; backend em RAM não é persistência de produção. |
| F27 | [Deep Agents — Overview](https://docs.langchain.com/oss/javascript/deepagents/overview) | Harness com filesystem, contexto e delegação; capacidades anunciadas ainda exigem validação no workload. |
| F28 | [Mastra — Workflows](https://mastra.ai/docs/workflows/overview) | Workflows TypeScript e estado; verificar suspend/resume, storage e versões antes de depender da retomada. |
| F29 | [DBOS — Workflows](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial) | Steps duráveis, IDs e determinismo; efeitos externos exigem desenho próprio de idempotência. |
| F30 | [Temporal — Durable AI](https://docs.temporal.io/ai) | Recuperação, filas e esperas duráveis; mais infraestrutura não garante qualidade do agente. |
| F31 | [Pydantic AI — Durable Execution](https://pydantic.dev/docs/ai/capabilities/durable_execution/overview/) | Integrações de execução durável; tipagem e persistência são responsabilidades diferentes da correção semântica. |
| F32 | [Google ADK — Workflows](https://adk.dev/workflows/) | Composição de aplicações com agentes e nós; confirmar diferenças entre linguagens. |
| F33 | [Microsoft Agent Framework — Overview](https://learn.microsoft.com/en-us/agent-framework/overview/) | Agentes e workflows atuais; documentação apresenta sucessão de AutoGen e Semantic Kernel. |
| F34 | [Claude Agent SDK — Overview](https://code.claude.com/docs/en/agent-sdk/overview) | Harness como biblioteca e limites de autenticação para produtos de terceiros. |
| F35 | [OpenHands — Software Agent SDK](https://docs.openhands.dev/sdk) | SDK e servidor para agentes de software; desempenho anunciado não foi reproduzido. |
| F36 | [Hermes — Persistent Memory](https://github.com/NousResearch/hermes-agent/blob/main/website/docs/user-guide/features/memory.md) | Memória compacta, busca de sessões e separação de perfis; não usar dois escritores no mesmo home. |
| F37 | [OpenClaw — Gateway Architecture](https://docs.openclaw.ai/concepts/architecture) | Arquitetura de gateway e sessões; encaixe em assistente não prova adequação a controle de negócios. |
| F38 | [n8n — Queue Mode](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md) | Modo com workers e fila; avaliar recursos e licença da implantação escolhida. |
| F39 | [Dify — Quick Start](https://docs.dify.ai/en/quick-start) | Aplicações e workflows visuais; tutorial não é avaliação de falha, retomada ou escala. |
| F40 | [LiteLLM — Routing](https://docs.litellm.ai/docs/routing) | Rotas, deployments e fallbacks; não transfere sozinho estado de tarefa nem desfaz efeitos. |
| F41 | [AI SDK — Providers and Models](https://ai-sdk.dev/docs/foundations/providers-and-models) | Interface comum de modelos; capacidades e semântica continuam variando. |
| F42 | [MCP — Specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28) | Protocolo de ferramentas e recursos; não substitui estado, autorização de negócio ou scheduler. |
| F43 | [A2A — Specification](https://a2a-protocol.org/latest/specification/) | Interação entre agentes com tarefas, status e artefatos; custos de interoperabilidade precisam se justificar. |
| F44 | [Git — git-worktree](https://git-scm.com/docs/git-worktree) | Checkouts separados compartilham o repositório; não isolam serviços externos. |
| F45 | [Docker — Engine Security](https://docs.docker.com/engine/security/) | Isolamento e riscos do daemon/montagens; containers não equivalem a fronteira absoluta. |
| F54 | [OpenAI — Authentication](https://learn.chatgpt.com/docs/auth) | Distingue assinatura e API; guia recomenda API key para workflows programáticos como CI. |
| F55 | [OpenAI — Codex SDK](https://learn.chatgpt.com/docs/codex-sdk) | Controle programático e app-server; integração antiga codex mcp-server foi removida na documentação atual. |
| F56 | [OpenAI — Sign in with ChatGPT](https://developers.openai.com/siwc/quickstart) | Uso elegível de plano tem fluxo, registro e escopos; elegibilidade da conta/aplicação não foi testada. |
| F69 | [Mastra — Repository Licensing](https://github.com/mastra-ai/mastra) | Núcleo Apache 2.0 e diretórios ee sob termos próprios; não chamar toda a oferta de Apache. |
| F70 | [DBOS TypeScript — Repository](https://github.com/dbos-inc/dbos-transact-ts) | Repositório declara MIT; hospedagem/serviços têm termos separados. |
| F71 | [LiteLLM — License](https://github.com/BerriAI/litellm/blob/main/LICENSE) | Licença deve ser lida com exceções enterprise e dependências; não presumir que tudo é gratuito. |
| F72 | [MCP — Tool Annotations](https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/) | Annotations são hints; aplicação precisa aplicar as garantias na fronteira real. |
| F73 | [MCP — Security Best Practices](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) | Autorização e fronteiras de confiança; não conceder acesso pela descrição de uma tool. |
| F74 | [CrewAI — Flows](https://docs.crewai.com/en/concepts/flows) | Composição de flows com estado; conferir contrato da versão instalada. |
| F75 | [DBOS — Upgrading Workflow Code](https://docs.dbos.dev/typescript/tutorials/upgrading-workflows) | Mudanças de etapas exigem patching ou versionamento para não quebrar replay. |

