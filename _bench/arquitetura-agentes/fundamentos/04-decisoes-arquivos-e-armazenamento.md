# Onde cada coisa deve viver

## Resposta direta: decisões podem usar Markdown e banco

Para uma pessoa em um repositório, um ADR versionado em Markdown pode ser suficiente. Para agentes concorrentes, aprovações e consultas entre projetos, recomendo **registro estruturado para vigência e autorização, associado ao conteúdo explicativo versionado**.

O problema não é ter duas representações. É permitir duas autoridades editarem o mesmo campo sem um protocolo de consistência.

## Autoridade por tipo de informação

Esta tabela é a proposta de engenharia do estudo, não um padrão universal imposto por fornecedor.

| Informação | Autoridade recomendada | Representação humana | O que pode ser reconstruído |
|---|---|---|---|
| Objetivo, dependências e estado de tarefa | Banco/serviço de aplicação | Página ou exportação Markdown | Visualização e índices |
| Aprovação, escopo e revogação | Registro transacional com ator e revisão | Tela e resumo legível | Projeções, nunca o fato original da aprovação |
| Justificativa de decisão | Documento versionado ou corpo versionado no banco | ADR Markdown | Exportação, se o banco guarda o conteúdo |
| Vigência da decisão | Registro responsável pelo lifecycle | Metadados e página | Projeção do status |
| Procedimento e skill | Arquivo versionado | Markdown junto dos recursos | Índice de descoberta |
| Conhecimento curado | Documento no repositório/vault responsável | Markdown | Embeddings e busca textual |
| Fonte capturada e anexo grande | Arquivo/objeto com metadados | Link e visualização | OCR, texto extraído e miniaturas |
| Código e configuração reproduzível | Repositório Git | Código e documentação | Build, dependências e índices |
| Execuções, tentativas e efeitos | Banco/workflow e registro de eventos | Painel e relatório | Agregações de telemetria |
| Logs extensos e mídia de execução | Armazenamento de objetos ou disco controlado | Link por execução | Métricas derivadas |
| Segredos | Secret manager/keychain | Somente referência ao segredo | Não guardar no Git ou no contexto |
| Cache, embeddings e respostas intermediárias | Armazenamento derivado com prazo | Geralmente invisível | Tudo, a partir da origem preservada |

Um banco também pode guardar documentos e anexos pequenos. Um filesystem também pode guardar dados estruturados. A escolha acima busca facilitar transações, revisão humana, backup e custos; não estabelece proibições técnicas absolutas.

## Três modelos válidos para decisões

| Modelo | Autoridade | Melhor situação | Principal risco |
|---|---|---|---|
| Arquivo primeiro | ADR com ID, metadados e revisão Git | Um repo e poucos escritores | Consultas e concorrência exigem disciplina |
| Banco primeiro | Conteúdo e lifecycle versionados no banco | Produto colaborativo e muitos agentes | Exportação e revisão precisam ser boas |
| Híbrido explícito | Documento para justificativa; banco para vigência e aprovação | Conhecimento humano e automação operacional | Referência a uma versão errada |

Martin Fowler descreve ADRs como registros curtos de uma decisão e suas consequências, preservando o histórico quando uma nova decisão a substitui. Isso sustenta o uso de documentos; não exige um banco nem resolve sozinho a operação concorrente. [Architecture Decision Record](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html) — F20.

## Como o híbrido fica consistente

Exemplo: a decisão `DEC-0042` tem justificativa `docs/decisions/dec-0042-busca-hibrida.md`, revisão Git e hash do conteúdo aprovado.

1. Produzir a proposta em documento e registrar a revisão.
2. Aprovar **aquela revisão**, com ator, data e escopo.
3. Persistir o fato de aprovação e a atualização do estado em uma transação.
4. Publicar projeções para busca, painel ou Markdown por um processo recuperável.
5. Se o documento mudar, o hash deixa de corresponder: a nova versão não herda silenciosamente a aprovação.
6. Uma decisão substituta aponta para a anterior. O histórico permanece consultável; a consulta operacional retorna a vigente.

Se o arquivo for a autoridade completa, o banco é índice derivado e não altera seu status independentemente. Se o banco for a autoridade completa, edições no arquivo exportado viram propostas de importação, nunca atualização invisível.

O padrão transactional outbox resolve o intervalo entre gravar estado e notificar outro componente: estado e evento de saída são gravados juntos; um publicador os entrega depois. Consumidores ainda precisam lidar com duplicatas. [AWS — transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) — F24.

## Organização lógica de pastas

Exemplo independente. `workspace/` é uma raiz conceitual; não é uma proposta de renomear o acervo atual.

