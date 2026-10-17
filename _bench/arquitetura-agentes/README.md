# Agentes no Infinitum — comece aqui

**Você precisa ler este guia e, depois, apenas as partes da comparação que mudam sua decisão.** Os capítulos, diagnósticos e propostas anteriores estão reunidos abaixo como apoio. Eles não formam uma fila de leitura obrigatória.

**A pergunta central:** como transformar os recursos que você já tem numa operação que entrega trabalho útil, mantém contexto e permite trocar de ferramenta sem perder o conhecimento e o controle?

**Prefere explorar visualmente?** O [navegador da pesquisa](navegador/README.md) oferece mapa clicável das responsabilidades, comparação por capacidade, critérios de autonomia e qualidade e leitor integral com busca. É uma interface derivada destes documentos.

Organização de 17/10/2026 · «Consolidar pesquisas de agentes e orientar leitura no Benchmark» (d48d970c). A sessão anterior consultada foi `43b9bc05`, da conversa Codex `01a14a8d`. Este guia organiza as conclusões dos documentos; não refaz a pesquisa externa nem confirma novamente preços, versões ou implantação.

## 1. O que a pesquisa diz, em linguagem direta

**[INFERÊNCIA editorial]** Os estudos convergem para aproveitar o que já existe, demonstrar uma entrega completa e acrescentar componentes quando aparecer um gargalo concreto. A pesquisa produziu uma arquitetura e candidatos; a superioridade deles no seu trabalho ainda não foi demonstrada por benchmark.

| Parte da operação | Para que serve | Direção recomendada no estudo mais recente |
|---|---|---|
| Core | Saber qual é o trabalho, suas restrições e decisões | Aproveitar a base; completar evidência e aceite conforme a necessidade |
| Behmerli e skills | Guardar conhecimento, fontes, procedimentos e preferências | Preservar a fonte principal e selecionar contexto para cada pedido |
| Executor | Trabalhar com modelo, arquivos e ferramentas | Começar pelo Codex disponível; comparar Claude no mesmo trabalho |
| Busca e memória | Encontrar material e recuperar experiências relevantes | Distinguir falha de busca de falha de memória; Hindsight é candidato a teste |
| Coordenação e retomada | Ordenar etapas e continuar após interrupções | Começar assistido; avaliar framework ou motor durável quando essa necessidade existir |
| Revisão e aceite | Verificar se a versão entregue realmente serve | Critério por tipo de trabalho, artefato identificável e leitura real |

Fonte: [Comparação e escolha, seções 1, 7–10](comparacao/comparacao-arquitetura-agentes.md). São recomendações do estudo, não adoções já decididas.

```mermaid
flowchart LR
    P[Pedido e critério de pronto] --> C[Core: trabalho e restrições]
    K[Behmerli: fontes e procedimentos] --> X[Contexto pertinente]
    C --> X
    X --> E[Executor e ferramentas]
    E --> A[Entrega identificada]
    A --> R[Revisão e aceite]
    R --> C
```

As caixas descrevem responsabilidades. Não exigem seis serviços, uma equipe permanente de agentes ou a implementação integral do diagrama de referência.

## 2. Por onde ler — três movimentos

| Ordem | Abra | Leia procurando responder | Onde parar |
|---|---|---|---|
| **1. Entender a escolha** | [Comparação de arquitetura de agentes](comparacao/comparacao-arquitetura-agentes.md) | Seções **1 e 8**: o que aproveitar do Infinitum e quais peças estão sendo propostas? | Ao entender a composição; não precisa ler todas as ferramentas |
| **2. Entender os limites** | [Comparação](comparacao/comparacao-arquitetura-agentes.md) e [base de evidências](comparacao/base-evidencias-agentes.md) | Seções **9 e 10** da comparação e abertura da base: o que foi inspecionado, o que é proposta e o que falta medir? | Quando conseguir distinguir pesquisa de funcionamento comprovado |
| **3. Aprofundar a dúvida que restou** | Tabela temática da seção 5 deste guia | Qual alternativa resolve o problema que realmente apareceu? | Depois de responder essa dúvida; não abrir o restante por obrigação |

**O documento principal é a comparação de 17/10.** O índice `fundamentos/00-leia-primeiro.md` é o índice do estudo original, preservado como referência; ele não é uma segunda porta de entrada concorrente com este guia.

## 3. Que decisão você está tentando tomar?

**[RECOMENDAÇÃO editorial]** Separe a direção do sistema da escolha de cada componente. Você consegue avaliar a direção agora sem decidir simultaneamente memória, framework, GPU, hospedagem e modelo de todas as áreas.

