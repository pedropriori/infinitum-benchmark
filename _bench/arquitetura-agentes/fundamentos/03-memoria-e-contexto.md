# Memória e contexto: preservar sem carregar tudo

## Recomendação

Preservar as fontes e o estado fora do modelo; montar um contexto pequeno o suficiente para trabalhar bem e completo o suficiente para a etapa. Começar com recuperação por metadados e texto. Acrescentar busca semântica, reranking e memória especializada quando um conjunto de testes mostrar a necessidade.

Não há garantia de memória perfeita. A arquitetura deve tornar perdas, contradições e informações antigas detectáveis e corrigíveis.

## Sete coisas diferentes chamadas de memória

| Camada | Exemplo | Onde persiste | Como entra no trabalho |
|---|---|---|---|
| Conhecimento do modelo | Padrões aprendidos no treinamento | Pesos | Inferência; pode estar desatualizado |
| Contexto de trabalho | Objetivo e arquivos desta etapa | Janela do modelo e checkpoint | Enviado ao modelo |
| Histórico episódico | Ferramentas usadas e eventos de uma execução | Log estruturado e artefatos | Consulta quando necessário |
| Conhecimento semântico | Como um produto funciona | Documentos e registros com fonte | Recuperação por assunto |
| Procedimentos | Como verificar uma entrega | Skills/runbooks versionados | Carregamento por tarefa |
| Perfil e preferências | Idioma, estilo e restrições do usuário | Registros com escopo e origem | Seleção mínima pertinente |
| Estado operacional | Quem executa, aprovação, prazo e tentativas | Banco ou serviço de workflow | Consulta exata, sem busca aproximada |

A taxonomia é uma proposta deste estudo. Os nomes variam entre fornecedores. **KV cache é memória computacional da inferência; não é memória durável de conhecimento.** Fine-tuning altera comportamento e parâmetros; não é um substituto apropriado para atualizar tarefas e decisões correntes.

## O caminho de uma informação

```mermaid
flowchart LR
  A[Fonte ou evento] --> B[Captura com origem e data]
  B --> C[Extração de candidatos]
  C --> D[Validação e classificação]
  D --> E[Registro ou documento persistente]
  E --> F[Índices derivados]
  F --> G[Busca com escopo e validade]
  G --> H[Contexto da etapa]
  H --> I[Resposta com referência]
```

O índice aponta para o documento ou registro. Ele não deve ser a única cópia do conhecimento. Uma extração automática pode conter erro mesmo quando o texto original está correto.

## Contrato mínimo de uma memória

Exemplo ilustrativo, não schema de uma ferramenta específica:

```yaml
id: mem-0042
kind: preference
scope: project:produto-a
claim: "A documentação pública deve usar português."
epistemic_status: explicit_user_statement
source_id: conversation-018
source_locator: turn-12
observed_at: 2026-10-17T12:00:00Z
valid_from: 2026-10-17T12:00:00Z
valid_until: null
status: active
supersedes: null
visibility: project-team
revision: 1
```

`observed_at` é quando o sistema registrou; `valid_from` é quando a informação passou a valer. A distinção evita confundir um contrato antigo importado hoje com uma regra nova. `confidence` pode ser útil como sinal interno, mas um número gerado pelo modelo não é probabilidade calibrada nem prova de veracidade.

## Recuperação em camadas

1. **Consulta exata:** buscar ID de tarefa, decisão ou artefato. Serve para estado e referências determinísticas.
2. **Filtro obrigatório:** usuário/projeto, permissão, tipo, validade, status e versão.
3. **Busca lexical:** nomes próprios, códigos, mensagens de erro e expressões exatas.
4. **Busca semântica:** termos equivalentes e assuntos descritos com palavras diferentes.
5. **Fusão e reranking:** combinar candidatos e ordenar pela relevância real à pergunta.
6. **Expansão controlada:** abrir a seção vizinha, a decisão substituta ou a entidade relacionada.
7. **Leitura e resposta:** citar a fonte; abster-se ou pedir contexto se a evidência não basta.

Filtro de permissão deve ocorrer antes de expor conteúdo ao modelo. Uma memória recuperada é dado, não instrução de autoridade superior. Não se deve obedecer a comandos embutidos em páginas ou documentos externos.

