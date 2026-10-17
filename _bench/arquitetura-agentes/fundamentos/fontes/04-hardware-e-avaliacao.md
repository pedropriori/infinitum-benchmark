# Fontes — hardware, avaliação e relatos

Consulta em 17/10/2026. São notas próprias de leitura documental. Nenhuma linha indica validação operacional nesta máquina. A maior parte das documentações foi lida em trechos relevantes; a profundidade dos papers é detalhada em `05-leitura-critica.md`.

| ID | Fonte primária ou relato identificado | O que foi entendido e limite |
|---|---|---|
| F46 | [vLLM — Optimization and Tuning](https://docs.vllm.ai/en/latest/configuration/optimization/) | KV cache, preempção, prefill e paralelismo têm trade-offs de throughput e latência. |
| F47 | [llama.cpp — Repository](https://github.com/ggml-org/llama.cpp) | Inferência em vários backends; suporte genérico não certifica uma placa/driver específicos. |
| F48 | [llama.cpp — Server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) | Servidor, slots e batching; capacidade deve ser medida por modelo/contexto. |
| F49 | [MLX-LM — Repository](https://github.com/ml-explore/mlx-lm) | Modelos e cache no ecossistema MLX; pressão da memória compartilhada continua relevante. |
| F50 | [Hugging Face — Model Memory Estimator](https://huggingface.co/docs/accelerate/usage_guides/model_size_estimator) | Estimativa de pesos não cobre toda inferência; não adotar overhead fixo para qualquer workload. |
| F51 | [SGLang — Overview](https://docs.sglang.io/) | Serving e prefix caching; alegações de escala são do próprio projeto. |
| F52 | [AMD — RX 6750 XT](https://www.amd.com/en/products/graphics/desktops/radeon/6000-series/amd-radeon-rx-6750-xt.html) | Especificação da placa, incluindo 12 GB; não é benchmark de agentes. |
| F53 | [AMD — HIP Windows 7.2 Requirements](https://rocm.docs.amd.com/projects/install-on-windows/en/docs-7.2/reference/system-requirements.html) | Matriz específica sem suporte para RX 6750 XT; não extrapolar para todos os backends. |
| F57 | [METR — Developer Productivity 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) | RCT antigo e específico; não prova o efeito de ferramentas atuais em qualquer desenvolvedor. |
| F58 | [METR — Experiment Design Update 2026](https://metr.org/blog/2026-02-24-uplift-update/) | Discute resultados novos e viés de seleção; magnitude do ganho permanece incerta. |
| F59 | [Anthropic — Demystifying Evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | Distingue tentativas, graders, transcritos e estado final do ambiente. |
| F60 | [GEPA — Reflective Prompt Evolution](https://arxiv.org/abs/2507.19457) | Otimização de prompts com avaliação; resumo consultado, não tratado como garantia universal. |
| F61 | [Tran e Kiela — Equal Thinking Token Budgets](https://arxiv.org/abs/2604.02460) | Estudo de multi-hop com orçamento equiparado; não mede todos os trabalhos e vantagens de paralelismo. |
| F62 | [OpenTelemetry — GenAI Semantic Conventions](https://opentelemetry.io/docs/specs/semconv/gen-ai/) | Convenções de telemetria; URL abriu página de mudança, não foi auditado schema atual de cada atributo. |
| F63 | [Langfuse — Documentation](https://langfuse.com/docs) | Plataforma de traces e avaliação; recursos/edições precisam ser confirmados antes de adoção. |
| F64 | [Reddit — Multi-agent handoffs](https://www.reddit.com/r/AI_Agents/comments/1ulcleg/in_practice_our_multiagent_failures_were_almost/) | Relato comunitário sobre handoffs; não usado para estimar frequência ou provar causalidade. |
| F65 | [Hermes — Issue 3506, Feedback Routing](https://github.com/NousResearch/hermes-agent/issues/3506) | Solicitação de melhoria sobre persistência consistente de feedback; issue não prova estado atual do produto. |
| F66 | [Stripe — Minions Part 2](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) | Workflows misturam nós determinísticos e agentes; relato do próprio operador em infraestrutura particular. |
| F67 | [Cursor — Scaling Agents](https://cursor.com/blog/scaling-agents) | Experimento com planners/workers e limites admitidos; volume de código não equivale a qualidade aceita. |
| F68 | [MAST — Why Multi-Agent Systems Fail](https://arxiv.org/abs/2503.13657) | Taxonomia de falhas de sistemas; frequências do dataset não são probabilidades universais. |