```text
workspace/
  catalog/
    projects.yaml              # IDs e localizadores; não estado concorrente
    storage-policy.md          # autoridade, retenção e recuperação
  projects/
    produto-a/
      README.md                # propósito, entrada e como retomar
      AGENTS.md                # orientação mínima do agente neste escopo
      src/                     # código
      tests/                   # verificações do produto
      docs/
        architecture/          # desenho atual
        decisions/             # decisões e contexto histórico
        runbooks/              # procedimentos operacionais
        research/              # pesquisas delimitadas
      skills/                  # instruções executáveis e recursos
      evals/                   # casos, rubricas e referência às fontes
      assets/                  # mídia fonte apropriada ao Git
  knowledge/
    topics/                    # conhecimento reutilizável entre projetos
    sources/                   # pequenos originais permitidos e metadados
    people/                    # contexto pessoal com acesso restrito
  runtime/                     # gerado; fora do Git de conteúdo
    workspaces/<run-id>/        # área isolada por execução
    checkpoints/<run-id>/       # snapshots/exports, conforme o executor
    cache/                     # descartável e com limites
  artifacts/                   # publicação controlada; local ou objetos
    <project-id>/<task-id>/<run-id>/
      manifest.json
      report.md
      evidence/
```

O banco não precisa estar dentro dessa árvore. Num serviço remoto, ele é acessado por API. Um object store usa chaves, não as mesmas garantias de um diretório POSIX. A aplicação resolve um ID estável para o localizador físico atual.

## Regras que impedem o caos

- Um documento tem um lugar canônico. Outros lugares usam links, índices ou projeções identificadas.
- Separar fonte, extração, interpretação, decisão e entrega final. A relação entre eles fica registrada.
- Orientação global contém somente regras realmente globais. Regras de domínio ficam no domínio e são carregadas por necessidade.
- Arquivos temporários e resultados brutos não ocupam a mesma pasta dos documentos aprovados.
- Não duplicar o vault inteiro em cada worktree. Montar conhecimento relevante como leitura e dar ao worker uma área própria de escrita.
- Nome legível facilita navegação; ID estável suporta renomeação. Um caminho absoluto de Windows não é identidade global.
- Guardar UTF-8, convenções de caminhos e scripts portáveis quando houver Windows, WSL, Linux e Mac.
- O catálogo contém ponteiros e escopo. Não criar um segundo backlog manual nele.

## Concorrência de escrita

Git worktree isola checkout de código, mas não isola banco remoto, credenciais, portas, buckets nem efeitos externos. Dois agentes podem usar pastas distintas e ainda editar a mesma entidade em produção.

Para documentos, preferir um responsável por item, mudanças propostas e integração. Para registros, usar transações e revisão esperada. Para objetos, publicar versões com chaves únicas e atualizar o ponteiro canônico somente depois da validação.

SQLite é adequado a aplicações locais e serializa escritas; sua documentação desaconselha múltiplos clientes acessando diretamente o mesmo arquivo por filesystem de rede. Não confundir SQLite local atrás de um servidor com um arquivo aberto em paralelo por várias máquinas. [SQLite — Appropriate Uses](https://www.sqlite.org/whentouse.html) — F22.

PostgreSQL oferece mecanismos explícitos de locking e concorrência; desenhar a transação continua sendo responsabilidade da aplicação. [PostgreSQL — Explicit Locking](https://www.postgresql.org/docs/current/explicit-locking.html) — F23.

## Manifesto de artefato

```json
{
  "artifact_id": "art-0042",
  "task_id": "task-0100",
  "run_id": "run-0027",
  "kind": "research_report",
  "uri": "artifact://produto-a/task-0100/run-0027/report.md",
  "content_sha256": "<hash calculado na publicação>",
  "source_ids": ["source-001", "source-008"],
  "review_status": "pending",
  "created_by": "worker-research",
  "schema_version": 1
}
```

O manifesto descreve integridade e proveniência. Um hash comprova que o conteúdo não mudou desde o registro; não comprova que ele é verdadeiro ou bom.

## Retenção, backup e recuperação

Definir separadamente: código/documentos, banco de estado, objetos fonte, logs e índices. Índices podem ser reconstruídos; uma aprovação perdida geralmente não. Sincronização entre dispositivos e histórico Git não substituem backup integral com restauração testada.

Sugestão de planejamento: estabelecer quanto dado se pode perder (RPO), quanto tempo de parada se tolera (RTO), testar restauração e apagar caches por política. Os números dependem do impacto do trabalho; não há prazo universal correto.