| Escolha | O que o material permite avaliar | O que ainda falta para escolher com segurança |
|---|---|---|
| Aproveitar Core e Behmerli e conectar execução substituível | Responsabilidades, alternativas e custo de reconstruir o que existe | Seu julgamento sobre a utilidade e o atrito dessa composição |
| Escolher o executor por domínio | Candidatos e critérios comparáveis | Entregas sobre as mesmas entradas, com revisão e esforço humano registrados |
| Adicionar memória especializada | Diferença entre documentos, busca, contexto e experiências | Erro de recuperação observado e teste em português com correções e ausência de resposta |
| Automatizar execução persistente | Opções de retomada, frameworks e motores | Uma rotina que precise disso, ensaio de interrupção e tratamento de efeitos repetidos |
| Investir em hardware ou serviço remoto | Tipos de custo e disponibilidade | Medição da carga e necessidade de trabalhar com o PC desligado |

**[ABERTO]** Ainda falta demonstrar qual combinação produz melhores entregas para você. O acervo não estabelece um vencedor universal nem mede o retorno financeiro de automatizar cada área. Fontes e critérios: [comparação, seções 7 e 10](comparacao/comparacao-arquitetura-agentes.md).

## 4. Por que havia tantos documentos — e como interpretar as diferenças

**[FATO do inventário]** A pasta do Codex tinha **55 arquivos, correspondentes a 32 conteúdos únicos**: os 14 capítulos e nove arquivos de fontes apareciam em duas cópias idênticas. Do Core vieram **19 documentos relacionados**. O acervo contém agora 51 arquivos de conteúdo únicos, este guia, um manifesto técnico e um ZIP de preservação. Volume preservado não significa volume que você precisa ler.

| Conjunto | Pergunta que respondeu | Como usar hoje |
|---|---|---|
| Pesquisas de 01–03/10 | Como o Core poderia coordenar agentes, evidência e modelos? | Histórico arquitetural e propostas técnicas; consultar quando essa dúvida surgir |
| Pesquisas de 06–12/10 | Onde se gasta contexto, o que falta para autonomia e que componentes reaproveitar? | Fundamento dos candidatos e das hipóteses de melhoria |
| Diagnósticos e auditoria de 12–13/10 | O que estava implementado, limitado ou sem comprovação? | Ler a auditoria junto dos diagnósticos; ela corrige generalizações |
| Estudo independente de 17/10 | Como desenhar uma operação de agentes para suas áreas? | Explicação por tema, fontes e arquitetura de referência |
| Revisão intermediária de 17/10 | Como explicar contexto e especialização pelo exemplo de newsletter/copywriter? | Exemplo auxiliar; a retomada registra que houve desvio de escopo |
| Comparação final de 17/10 | Quais alternativas escolher e como elas se encaixam no Infinitum? | **Leitura principal para a decisão atual**, com inspeção local pontual |

Três diferenças precisam ficar explícitas:

- **Newsletter não define a arquitetura.** A matriz original a sugeria como piloto. A [retomada após a revisão](historico/retomada-apos-revisao.md) registra sua correção para atender várias áreas; a comparação final retoma esse escopo. O contrato do copywriter permanece como exemplo, sem virar prioridade aprovada.
- **Hermes, Hindsight e Codex respondem a necessidades diferentes.** A pesquisa de 11/10 destacava Hermes como ensaio de assistente completo e Hindsight como memória independente. A comparação de 17/10 recomenda começar pela execução oficial disponível. Isso não constitui benchmark que prove a inferioridade dos demais.
- **Há três níveis de comparação com o Infinitum.** O estudo independente não auditou a implementação; a revisão intermediária também não; a comparação final fez inspeção pontual. Nenhuma dessas frases significa auditoria integral da produção. A auditoria de 13/10 tem seu próprio escopo e corte temporal.

Preços, versões, licenças, modelos e números operacionais mantêm a data do documento que os registrou. Não use uma estimativa de 12/10 ou um handbook de 01/10 como cotação, limite contratado ou configuração atual.

## 5. Abra só o tema que precisa aprofundar

