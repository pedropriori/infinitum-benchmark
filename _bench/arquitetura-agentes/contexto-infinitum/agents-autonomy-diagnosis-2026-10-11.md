# Agentes em paralelo e execução autônoma: o que falta no Infinitum

Diagnóstico solicitado por Pedro em 11/10/2026. Task «Diagnosticar lacunas para agentes paralelos e execução autônoma» (4225f5e2). Este documento explica possibilidades e recomenda um experimento; não decide adoção nem autoriza implementação. Estado operacional e decisões continuam no Core.

## Conclusão

[INFERÊNCIA] O Infinitum já tem a base de coordenação de trabalho. A principal lacuna para a experiência pedida é um serviço que transforme uma fila autorizada em execuções reais e acompanhe seu ciclo: iniciar, observar, limitar, pausar, recuperar, revisar e entregar. Hoje o humano ainda exerce boa parte dessa coordenação entre conversas.

[FATO] Código e MCP atuais oferecem tasks, dependências, ondas, escopo de escrita, perfil de modelo, reserva por conversa, passagem/liberação de reserva, checkpoints e fila do humano. Não foi encontrado um dispatcher geral de tasks nem um contrato implementado de `agent_run`/resultado/aceite nas áreas de código examinadas. As specs desses contratos existem. Ausência na busca do checkout não equivale a uma auditoria de todos os serviços ou máquinas do ecossistema.

## Três experiências diferentes

| Experiência | Como funciona | Situação do Infinitum |
|---|---|---|
| Várias conversas trabalhando em tasks diferentes | Humano divide o trabalho; cada conversa assume uma task e produz sua entrega | A coordenação básica está disponível; conflitos e integração exigem disciplina |
| Um agente delega subtarefas a outros | Uma execução distribui pesquisa ou revisão e reúne os resultados | Depende da capacidade do host; não cria, por si só, uma fila durável de trabalho |
| Uma fila anda sem acompanhamento contínuo | Um serviço seleciona trabalho autorizado, inicia executores, acompanha resultados e espera humano quando necessário | A camada geral de execução e supervisão ainda não foi demonstrada no Core |

[INFERÊNCIA] Uma tela com vários agentes pode representar qualquer uma dessas experiências. O número de processos ativos não informa quantas entregas foram úteis, revisadas ou integradas. Não foram examinados os posts mencionados por Pedro; não há base para avaliar aquelas demonstrações individualmente.

## O que já existe, verificado nesta conversa

| Base | Evidência | Limite para execução automática |
|---|---|---|
| Reserva por conversa; claim, take_over e release | `mcp/src/harness/owner.ts`, especialmente `claimTask`, `ownerCheck` e `releaseTask`; task «Mostrar qual conversa está com a task e passar a reserva sem trava» (278d055f) lida via MCP | É coordenação assistida: outras conversas podem atualizar/liberar com aviso |
| Dependências, data de disponibilidade e fila derivada | `migrations/007_task_flow.sql`; tools `update_task`/`list_tasks` disponíveis no MCP | Claim de task esperando dependência ainda pode ocorrer com warning; um dispatcher precisa aplicar a elegibilidade antes de iniciar |
| Histórias, ondas, write_scope e perfil de modelo | `mcp/src/harness/stories.ts:284` e `:302`; `migrations/011_story.sql`; schemas atuais do MCP | Onda organiza dependências; não cria processos, não isola arquivos e não prova independência semântica |
| Fila do humano | `mcp/src/harness/human.ts:59`; brief da conversa | Listar perguntas/decisões não resolve automaticamente uma solicitação pendente do executor |
| Checks e evidência no fechamento | `mcp/package.json` e contrato atual de `update_task` | `done` com ponteiro não representa sozinho revisão e aceite sobre um resultado imutável |
| Plano e specs de execução | [Spec E1](control-plane-run-evidence-spec-v0.1.md), [specs seguintes](control-plane-follow-on-specs-v0.1.md), [consolidação](ARQUITETURA-control-plane.md) | Especificado não significa implementado ou operando |

[FATO] A decisão vigente «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) foi lida integralmente e está `decided`. A task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) está aberta, com gatilhos explícitos e exigência de proposta de schema. A arquitetura consolidada também adiou despacho automático e runtime persistente por gatilho. Esses adiamentos foram intencionais; não são uma falha desconhecida.

## As lacunas para a experiência desejada

### 1. Seleção e despacho de trabalho autorizado

[RECOMENDAÇÃO] Um supervisor, isto é, um serviço que inicia e acompanha executores, consulta as tasks elegíveis e inicia apenas as incluídas na autorização do piloto. Filtra projeto, dependências, disponibilidade, escopo, ferramentas, necessidade de acesso, orçamento e limite de concorrência. No início, regras determinísticas e fila escolhida pelo humano bastam; um modelo não precisa decidir toda distribuição.

Cada executor continua com uma task por conversa. O supervisor pode administrar muitas tasks ao longo do tempo e várias conversas em paralelo. A passagem para a próxima task acontece por nova execução/conversa, preservando contexto pequeno e rastreabilidade.

