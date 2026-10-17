# Arquitetura de referência

## O desenho que recomendo

**Um sistema próprio e pequeno para objetivos, autorização e aceite, conectado a executores substituíveis; conhecimento versionado; artefatos rastreáveis; modelos selecionados por tarefa.** Começar como aplicação modular, com poucos processos, e separar serviços quando o volume justificar.

Esta é a proposta independente da pesquisa. Não depende da estrutura atual do Infinitum e não constitui uma auditoria dele. “Melhor” significa o desenho mais defensável para os requisitos e restrições informados; não superioridade experimental demonstrada contra todas as alternativas.

## Diagrama principal

```mermaid
flowchart TB
  U[Você: objetivo, direção e decisões] --> UI[Interface de trabalho e revisão]
  UI --> C[Controle: tarefas, autorização, orçamento e aceite]
  C <--> DB[(Estado transacional e eventos)]
  C --> Q[Fila e coordenador de execução]
  Q --> X[Montador de contexto]
  K[Conhecimento, decisões e procedimentos versionados] --> X
  I[Busca e memória com proveniência] --> X
  X --> A[Adaptador de executor]
  A --> W1[Worker de pesquisa]
  A --> W2[Worker de código]
  A --> W3[Worker de conteúdo ou análise]
  W1 & W2 & W3 --> M[Roteamento de modelos e acesso]
  W1 & W2 & W3 --> T[Ferramentas autorizadas e ambiente isolado]
  T --> R[Artefatos e evidências]
  R --> V[Verificação mecânica, revisão e aceite]
  V --> C
  V --> L[Propostas de aprendizado]
  L --> K
  DB & R & M --> O[Observabilidade, custo e recuperação]
```

Os três workers ilustram capacidades. Não precisam estar sempre ativos nem representar três agentes permanentes. Uma mesma instância pode executar papéis diferentes em tarefas separadas.

## Responsabilidades e fronteiras

| Módulo | É responsável por | Não deve decidir sozinho |
|---|---|---|
| Interface | Pedidos, andamento, artefatos e revisão | Fatos operacionais a partir de texto solto |
| Controle | Tarefas, dependências, escopo, orçamento e aceite | Raciocínio especializado de toda área |
| Coordenador | Despacho, limites, timeout, retomada e cancelamento | Novo objetivo de negócio sem autorização |
| Contexto | Selecionar fontes, vigência e instruções pertinentes | Promover relato antigo a regra atual |
| Adaptador de executor | Iniciar, acompanhar e parar o harness | Tornar status proprietário a única verdade da tarefa |
| Worker | Resolver uma entrega dentro do contrato | Ampliar suas permissões ou seu orçamento |
| Ferramentas | Aplicar autorização real e executar operações | Confiar apenas no que o modelo declarou |
| Artefatos | Guardar saída, fontes, hashes e versões | Declarar qualidade pela mera existência do arquivo |
| Avaliação | Comparar resultado e ambiente com critérios | Redefinir o objetivo para facilitar aprovação |
| Aprendizado | Propor lições e melhorias versionadas | Alterar política crítica sem regra de promoção |

## Contratos que sobrevivem à troca de ferramenta

### TaskSpec

Contém objetivo, beneficiário, entradas, restrições, dependências, capacidades necessárias, efeitos permitidos e critérios de aceite. É a intenção estável. Mudança material de escopo cria nova revisão.

### Run e Attempt

`Run` é uma execução da tarefa sob uma revisão; `Attempt` identifica tentativa, executor, modelo e ambiente. Falhas podem gerar novas tentativas sem apagar histórico. O vínculo com a tarefa persiste quando o provedor muda.

### ContextBundle

Contém referências versionadas, instruções aplicáveis, estado consultado e resumo de retomada. Guardar manifesto e hash dos itens permite investigar por que uma resposta saiu errada. Não registrar segredos nem exigir acesso ao raciocínio privado do provedor.

### ToolEffect

Registra intenção, destino, chave de idempotência, aprovação aplicável, estado e identificador do efeito. Uma ação confirmada não é confundida com uma mera mensagem do agente afirmando que agiu.

### ArtifactManifest

Relaciona arquivo/objeto, task, run, fonte, versão e resultado da revisão. Uma tarefa pode ter vários artefatos e várias evidências. Um caminho existente não é critério de qualidade.

### Evaluation e Acceptance

Gravam versão da rubrica, verificações realizadas, resultados, limitações e ator que aceitou. O estado de negócio muda após esse registro, não porque o subprocesso retornou zero.

## Dados mínimos para uma implementação futura

Entidades conceituais; não é uma migration pronta nem uma solicitação de implementação:

```text
projects ── tasks ── task_revisions
              ├── task_dependencies
              ├── runs ── attempts ── checkpoints
              │          ├── tool_effects
              │          ├── usage_records
              │          └── artifacts ── evaluations
              ├── approvals
              └── acceptance_events

decisions ── decision_revisions ── document_refs
knowledge_items ── source_refs ── derived_indexes
memory_candidates ── review_events
outbox_events / execution_events / budget_reservations
```

