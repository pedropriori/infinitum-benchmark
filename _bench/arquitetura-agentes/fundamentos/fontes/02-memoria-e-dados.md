# Fontes — memória, conhecimento e dados

Acesso em 17/10/2026. Recursos de documentação são versões vivas, salvo indicação.

| ID | Fonte | Tipo, achado e limite |
|---|---|---|
| F11 | [Wu et al. — LongMemEval](https://arxiv.org/abs/2410.10813), revisão 04/03/2025 | Benchmark de memória entre sessões; orienta dimensões de avaliação, não autonomia operacional |
| F12 | [Snap Research — LoCoMo](https://github.com/snap-research/locomo), ACL 2024 | Dataset e código dos autores; é preciso preservar protocolo e categorias para comparar resultados |
| F13 | [Latimer et al. — Hindsight](https://aclanthology.org/2026.acl-demo.27/), ACL demos, julho/2026 | Memória estruturada e resultados relatados pelos autores; não reproduzidos nesta pesquisa |
| F14 | [Vectorize — Hindsight](https://github.com/vectorize-io/hindsight) | Implementação e MIT declarada; marketing de liderança não equivale a comparação independente |
| F15 | [Mem0 — repositório](https://github.com/mem0ai/mem0) | Biblioteca/serviço e Apache 2.0 declarada; requer extração e modelos configurados |
| F16 | [Rasmussen et al. — Zep](https://arxiv.org/abs/2501.13956), 20/01/2025 | Memória em grafo temporal; avaliação dos autores e baselines da época |
| F17 | [Zep — Graphiti](https://github.com/getzep/graphiti) | Biblioteca de grafo, Apache 2.0; distinta dos termos do produto hospedado |
| F18 | [Letta — Memory & dreaming](https://docs.letta.com/configuration/memory) | MemFS apoiado em Git e consolidação em segundo plano; documentação atual difere de tutoriais antigos |
| F19 | [OpenAI — Reliable agents, memory and compaction](https://developers.openai.com/cookbook/examples/agents_sdk/building_reliable_agents_memory_compaction), 01/05/2026 | Exemplo de investigação sintética; distingue continuidade, lições e artefato revisado |
| F20 | [Martin Fowler — Architecture Decision Record](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html), 24/03/2026 | Forma e valor de registros de decisão; não prescreve o lifecycle de uma plataforma de agentes |
| F21 | [pgvector — repositório](https://github.com/pgvector/pgvector) | Busca vetorial no PostgreSQL e combinação com texto; não é serviço completo de memória |
| F22 | [SQLite — Appropriate Uses](https://www.sqlite.org/whentouse.html) | Aplicação local e limites de escrita/rede; não significa inadequação a todo servidor |
| F23 | [PostgreSQL — Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html), docs 18 consultadas | Primitivas de locking; a correção do protocolo de trabalho é da aplicação |
| F24 | [AWS — Transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) | Consistência entre alteração e evento, com consumidores idempotentes; não torna qualquer efeito externo exatamente uma vez |
| F25 | [Chhikara et al. — Mem0](https://arxiv.org/abs/2504.19413), 28/04/2025 | Extração/consolidação e avaliação LoCoMo; métricas não intercambiáveis com outros papers |

## Acesso e atualização

Um tutorial antigo de Letta redirecionou para a página inicial. A análise usa a página atual de memória e não presume que a arquitetura comercial permaneceu idêntica à do MemGPT original. Licenças acima correspondem ao código consultado, não a serviços gerenciados nem a todas as dependências.
