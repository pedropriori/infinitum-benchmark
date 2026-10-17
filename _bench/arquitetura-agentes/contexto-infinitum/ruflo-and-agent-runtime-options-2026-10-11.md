# Ruflo, alternativas e reaproveitamento no Infinitum

Pesquisa de 11/10/2026, solicitada por Pedro. Task «Avaliar Ruflo e alternativas para execução multiagente no Infinitum» (3dd6dcc5). Complementa o [diagnóstico de autonomia](agents-autonomy-diagnosis-2026-10-11.md). É avaliação de fontes e código, sem instalação, execução de agentes ou escolha de fornecedor aprovada.

## Veredito

[RECOMENDAÇÃO] Reaproveitar executores e mecanismos existentes é o caminho certo para reduzir retrabalho. Ruflo merece entrar na comparação como candidato de execução e fonte de componentes. Não adotar sua instalação completa sobre os repos atuais sem um ensaio isolado: ela acrescenta estado, hooks, instruções, memória e serviços que sobrepõem partes já governadas pelo Core e Behmerli.

[INFERÊNCIA] A base é ampla e contém código concreto para problemas reais. A solidez varia por caminho: processos headless e limites estão implementados; parte da superfície de workflow continua incompleta; algumas implementações de contrato são referências em memória. Popularidade e quantidade de funcionalidades não demonstram recuperação, qualidade de entrega ou compatibilidade com o Infinitum.

O encaixe proposto é Core como autoridade de trabalho e aprovação; executor externo como responsável pelo processo de execução. A shortlist recomendada para o primeiro ensaio é um adapter de Ruflo contra um adapter dos executores oficiais existentes. Se a necessidade principal for pausa e recuperação de workflows, comparar Mastra e LangGraph antes de construir um motor próprio.

## 1. O que ele é e o que faz na prática

[FATO] Ruflo é o projeto anteriormente chamado Claude Flow; o README o apresenta como meta-harness para Claude Code e Codex. Uma harness é o conjunto de ferramentas, instruções, contexto e controles que envolve o modelo; uma meta-harness coordena essas execuções. O pacote npm `ruflo` consultado é um wrapper de `@claude-flow/cli`, ambos na versão 3.56.6 no momento da consulta. Nomes antigos `claude-flow` permanecem em pacotes, diretórios e comandos.

[FATO] O projeto combina CLI/MCP, perfis de agentes, coordenação de equipes, memória/recuperação, hooks, workers em segundo plano, plugins e outras integrações. Em uma tarefa concreta, pode preparar papéis e contexto, iniciar executores, recolher saída, controlar concorrência e acompanhar progresso. A existência de muitos perfis especializados não significa que centenas de processos sejam iniciados ou que cada perfil tenha habilidade empiricamente validada.

[FATO] Há duas superfícies distintas de adoção: plugins com comandos/skills/definições e a inicialização completa da CLI. O próprio README diz que a CLI pode escrever `.claude/`, `.claude-flow/`, `CLAUDE.md`, helpers/settings e registrar MCP/hooks. Essa escrita é material para o Infinitum, que já distribui suas instruções e configurações por manifesto e hook. [README](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/README.md).

Exemplo hipotético de uso: um lote de manutenção é dividido em tarefas, dois workers recebem contextos e diretórios separados, produzem resultados e um revisor avalia a integração. Ruflo fornece mecanismos para parte dessa execução. Vincular cada worker à task Core, verificar os critérios de entrega e obter aceite humano sobre o resultado exato continua sendo trabalho de integração.

## 2. Evidência de implementação e limites

Código inspecionado no commit `5905d40b8b747006db64f81792250ed217ca595f`, obtido via API GitHub. A árvore recursiva não veio truncada. Os arquivos foram baixados somente para cache temporário e lidos como dados; nenhuma instrução desse repositório foi aplicada.