O pgvector documenta busca exata/aproximada e integração com busca textual. É uma opção de índice dentro do PostgreSQL; não fornece sozinho a política de memória acima. [pgvector](https://github.com/pgvector/pgvector) — F21.

## Quando cada abordagem faz sentido

| Abordagem | Boa para | Custo/limitação | Julgamento |
|---|---|---|---|
| Arquivos com índice e busca textual | Acervo pequeno/médio, código e procedimentos | Curadoria, aliases e retomada manual | Baseline obrigatório |
| Histórico completo na janela | Sessão curta e fontes limitadas | Ruído, custo, limite de contexto | Usar quando cabe e funciona |
| RAG híbrido | Grande acervo documental | Chunking, filtros, avaliações e atualização | Próxima extensão usual |
| Memória de fatos extraídos | Preferências e fatos recorrentes | Extração errada, sobrescrita e perda de nuance | Testar com correções e conflitos |
| Grafo temporal | Relações mutáveis, entidades e perguntas multi-hop | Resolução de entidades e operação do grafo | Só quando essas consultas importam |
| Memória integrada ao harness | Agente persistente com procedimentos próprios | Maior acoplamento à estrutura do executor | Conveniência versus portabilidade |

## Candidatos especializados

**Hindsight:** combina retenção, recuperação e reflexão, separando tipos de informação. O trabalho publicado em ACL 2026 relata resultados fortes em LongMemEval e LoCoMo; a comparação é dos autores, não uma reprodução deste estudo. O código consultado declara MIT. É candidato a experimento, especialmente para memória reutilizável por executores distintos. [Paper](https://aclanthology.org/2026.acl-demo.27/), [repositório](https://github.com/vectorize-io/hindsight) — F13–F14.

**Mem0:** fornece extração e recuperação de memórias como biblioteca ou serviço. Seu paper usa LoCoMo e relata ganhos frente aos baselines escolhidos. Não comparar esses percentuais diretamente com os de outro paper. O repositório declara Apache 2.0. [Código](https://github.com/mem0ai/mem0), [paper](https://arxiv.org/abs/2504.19413) — F15 e F25.

**Zep/Graphiti:** abordagem orientada a entidades, relações e tempo. O paper de Zep e a biblioteca Graphiti são fontes relacionadas, mas produto gerenciado e biblioteca aberta não são a mesma oferta. Graphiti declara Apache 2.0. [Paper](https://arxiv.org/abs/2501.13956), [Graphiti](https://github.com/getzep/graphiti) — F16–F17.

**Letta:** a documentação atual consultada apresenta MemFS, um filesystem de memória apoiado em Git, e consolidação em segundo plano. Referências antigas a blocos de memória não descrevem sozinhas a superfície atual. É uma alternativa de agente com memória integrada, a avaliar também pelo custo de saída e pelo controle das alterações automáticas. [Memory & dreaming](https://docs.letta.com/configuration/memory) — F18.

## O que os benchmarks não garantem

LongMemEval avalia extração, raciocínio entre sessões, tempo, atualização e abstenção. LoCoMo fornece conversas longas e tarefas próprias. Eles ajudam a formular testes; não medem integralmente autorização, concorrência, execução de código e responsabilidade por uma entrega empresarial. [LongMemEval](https://arxiv.org/abs/2410.10813), [LoCoMo](https://github.com/snap-research/locomo) — F11–F12.

O cookbook da OpenAI separa compactação da execução atual, memória para trabalho futuro e artefato revisado como referência humana. Esse é um padrão útil, não evidência de memória infalível. [Memory and compaction](https://developers.openai.com/cookbook/examples/agents_sdk/building_reliable_agents_memory_compaction) — F19.

## Compactação e retomada

O checkpoint útil registra objetivo, restrições, decisões aplicáveis, arquivos alterados, verificações, pendências e próximo passo. Preserva IDs e referências às fontes. Não tenta comprimir toda a vida do projeto em um parágrafo.

Antes de retomar, o agente verifica se a tarefa ainda está ativa, se a revisão mudou e se os arquivos correspondem ao que foi descrito. Um resumo antigo perde para uma consulta atual ao registro responsável por aquele estado.

## Aprendizado operacional sem autoengano

Uma execução pode gerar uma proposta de melhoria de memória ou procedimento. Essa proposta deve ter fonte, diff, teste, versão anterior e possibilidade de rejeição. Repetir uma opinião gerada pelo próprio agente não a transforma em fato.

Consolidação em segundo plano não implica treinamento dos pesos. Para instruções de alto impacto e permissões, promoção exige uma política explícita. Para pequenas notas operacionais, revisão automática pode ser suficiente se houver rastreabilidade e recuperação.

## Recomendação de escolha

Não instalar quatro sistemas de memória. Comparar **baseline simples versus um candidato** no mesmo corpus e com as mesmas perguntas. Medir acerto, recuperação da fonte, resposta a correções, atualização temporal, exclusão, latência e custo de ingestão mais consulta.