### 2. Tentativa e resultado identificáveis

[RECOMENDAÇÃO] Distinguir task (trabalho), conversa (contexto) e tentativa de execução. Vincular cada tentativa a task, executor, host, workspace, configuração e limites. Resultado aponta para commit ou artefato identificado por digest, uma impressão digital do conteúdo. Retry é outra tentativa; review e aceite referem-se ao resultado exato, não ao texto genérico de um chat. A spec E1 já desenha essa camada.

### 3. Isolamento e integração de escritores

[RECOMENDAÇÃO] Escritores do mesmo repo recebem worktrees ou checkouts separados, isto é, diretórios de trabalho independentes ligados a uma base Git conhecida. Dois projetos diferentes ainda podem compartilhar contratos ou schema: a revisão de dependências deve considerar isso. `write_scope` indica onde a task pretende escrever; é informação para coordenação, não uma permissão de filesystem.

Uma execução integra resultados revisados, resolve conflitos e verifica o conjunto. Review de A e B separados não prova que A+B funciona. Schemas, regras e contratos comuns inicialmente seguem em série.

### 4. Pausa durável e retomada após humano

[RECOMENDAÇÃO] Ao precisar do Pedro, salvar uma solicitação com pergunta, opções, material concreto para revisão, task/tentativa/resultado a que se refere e efeito autorizado. Marcar aquela execução como aguardando humano e permitir que trabalho independente continue. Ao receber a resposta, validar identidade, escopo e se o resultado ainda é o mesmo; então retomar uma vez.

Pergunta pendente precisa sobreviver a fechar chat, reiniciar processo e reiniciar máquina. A resposta humana não pode desaparecer numa mensagem nem autorizar um resultado que mudou depois. É possível encerrar o processo enquanto espera e iniciar uma continuação depois; não é necessário deixar um modelo consumindo tokens durante a espera. Preservar workspace e evidência faz parte desse contrato.

### 5. Recuperação, limites e cancelamento

[RECOMENDAÇÃO] Para recuperação automática, usar reserva com validade renovável e um número de geração: quando uma execução é substituída, um retorno atrasado da anterior não pode ser integrado como atual. Essa proteção é chamada fencing. Uma reserva por conversa com warning e uma trava curta de transação têm propósitos diferentes e não oferecem essa proteção completa.

Definir timeout, tentativas máximas por classe de falha, limite de tokens/custo observado e concorrência. Uso da assinatura e custo de API têm formas de contabilização diferentes; dado ausente permanece desconhecido. Cancelamento deve chegar ao host, impedir novas ações e registrar confirmação. Falha de rede não deve provocar loops indefinidos ou duplicar efeitos.

No piloto assistido, parar o processo e recuperar explicitamente pode ser suficiente. Recuperação sem humano exige mecanismos adicionais antes de despachar vários escritores. A proteção deve pertencer ao executor automático e às entradas de integração/aceite, preservando a flexibilidade já decidida para chats assistidos.

### 6. Visibilidade operacional no Atlas

[RECOMENDAÇÃO] Mostrar agente/tentativa, task, projeto, workspace, fase, último sinal observado, limites, resultado e motivo de pausa. Distinguir trabalhando, sem sinal, aguardando humano, falhou, entregue, revisado e integrado. Incluir ações de interromper, responder e abrir evidência. A tela passa a representar o ciclo real de trabalho.

## Desenho de funcionamento

```mermaid
flowchart TD
    A[Core: fila autorizada e dependências] --> B[Supervisor: seleciona e reserva]
    B --> C[Executor A: task e workspace A]
    B --> D[Executor B: task e workspace B]
    C --> E{Precisa do humano?}
    D --> F[Resultado identificado]
    E -->|Sim| G[Pedido persistido na fila do Pedro]
    G --> H[Resposta vinculada ao pedido e resultado]
    H --> C
    E -->|Não| F
    F --> I[Checks e revisão proporcional]
    I --> J[Integração e aceite conforme autorização]
    J --> A
    B --> K[Atlas: progresso, limites, falhas e pausas]
    G --> K
    I --> K
```

## Como iniciar executores de verdade