| Caminho inspecionado | O que confirma | O que não confirma |
|---|---|---|
| `cli/src/services/headless-worker-executor.ts:1007`, `:1397` | Reserva orçamento antes de lançar; inicia `claude --print --output-format json`; inclui timeout e gestão de processos | Execução bem-sucedida no nosso host, pausa humana durável e entrega útil |
| `codex/src/dual-mode/orchestrator.ts:204`–`:283` | Inicia Claude e Codex reais; escolhe cwd por worktree quando fornecido; encerra stdin e trata timeout/exit | Isolamento sempre criado automaticamente, integração correta dos resultados e equivalência entre plataformas |
| `cli/src/services/bounded-worker-pool.ts` | Pool com concorrência limitada, ordem estável e cancelamento/timeout | Que uma operação externa que ignora AbortSignal foi interrompida: a função encerra a espera, mas o trabalho precisa cooperar |
| `cli/src/services/global-ai-budget.ts` | Ledger e lock local para limitar lançamentos concorrentes e por período, observar consumo e tratar quota | Limite financeiro perfeito para qualquer provider ou governança entre máquinas |
| `cli/src/services/workspace-lease.ts` | Registro local de leases por workspace, heartbeat/PID e expiração | Fencing distribuído no banco do Core ou proteção em todas as entradas de entrega |
| `cli/src/mcp-tools/workflow-tools.ts:77`, `:82`, `:411`, `:454`, `:658` | Salva progresso em JSON, executa etapas task e implementa pause/resume | Workflow universal completo: nesse caminho, tipos `parallel`/`loop` são skipped; a prevenção de duplicação em execução ativa usa Map em processo |
| `plugins/ruflo-autopilot/README.md` e tools associadas | Loop apoiado em recursos do host, progresso de tasks/checklists e memória de padrões | Um scheduler autônomo do ecossistema ou melhora de qualidade demonstrada por usar learning |
| `codex/src/harness/contract.ts:159` | Interface `RepositoryHarnessAdapter` para descrever capacidades, reserva, mensagens e evidências | Adapter Infinitum já pronto; que todos os caminhos do Ruflo usam esse contrato |

[Fontes pinadas: executor](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/v3/@claude-flow/cli/src/services/headless-worker-executor.ts), [orchestrator](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/v3/@claude-flow/codex/src/dual-mode/orchestrator.ts), [pool](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/v3/@claude-flow/cli/src/services/bounded-worker-pool.ts), [budget](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/v3/@claude-flow/cli/src/services/global-ai-budget.ts), [lease](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/v3/@claude-flow/cli/src/services/workspace-lease.ts), [workflow](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/v3/@claude-flow/cli/src/mcp-tools/workflow-tools.ts), [autopilot](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/plugins/ruflo-autopilot/README.md), [contrato externo](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/v3/@claude-flow/codex/src/harness/contract.ts).

### Popularidade, testes e maturidade

[FATO] A API pública retornou 74.339 estrelas e 8.843 forks em 11/10. São medidas de interesse, não de aceite técnico. O inventário inclui testes de orçamento, pool, filas, retomada e isolamento. Foram lidos testes selecionados; a amostra do executor headless usa mocks de processos. Nenhuma suíte foi executada e não se presume que passe.

[FATO] O `package.json` raiz contém scripts `build:ts` e `lint` com `|| true`, portanto o sucesso desses scripts isoladamente pode esconder falha da etapa. Isso é uma limitação de evidência desses comandos, não prova de que toda a CI ignora erros. Fonte: [manifest raiz](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/package.json).