| Sua dúvida | Melhor entrada | Apoio quando necessário |
|---|---|---|
| Como o sistema todo se conecta? | [Comparação, seções 1 e 8](comparacao/comparacao-arquitetura-agentes.md) | [Arquitetura independente, com diagrama e contratos](fundamentos/08-arquitetura-de-referencia.md) |
| Memória, busca e contexto são a mesma coisa? | [Memória e contexto](fundamentos/03-memoria-e-contexto.md) | [Reuso de sistemas abertos](contexto-infinitum/open-agent-systems-reuse-2026-10-11.md) |
| O que deve ficar no banco e o que fica em arquivo? | [Decisões, arquivos e armazenamento](fundamentos/04-decisoes-arquivos-e-armazenamento.md) | [Comparação, seção 6](comparacao/comparacao-arquitetura-agentes.md) |
| Um agente, vários agentes ou workflow? | [Execução e múltiplos agentes](fundamentos/05-execucao-e-multiplos-agentes.md) | [Ruflo e alternativas](contexto-infinitum/ruflo-and-agent-runtime-options-2026-10-11.md) |
| Qual modelo, assinatura ou API? | [Modelos, acesso e portabilidade](fundamentos/06-modelos-acesso-e-portabilidade.md) | [Comparação, seção 5](comparacao/comparacao-arquitetura-agentes.md); condições a reconferir antes de uso/contratação |
| Preciso de RAM, GPU ou servidor? | [Hardware, eficiência e custos](fundamentos/07-hardware-eficiencia-e-custos.md) | [Estimativa de memória e agentes](contexto-infinitum/memory-agents-cost-estimate-2026-10-12.md), como simulação datada |
| Como aplicar nas minhas áreas? | [Workflows por área](fundamentos/09-workflows-para-suas-areas.md) | [Comparação, seção 10: seis casos de avaliação](comparacao/comparacao-arquitetura-agentes.md) |
| O que n8n, Dify, Hermes ou OpenClaw resolveriam? | [Comparação, seção 6.2](comparacao/comparacao-arquitetura-agentes.md) | [Notas focais sobre plataformas](comparacao/plataformas.md), como apoio de pesquisa |
| O que estava faltando no Infinitum? | [Auditoria independente de 13/10](contexto-infinitum/auditoria-independente-ecossistema-2026-10-13.md) | [Segundo cérebro](contexto-infinitum/diagnostico-segundo-cerebro-2026-10-12.md) e [ecossistema/Core](contexto-infinitum/diagnostico-ecossistema-core-2026-10-13.md) |
| Como avaliar uma escolha sem pesquisar para sempre? | [Comparação, seção 10](comparacao/comparacao-arquitetura-agentes.md) | [Avaliação e evolução](fundamentos/10-avaliacao-e-plano-de-evolucao.md) |
| De onde vieram as afirmações? | [Base de evidências da comparação](comparacao/base-evidencias-agentes.md) | [Leitura crítica das fontes originais](fundamentos/fontes/05-leitura-critica.md) |

## 6. Catálogo de referência — leitura opcional

### Estudo independente de 17/10

O [índice dos fundamentos](fundamentos/00-leia-primeiro.md) dá acesso aos 14 capítulos e aos arquivos de fontes. Para avaliar o método, abra [escopo](fundamentos/01-metodo-e-escopo.md), [fundamentos e evidências](fundamentos/02-fundamentos-e-evidencias.md) ou [registro da pesquisa](fundamentos/13-registro-da-pesquisa.md). O [roteiro de confronto](fundamentos/11-roteiro-para-comparar-seu-sistema.md) e a [matriz original](fundamentos/12-matriz-de-escolha.md) pertencem àquela etapa; a comparação final acrescenta escolhas e inspeção pontual posteriores.

Os JSON de fontes e de inspeção são registros para consulta e verificação, não documentos que você precisa ler em sequência.

### Pesquisas e propostas vindas do Core