Nem toda entidade precisa virar tabela no dia um. O importante é preservar as distinções. Implementações pequenas podem usar registros JSON e SQLite atrás de um único processo. Trabalho concorrente entre máquinas tende a favorecer banco cliente/servidor e API de aplicação.

## Onde fica a autoridade quando há um motor de workflows

O serviço da aplicação controla a intenção e o aceite da tarefa. O motor de workflow controla sua execução interna: etapas, timers e retries. Os IDs são correlacionados; a aplicação não precisa reimplementar cada timer do motor.

Um evento “workflow completo” é entrada para verificação da tarefa. Pode produzir `awaiting_review` em vez de `accepted`. Reconciliar os dois estados por eventos recuperáveis e consultas, sem permitir dois componentes disputarem o mesmo campo.

## Ambiente de trabalho

Cada execução recebe uma área de escrita própria. Código pode usar worktree; documentos podem usar staging por tarefa; operações remotas usam credenciais com escopo limitado. Conhecimento canônico entra preferencialmente como leitura.

Git worktrees permitem checkouts separados, mas compartilham componentes do repositório. Containers fornecem isolamento sob condições de configuração. Nenhum deles isola automaticamente credenciais, dados externos ou efeitos de negócio. [Git worktree](https://git-scm.com/docs/git-worktree), [Docker security](https://docs.docker.com/engine/security/) — F44–F45.

Para código não confiável ou dados com maior impacto, avaliar VM/microVM e restrições de rede. Não montar o socket Docker nem a pasta pessoal inteira só por conveniência. É uma decisão proporcional à confiança e ao impacto, não exigência de um datacenter no piloto.

## Ferramentas e interoperabilidade

MCP serve como interface para ferramentas e recursos. A2A cobre interação entre agentes, com recursos de tarefa e artefatos. Eles não substituem o catálogo de objetivos, o orçamento ou a política de aceite. Para workers internos sob uma aplicação, uma fila e contratos próprios podem ser suficientes. [MCP](https://modelcontextprotocol.io/specification/2026-07-28), [A2A](https://a2a-protocol.org/latest/specification/) — F42–F43.

O projeto MCP explica que annotations são hints, não garantias. Permissão e bloqueio devem existir na ferramenta, no transporte ou no runtime. [Tool annotations](https://blog.modelcontextprotocol.io/posts/2026-03-16-tool-annotations/) — F72.

## Governança sem burocracia permanente

Definir permissões por classe de ação: ler, produzir rascunho, alterar staging, publicar, gastar e apagar. Trabalhos reversíveis já autorizados seguem sozinhos. Ações que exigem decisão humana apresentam o resultado concreto e a mudança proposta.

Aprovação deve apontar para ação, conteúdo/revisão, destino e limite. Não basta encontrar “pode fazer” em uma memória antiga. Um agente também não pode obter mais poderes ao delegar a outro.

Conteúdo externo e saídas de agentes permanecem com origem e classificação de confiança. Instruções embutidas em uma página não autorizam publicar, exportar dados ou alterar arquivos fora do escopo. [MCP security guidance](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) — F73.

## Três arquiteturas comparadas

| Arquitetura | Boa para | Principal vantagem | Principal custo | Escolha |
|---|---|---|---|---|
| Local, assistida, arquivos + executor | Agora, pouca disponibilidade financeira | Baixo custo incremental e aprendizagem rápida | Retomada/coordenação mais manual | Ponto de partida |
| Controle próprio + executores por adaptador | Vários domínios, crescimento e portabilidade | Estado e conhecimento permanecem sob seu controle | Implementar e operar contratos essenciais | Alvo recomendado |
| Plataforma gerenciada dominante | Entrega rápida quando catálogo e políticas atendem | Menos infraestrutura própria | Dependência de sessão, armazenamento e regras comerciais | Alternativa legítima a comparar |

Não é necessário rejeitar serviços gerenciados para preservar autonomia. Usá-los com referências externas, exportação e interfaces bem definidas pode oferecer uma relação melhor entre custo e capacidade do que reconstruir o harness.

## Composição mínima agora

1. Um catálogo de tarefas/entregas e critérios explícitos.
2. Um executor em uma interface oficial que você já pode usar.
3. Conhecimento e procedimentos versionados, com fontes.
4. Uma pasta de execução/artefatos por tarefa.
5. Registro de retomada e revisão do resultado.

No primeiro piloto, esses elementos podem funcionar sem novo servidor, banco vetorial ou GPU. O contrato deve ser bom o suficiente para trocar uma etapa assistida por um worker automático depois.

## Composição quando puder investir

Aplicação modular, PostgreSQL para estado concorrente, armazenamento de artefatos, worker sempre disponível, harness por adaptador, limite global de gasto e telemetria. Adicionar um motor durável quando houver requisito de retomada/esperas que ele resolva melhor que a implementação existente. Adicionar memória especializada apenas após avaliação comparativa.

**O critério de evolução é a falha removida ou o trabalho aceito adicional.** Quantidade de frameworks instalados não entra como indicador de maturidade.