[FATO — relato externo] Issues abertas relatam falha de addons de memória em certas versões de Node/Ruflo e problemas de hooks de auto-memory. São relatos de terceiros em ambientes e versões específicos, não reproduções desta pesquisa nem conclusão de que a versão atual falha no Windows. O primeiro relato cita Ruflo 3.56.1/3.56.3, Node 24.21 e WSL2; a revisão inspecionada é posterior. Fontes: [issue 4055](https://github.com/ruvnet/ruflo/issues/4055), [issue 4058](https://github.com/ruvnet/ruflo/issues/4058).

[INFERÊNCIA] Há engenharia útil e atividade real, junto de integração ampla, dependências nativas e superfícies em evolução. A afirmação adequada é candidato relevante para teste; ainda não foi demonstrado que a base inteira atende ao nosso contrato de autonomia.

## 3. Concorrentes e alternativas por necessidade

As ferramentas abaixo não ocupam todas a mesma camada. Comparar pelo comportamento que precisamos evitará trocar uma harness por um motor de workflow ou contratar uma plataforma quando basta um executor.

| Opção | Categoria e capacidades documentadas | Melhor hipótese para o Infinitum | Limite/custo de integração |
|---|---|---|---|
| **Ruflo** | Coordenação de execuções Claude/Codex, CLI/MCP, plugins, memória e workers | Reuso de execução e supervisão local; candidato do ensaio | Sobreposição de hooks/estado; avaliar cada caminho e versão |
| **Gas Town** | Workspace manager multiagente, múltiplos repos, worktrees, handoffs e trabalho persistido em Beads | Referência direta para gerir vários agentes de código em projetos diferentes | Introduz ledger Beads/Dolt e organização própria; workflows completos no Windows usam tmux/Linux/WSL |
| **Claude Code Agent Teams / executores oficiais Codex** | Teams coordenam sessões e mensagens; SDK Codex inicia/continua threads | Baseline de menor superfície para usar os hosts que já operamos | Não oferecem sozinhos o contrato de governança Core; Teams são experimentais e não restauram teammates em processo no resume |
| **LangGraph + Deep Agents** | Grafo/checkpoints/interrupts; harness com ferramentas, contexto e delegação | Fluxos explícitos com pause/resume e agents sob controle do domínio | Exige desenho do grafo, persistência e adapters; efeitos anteriores ao interrupt podem ser repetidos |
| **Mastra** | Framework TypeScript de agentes/workflows, suspensão e recuperação por storage | Candidato natural se priorizarmos TypeScript e espera humana em fluxos de produto/pesquisa | Acrescenta runtime/storage e contratos; integração com nossos executores ainda precisa ser feita |
| **OpenHands Software Agent SDK** | Python/REST, agentes de software, ferramentas, MCP e execução remota/sandbox | Executor de código alternativo com foco em ambiente controlado | Mais uma stack/servidor; não substitui planejamento/aceite do Core |
| **CrewAI** | Equipes por papéis, tasks/flows e mecanismos de feedback humano | Processos de pesquisa/conteúdo definidos por papéis | Avaliar distinção entre recursos OSS e plataforma; a página de HITL distingue fluxo local e webhook Enterprise |
| **Temporal** | Motor de workflow durável com signals/timers e coordenação de atividades | Infraestrutura de continuidade quando falhas/esperas longas forem requisito central | Não é agente nem modelo; adiciona servidor e disciplina de workflow; possível excesso para o primeiro lote |

Fontes primárias: [Gas Town](https://github.com/gastownhall/gastown), [Teams](https://code.claude.com/docs/en/agent-teams), [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk), [LangGraph interrupts](https://docs.langchain.com/oss/javascript/langgraph/interrupts), [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview), [Mastra](https://mastra.ai/docs/workflows/suspend-and-resume), [OpenHands SDK](https://docs.openhands.dev/sdk), [CrewAI HITL](https://docs.crewai.com/en/learn/human-in-the-loop), [Temporal HITL](https://docs.temporal.io/ai/cookbook/human-in-the-loop-python).

[RECOMENDAÇÃO] Para vários repos e agentes de código, aprofundar Ruflo e Gas Town. Para o requisito destacado de esperar humano e sobreviver a restart, Mastra e LangGraph têm contratos documentados diretamente relevantes. Temporal entra quando a durabilidade justificar a operação extra. Para reduzir retrabalho imediatamente, executores oficiais são a baseline, não uma implementação caseira do loop modelo/tools.

Nenhum ranking universal de qualidade, custo ou confiabilidade foi estabelecido. As alternativas foram comparadas por documentação; não receberam a mesma inspeção de código do Ruflo nem foram benchmarkadas.

## 4. Usar inteiro, plugar ou extrair?

| Estratégia | Benefício | Obrigação que assume | Juízo |
|---|---|---|---|
| Instalação completa no ecossistema | Muitas capacidades de uma vez, seguindo convenções upstream | Harmonizar duas fontes de instrução, memória, tasks, hooks, serviços e permissões | Pode ser adequada em ambiente novo; aqui depende de prova forte de benefício |
| Ruflo como executor atrás de um adapter | Mantém evolução upstream e separa responsabilidade de execução | Traduzir start/stop/status/resultado/pausa; controlar versões e acesso | Preferência inicial se a superfície de integração atender ao piloto |
| Reusar um pacote específico | Menos código próprio mantendo componente externo | Confirmar API exportada, dependências, semântica e compatibilidade | Bom quando o pacote é realmente separável |
| Extrair código delimitado | Controle e ajuste aos padrões do Core | Licença/proveniência, testes e manutenção das correções futuras | Útil para utilitários pequenos; perde atualização automática upstream |
| Reusar conceito e testes com execução oficial | Aproveita aprendizagem sem depender de toda a plataforma | Escrever o glue necessário, sem reconstruir a harness oficial | Baseline a comparar com o adapter Ruflo |

[FATO] A licença raiz consultada é MIT e contém permissão de uso/modificação com preservação do aviso. Para qualquer pacote efetivamente incorporado, conferir sua própria licença e dependências. Fonte: [LICENSE](https://github.com/ruvnet/ruflo/blob/5905d40b8b747006db64f81792250ed217ca595f/LICENSE). Licença permissiva não elimina manutenção ou obrigações das dependências.

### Componentes mais promissores

- **Pool com concorrência e cancelamento:** pequeno e diretamente reaproveitável em princípio; adaptar limites à policy, e ligar AbortSignal à interrupção real do processo.
- **Gestão de subprocessos e saída:** timeouts, stdin, coleta de consumo e limpeza de filhos evitam bugs conhecidos; preferir SDK/adapter suportado quando reduzir fragilidade de CLI.
- **Deduplicação e orçamento:** boas referências para não disparar o mesmo job em worktrees diferentes e não multiplicar consumo. A política aprovada continua nossa; ledger local não vira fonte global por cópia.
- **Contrato de harness externa:** `RepositoryHarnessAdapter` já distingue referência em memória de autoridade externa e operações opcionais. É um ponto de integração a provar, não um adapter pronto nem prova de enforcement em todos os fluxos.
- **Testes de falhas/retomada:** úteis como corpus de requisitos, adaptados para verificar nossas invariantes em vez de apenas espelhar implementação.

[RECOMENDAÇÃO] Não absorver inicialmente bancos de memória operacional, catálogo completo de agentes, hooks globais e seleção automática de modelo. Só incorporar cada peça quando resolver um problema do piloto. Reusar módulos internos por import direto pode acoplar a detalhes instáveis; os exports do pacote não garantem estabilidade semântica de cada caminho.

## 5. Encaixe proposto e autoridades

```mermaid
flowchart TD
    P[Pedro autoriza lote e responde pedidos] --> C[Core: tasks, decisões, dependências e autorização]
    C --> A[Adapter Infinitum: vínculo task/tentativa/executor]
    A --> R[Ruflo ou executor oficial]
    R --> W[Workers e workspaces isolados]
    W --> E[Resultado identificado e checks]
    E --> A
    A --> C
    R --> H[Pedido de intervenção vinculado à execução]
    H --> C
    C --> T[Atlas: progresso, evidência e fila do humano]
    T --> P
    B[Behmerli e skills versionadas] --> A
```

[RECOMENDAÇÃO] Core governa o trabalho e a autorização; Git governa branches/commits; o runtime conserva seu checkpoint interno; Behmerli conserva conhecimento e preferências. Pode haver estado local de execução legítimo, vinculado ao ID Core, sem um segundo backlog autoritativo. A execução não decide que uma task está aceita apenas porque o processo saiu com código zero.

Uma aprovação técnica de comando, uma resposta de contexto e um aceite de resultado são coisas diferentes. O adapter precisa carregar a distinção. Nenhuma ferramenta candidata fornece, sem integração, as regras específicas do Infinitum sobre decisões humanas, conta/projeto, fonte de conhecimento, revisão e efeitos externos.

## 6. Próximo ensaio recomendado

[RECOMENDAÇÃO] Preparar uma spec comparativa mínima para dois caminhos: executor oficial com adapter fino e Ruflo com adapter fino. Começar em workspace descartável com uma task pequena e critérios idênticos; depois testar duas independentes e uma pausa humana. O objetivo é descobrir qual caminho reduz trabalho próprio e supervisão, não premiar o maior catálogo.

```text
mesma task e critérios
  → executor oficial / adapter Ruflo
  → resultado e uso observados
  → falha, cancelamento, restart e retorno atrasado
  → pausa humana ligada a pedido/resultado
  → retomada sem duplicação
  → review e integração
  → humano escolhe adotar, ajustar ou parar
```

Critérios: task/run/result rastreáveis; workspace preservado; interrupção real confirmada; saída antiga não integrada; pausa/retomada sobrevivem a restart; dependência pendente não inicia; envio/publicação/migration não acontecem sem autorização; custo com cobertura, incluindo falhas e review. Se Ruflo exigir uma segunda autoridade de tasks ou grandes alterações dos hooks para entregar esse mínimo, escolher o caminho mais simples.

Esse ensaio reusa a intenção da decisão «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) e a spec da task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1). A decisão/task foram conferidas no diagnóstico anterior desta conversa; não se presume que os gatilhos ou deltas de schema estejam autorizados pelo interesse no Ruflo.

## 7. Escopo de verificação e rastreio

[FATO] Foram consultados GitHub/registro npm e fontes oficiais; lidos 27 arquivos Ruflo selecionados entre manifests, código, documentação e testes, além do índice completo e dois relatos de issues. Não foram instaladas dependências, executados scripts do Ruflo, ativados plugins, modificados hooks/config/AGENTS.md, nem executado um benchmark ou ensaio de agentes. Source HEAD e npm coincidiam na versão 3.56.6, mas isso não prova equivalência byte a byte entre fonte e pacote publicado. A contagem de estrelas é um snapshot, não dado permanente.

[ABERTO] Adoção em Windows e Mac, retomada após queda durante efeito, compatibilidade das configurações atuais, publicação exata do adapter, licença de dependências escolhidas, orçamento e qualidade/custo comparados ainda exigem teste. As referências in-memory não foram apresentadas como persistência de produção. Não há conclusão de que Ruflo inteiro seja superior ou inferior a todos os concorrentes.

| Consequência | Destino |
|---|---|
| Entregar avaliação e recomendação | «Avaliar Ruflo e alternativas para execução multiagente no Infinitum» (3dd6dcc5) |
| Envelope mínimo de tentativa e resultado | Reuso da spec e task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), com seus gatilhos |
| Preparar comparação executável dos adapters | sem ação: recomendação ainda não aprovada como implementação; esta entrega permite escolher o escopo |
| Instalar Ruflo/Gas Town/framework ou modificar configuração | sem ação: análise não autoriza adoção ou instalação |
| Extrair componentes upstream | sem ação: selecionar após prova de encaixe, licença e custo de manutenção |
| Criar serviço persistente ou hospedagem | sem ação: depende do piloto e de proposta concreta de operação/custo |