| Documento | Utilidade específica |
|---|---|
| [Diagnóstico de autonomia — 11/10](contexto-infinitum/agents-autonomy-diagnosis-2026-10-11.md) | Diferença entre paralelismo assistido, controle e execução autônoma |
| [Ruflo e alternativas — 11/10](contexto-infinitum/ruflo-and-agent-runtime-options-2026-10-11.md) | Avaliação documental e de código de um candidato de execução |
| [Reuso de sistemas abertos — 11/10](contexto-infinitum/open-agent-systems-reuse-2026-10-11.md) | Panorama por capacidade: assistentes, memória, aprendizado e workflows |
| [Proposta de segundo cérebro e equipes — 11/10](contexto-infinitum/research-memory-pilot-spec-2026-10-11.md) | Jornadas pessoal e Mantic, com propostas de ensaio |
| [Estimativa de custo — 12/10](contexto-infinitum/memory-agents-cost-estimate-2026-10-12.md) | Hipóteses de volume e conta ilustrativa para operação pessoal |
| [Prompt de segunda opinião — 12/10](contexto-infinitum/claude-memory-agents-review-prompt-2026-10-12.md) | Instrumento para revisão; não contém o resultado dessa consulta |
| [Diagnóstico do segundo cérebro — 12/10](contexto-infinitum/diagnostico-segundo-cerebro-2026-10-12.md) | Recuperação, uso, preservação e atrito operacional |
| [Diagnóstico do ecossistema/Core — 13/10](contexto-infinitum/diagnostico-ecossistema-core-2026-10-13.md) | Jornadas, coordenação e valor de ponta a ponta |
| [Auditoria independente — 13/10](contexto-infinitum/auditoria-independente-ecossistema-2026-10-13.md) | Contraevidência, correções e limites dos dois diagnósticos |
| [Prompt da auditoria — 13/10](contexto-infinitum/prompt-auditoria-ecossistema-2026-10-13.md) | Perguntas e método usados para orientar aquela auditoria |
| [Dados de contexto e custo — 06/10](contexto-infinitum/otimizacao-custo-qualidade-dados-2026-10-06.md) | Medições históricas que originaram a análise seguinte |
| [Análise de desperdício — 06/10](contexto-infinitum/analise-desperdicio-contexto-custo-2026-10-06.md) | Distinção entre medição, estimativa e propostas de redução |
| [Consolidação do control plane — 03/10](contexto-infinitum/ARQUITETURA-control-plane.md) | Reconciliação histórica de achados, propostas e decisões |
| [Revisão do control plane, fase 1 — 01/10](contexto-infinitum/core-control-plane-architecture-review-2026-10-01.md) | Investigação arquitetural do Core naquele corte de código |
| [Aprofundamento, fase 2 — 01/10](contexto-infinitum/ecosystem-control-plane-deep-dive-phase-2-2026-10-01.md) | Coordenação no ecossistema, responsabilidades e interfaces |
| [Plano do control plane — 01/10](contexto-infinitum/control-plane-execution-plan-2026-10-01.md) | Planejamento datado, com registro posterior de adiamento |
| [Spec E1: tentativa, resultado e aceite](contexto-infinitum/control-plane-run-evidence-spec-v0.1.md) | Proposta de contrato; existência do texto não comprova implementação |
| [Specs E2–E9](contexto-infinitum/control-plane-follow-on-specs-v0.1.md) | Expansões propostas, condicionais e sem ordem de execução vigente aqui |
| [Model Router Handbook — 01/10](contexto-infinitum/model-router-handbook-v1-2026-10-01.md) | Consulta extensa e histórica; não usar como início de leitura nem política atual |

### Revisões intermediárias e preservação

- [Retomada da pesquisa original](historico/retomada-pesquisa-original.md) e [retomada após a revisão](historico/retomada-apos-revisao.md): proveniência e correções de rumo.
- [Revisão explicativa da arquitetura](historico/revisao-arquitetura-agentes.md) e [contrato do copywriter](historico/contrato-copywriter.md): exemplos auxiliares, sem representar arquitetura aprovada ou agente instalado.
- [Pacote ZIP original](historico/arquitetura-agentes-2026-10-17.zip): exportação recebida, preservada como estava.
- [Originais antes da organização](historico/originais-antes-da-organizacao.zip): cópia exata dos 74 arquivos de entrada, inclusive as duplicatas e o ZIP recebido.
- [Inventário técnico de origem → destino](acervo.json): caminhos, deduplicação e hashes antes/depois. As mudanças nos textos importados se limitam aos destinos dos links locais.

## 7. Onde cada coisa ficou

```text
arquitetura-agentes/
├── README.md              ← única entrada para a leitura
├── comparacao/            ← recomendação mais recente e suas evidências
├── fundamentos/           ← estudo independente e fontes, sem cópia duplicada
├── contexto-infinitum/    ← 19 pesquisas, diagnósticos e propostas do Core
├── historico/             ← retomadas, exemplos intermediários e originais
└── acervo.json            ← inventário verificável da transferência
```

Os caminhos anteriores do Core mantêm encaminhamentos. Documentos operacionais sem relação direta com esta pesquisa — verificações de hook, migrações do vault, UI do Atlas e registros de implementação — continuam no Core. Foram preservados os vínculos dos estudos com esses documentos e com o código que citam.

Os 55 arquivos originais do Codex permanecem na pasta de origem, acompanhados de um novo README que leva a este guia. O acervo organizado e a orientação de leitura são mantidos aqui no Benchmark.

**Limite dos links históricos:** três citações da pesquisa de fase 2 de 01/10 apontam para `ventures/infinitum-creator/pyproject.toml` e `creator/interfaces/cli.py`, caminhos que já não existem. Foram mantidas como referências ao código daquela época; apontá-las para arquivos atuais do Mantic poderia atribuir a eles uma evidência que não foi produzida sobre essa versão. Os demais destinos locais foram conferidos nesta organização; linhas de código e âncoras históricas não foram reauditadas.

**Próxima ação de leitura:** abra a [seção 1 da comparação](comparacao/comparacao-arquitetura-agentes.md#1-escolhas-por-camada) e avalie somente se a composição proposta faz sentido para o que você quer produzir.