[FATO — documentação externa] O Codex oferece execução não interativa com `codex exec`, eventos em JSON e continuação por ID de sessão. Isso fornece uma peça para jobs delimitados; não implementa a governança do Infinitum. Fonte: [OpenAI Docs — Non-interactive mode](https://learn.chatgpt.com/docs/non-interactive-mode).

[FATO — documentação externa] O app-server oferece histórico, eventos e protocolo de aprovação para integração em uma interface. Uma aprovação técnica do host é diferente de uma decisão de domínio do Core; um adapter precisa preservar essa diferença. A documentação identifica transportes experimentais e limitações de produção, que precisam ser reavaliados ao selecionar a integração. Fonte: [OpenAI Docs — App Server](https://learn.chatgpt.com/docs/app-server).

[FATO — documentação externa] Tarefas agendadas com arquivos locais exigem computador ligado e aplicativo em execução; tarefas web não acessam diretamente uma pasta local. Fonte: [OpenAI Docs — Scheduled tasks](https://learn.chatgpt.com/docs/automations?surface=app). Disponibilidade específica da conta e instalação local de CLI não foram testadas neste diagnóstico.

| Caminho | Serve para | Avaliação |
|---|---|---|
| Conversas e worktrees iniciadas manualmente | Paralelismo assistido imediato | Útil para aprender a dividir e integrar tasks; o humano continua iniciando e supervisionando |
| Job local/agendamento que inicia executor delimitado | Primeiro ensaio sem chat aberto, com PC disponível | Menor superfície; falta integrar fila, pausa, limites e recuperação ao Core |
| Serviço supervisor e adapter de executor | Várias tasks, estados e retomada controlados | Caminho para a experiência pedida; adotar incrementalmente |
| Serviço em máquina sempre disponível | Continuidade com notebook/PC pessoal desligado | Acrescenta hospedagem, segredos, acesso aos repos e custo recorrente; exige proposta concreta |

[RECOMENDAÇÃO] Começar com um executor existente e um fluxo restrito. Comparar CLI/SDK para jobs delimitados e app-server se o protocolo interativo for necessário. Não escolher fornecedor ou instalar runtime só por uma demonstração visual. Recursos efetivamente disponíveis, autenticação, distribuição de skills/MCP e limites precisam de smoke test no host escolhido.

## Primeiro experimento recomendado

[RECOMENDAÇÃO] Um lote explicitamente autorizado de três a cinco tasks pequenas, com done_when e fontes suficientes, reversíveis e independentes. Começar com um executor; depois dois se a integração e recovery passarem. Uma task deve chegar a uma pausa humana real ou a um cenário de teste dessa pausa. A quantidade e a concorrência são propostas de escopo, não policy já aceita.

```text
fila pequena autorizada
  → execução serial registrada
  → resultado verificável e revisão
  → pausa humana + reinício + retomada sem duplicação
  → dois executores isolados
  → integração verificada
  → ampliação com base em utilidade e tempo humano
```

O sucesso seria: o humano deixa de iniciar cada conversa; nenhuma task é entregue duas vezes; a parada por humano preserva pergunta/evidência e permite outros trabalhos; restart recupera ou declara falha; retorno antigo é recusado; limites interrompem trabalho; resultados são reencontráveis e a integração passa pelos checks aplicáveis. Medir entregas aceitas, retrabalho, tempo humano e consumo com cobertura; horas de atividade não são unidade de sucesso.

[INFERÊNCIA] O pedido atual demonstra uma demanda por continuidade, paralelismo e espera humana que antes estava adiada. Ele justifica reavaliar esses gatilhos e desenhar o piloto. Não altera automaticamente a decisão vigente ou as dependências da task E1.

## Evidência e limites

[FATO] Verificação realizada em 11/10/2026: brief do hook; tools atuais do Core; listagem e leitura de tasks/decisão; busca e inspeção de código/migrations/specs no checkout com HEAD `c326b4f49963fe3380d0375b2d2983eddda9e119`; páginas oficiais abertas. A listagem de tasks usada para localizar o backlog foi limitada a 200 registros, seguida de leituras específicas. A memória serviu para localizar pesquisas antigas; a decisão, o backlog relevante e os mecanismos citados foram conferidos novamente.

[ABERTO] Não foi realizada auditoria do catálogo do banco via SQL, inventário de todos os processos das duas máquinas, execução de agentes, validação visual atual do Atlas, autenticação de executor externo ou ensaio noturno. A base implementada foi verificada por código e estado MCP; a experiência autônoma permanece uma proposta. Não houve alteração de código, schema, policy, AGENTS.md ou serviço, nem ativação de agendamento. Testes do MCP não foram executados porque a entrega é documental e não afirma prontidão de uma implementação nova.

## Rastreio

| Consequência | Destino |
|---|---|
| Entregar este diagnóstico | «Diagnosticar lacunas para agentes paralelos e execução autônoma» (4225f5e2) |
| Contrato de tentativa/resultado/review/aceite | Reuso da spec E1 e da task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), preservando gatilhos e aprovação de schema |
| Reavaliar portas adiadas à luz da demanda | Task existente «Reavaliar as portas adiadas do control plane» (f3ac3c35); sem ação nesta conversa: não alterar seus gatilhos ou assumir sua execução |
| Implementar supervisor, pausa durável, recuperação e piloto paralelo | sem ação: recomendação para próximo escopo; requer spec concreta e autorização, sem converter este diagnóstico em implementação |
| Acrescentar painel de execução ao Atlas | sem ação: depende do contrato operacional e de escopo de UI aprovado; reusar o domínio do Core |
| Hospedagem ou runtime persistente | sem ação: ainda não escolhido; custo e adoção dependem de proposta e decisão humana |
