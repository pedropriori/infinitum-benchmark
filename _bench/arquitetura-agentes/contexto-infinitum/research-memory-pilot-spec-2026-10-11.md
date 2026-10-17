# Segundo cérebro e equipes de agentes: direção e primeira entrega do Infinitum

Proposta de 11/10/2026, preparada na task «Especificar piloto de research, memória e melhoria por componentes» (ef5bdaca). Responde ao acordo de Pedro sobre reutilizar capacidades prontas e ao pedido de captura, swipe/wiki, agentes especializados, orquestração e autoaprimoramento. É uma spec de planejamento; os ensaios abaixo ainda não foram executados.

## Direção ampliada pelo Pedro

[FATO — requisito] Pedro descreveu nesta conversa um sistema que guarda e recupera dados valiosos, funciona como segundo cérebro, melhora com uso e curadoria, automatiza processos, coordena especialistas e atua como agente pessoal de organização da vida, rotina e tarefas. Autorizou a direção de reutilizar ferramentas que funcionem e aumentem eficiência; há trabalho real no backlog para avaliá-las. A primeira fatia de research abaixo é parte desse sistema, não sua definição completa.

[RECOMENDAÇÃO] Organizar a construção como **uma base comum com duas jornadas consumidoras: agente pessoal e equipe de produção do Creator/Mantic**. Uma jornada é um percurso completo de uso, por exemplo receber pendências e preparar o plano do dia. Preservar processos e fontes existentes, acrescentando componentes reutilizados e contratos somente onde houver lacuna demonstrada.

| Capacidade comum | Comportamento necessário | Evidência de funcionamento |
|---|---|---|
| Conhecimento preservado | Original, análise curada e referências estáveis para texto/imagem/áudio/vídeo | O humano e outra execução abrem a fonte e reencontram condições/limites |
| Memória e contexto | Recupera conhecimento, preferências e experiência pertinentes; consulta estado atual na autoridade própria | Corrige informação antiga, distingue projetos e explica origem |
| Execução de processos | Etapas, dependências, espera humana, tools, orçamento e resultados identificados | Trabalho termina, falha explicitamente ou retoma de modo verificável |
| Especialização e cooperação | Cada papel tem procedimento, fontes, tools, saída e critério de aceite | A entrega de um é uma entrada utilizável pelo seguinte |
| Melhoria contínua | Experiências e dados curados produzem candidatos versionados | A nova versão melhora em casos independentes e mantém a anterior recuperável |

Separar três fontes de memória: **conhecimento** (o que uma fonte ensina), **experiência** (o que aconteceu numa execução e qual correção foi feita) e **estado atual** (o que está pendente/agendado/decidido). Um resumo antigo de conversa não substitui a consulta de uma task atual; uma preferência não vira ensinamento universal; um índice derivado não substitui os originais.

```mermaid
flowchart TD
    K[Fontes, acervo e dados curados] --> M[Recuperação e contexto pertinentes]
    X[Experiências e correções] --> M
    C[Core: trabalho, dependências e decisões] --> O[Execução e coordenação]
    M --> O
    O --> P[Agente pessoal: rotina, tarefas e revisão]
    O --> T[Creator/Mantic: equipe de especialistas]
    P --> R[Resultados e feedback]
    T --> R
    R --> X
    R --> E[Avaliar candidato de memória, procedimento ou código]
    E --> A[Promover versão no escopo autorizado]
    A --> M
    A --> O
```

### Jornada do agente pessoal

[RECOMENDAÇÃO] Primeira entrega: preparar um plano do dia a partir das tarefas reais, prazos, dependências e preferências, apontar conflitos e próximas ações, receber correções e facilitar a revisão no fim do dia. O passo seguinte é executar uma ação interna delimitada, por exemplo triar uma anotação autorizada e registrar o resultado. Consulta, planejamento e execução têm contratos distintos; um agendamento precisa de hora, fuso e mecanismo reais.

O agente pessoal deve explicar o que priorizou, distinguir compromisso de sugestão e recuperar as razões de escolhas anteriores. Conteúdo pessoal permanece no contexto pessoal; produto/empresa só recebem referências necessárias. Integração com calendário ou mensagens depende do conector e da autorização do efeito. Um dashboard ou chat com memória, sozinho, não demonstra que a rotina foi operada.

### Jornada da equipe Creator/Mantic

[RECOMENDAÇÃO] Usar a cadeia descrita por Pedro como consumidor da mesma base:

```text
garimpo de ofertas → avaliação de oferta → pesquisa de público
  → briefing de oferta/funil/copy → revisão e correção
  → copywriters → revisão da copy → direção de cena
  → pacote de copy + direção + assets → edição → revisão da peça
```

Cada passagem entrega uma versão com fontes, conclusões/hipóteses, lacunas e critério de aceite. O próximo especialista precisa validar se recebeu entrada suficiente; ausência de prova não deve virar certeza a cada passagem. Para oferta, distinguir dado observado de estimativa; para público, distinguir fala real de hipótese; para copy, sustentar promessas; para direção/edição, localizar assets e confirmar que a saída é tecnicamente executável.

O revisor devolve defeitos específicos e a evidência que falta. Iterações têm limite proposto de duas correções por etapa no primeiro ensaio; sem convergência, escalam com o motivo e material para decisão. “Iterar até ficar bom” significa critérios explícitos, não um loop aberto entre agentes concordando entre si. Publicação e compra de mídia são etapas externas separadas.

Primeiro trecho operacional recomendado para essa jornada: **uma oferta → avaliação → pesquisa de público → briefing revisado**. É suficientemente completo para testar passagens e retorno de revisão, com entrega útil antes de integrar geração audiovisual. Research de fontes e recuperação são capacidades internas desse trecho; a avaliação e o briefing precisam das rubricas do domínio, que ainda não foram auditadas nesta task.

### Escolha de componentes e ordem prática

[RECOMENDAÇÃO] Usar bibliotecas/serviços maduros como dependências quando o contrato encaixar; absorver módulos quando uma alteração delimitada justificar mantê-los; manter fork somente quando o ganho compensar acompanhar patches e releases. Reimplementar o mesmo mecanismo exige uma razão concreta, como incompatibilidade, licença, operação ou custo medido.

| Componente | Aplicação inicial recomendada | Condição para entrar no sistema |
|---|---|---|
| Hermes | Primeiro ensaio de host para o agente pessoal, usando memória/skills já oferecidas | Leitura do Core, fontes canônicas, ações delimitadas, uso/custo e compatibilidade verificados |
| Hindsight | Primeiro candidato para recuperação compartilhada de conhecimento/experiências | Português, fontes originais, correções, isolamento e custo total medidos |
| Mastra, comparado com Deep Agents/LangGraph | Primeiro candidato TS para um workflow de especialistas integrado ao produto | Passagens tipadas, branches de revisão, espera humana e resultados rastreáveis |
| GEPA | Otimizar um procedimento com falhas recorrentes e exemplos curados | Avaliador editorial útil e casos reservados, com limite de chamadas |
| Letta/OpenClaw | Referências ou componentes de consolidação/dreaming | Propostas com origem, conflito tratado, reversão e escopo de promoção |

Não é necessário instalar todas. Hermes pode antecipar o ensaio pessoal por entregar uma superfície pronta; a necessidade de testar o controle permanece. Para a equipe integrada ao produto, [Mastra](https://mastra.ai/docs/workflows/overview) documenta workflows, e [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview) documenta planejamento/delegação. Isso justifica a comparação, sem provar que esses mecanismos já interoperam com o Infinitum. [Hermes](https://hermes-agent.nousresearch.com/docs/user-guide/features/skills) documenta skills carregadas sob demanda e diretórios externos; compartilhar um diretório não garante sincronização, revisão ou os mesmos gates.

Ordem proposta: conferir os consumidores/contratos existentes e selecionar uma oferta real; definir entradas/saídas/régua; executar o trecho até briefing revisado com o host atual; comparar o componente que removeu o maior atrito; abrir o ensaio do agente pessoal com leitura e uma ação delimitada; depois testar retomada e ampliar o trabalho automático. A sequência é por dependência, não uma autorização para semanas de pesquisa antes de entregar. Reutilizar tasks existentes após verificar escopo e dependências, sem aumentar uma task para conter o sistema inteiro.

Autonomia cresce por tipo de efeito: recuperar e propor; executar operações internas explicitamente autorizadas; encadear etapas; operar em agenda; lidar com falhas/restart. Liberdade de texto no prompt não dá durabilidade nem autorização. O alvo é menos trabalho humano e menos retrabalho com qualidade útil; o número de agentes ativos é apenas uma medida operacional.

## Controle da capacidade de research

### Próximo ensaio recomendado: Hindsight local (12/10/2026)

[RECOMENDAÇÃO] Dado o interesse atual de Pedro no Hindsight, priorizar um teste desse componente com os executores atuais. Um serviço separado, acessível apenas por loopback, com banco/volume próprios e versão fixada antes de executar. Sua função no ensaio é memória derivada de referências; Core e Behmerli conservam suas autoridades. Usar o MCP por banco documentado ou um cliente direto para o ensaio; antes de alterar configuração do cliente, provar retenção/consulta por cliente de teste.

[FATO] A [instalação oficial](https://hindsight.vectorize.io/developer/installation) documenta Docker com PostgreSQL embarcado para desenvolvimento e necessidade de provedor LLM para extração/resolução. [MCP oficial](https://hindsight.vectorize.io/developer/mcp-server) oferece retenção/consulta por banco. MCP sem autenticação é o default documentado: limitar o acesso a loopback no ensaio, sem expor o serviço à rede. Um banco de memória distinto é escopo de consulta, não prova suficiente de isolamento entre contas.

[FATO local] `docker.exe` está disponível, mas a consulta `docker version` não encontrou o pipe `dockerDesktopLinuxEngine`. Não há daemon acessível nesse endpoint nesta checagem. Nenhum serviço foi iniciado, nenhuma imagem baixada e nenhuma credencial lida ou usada. A localização dos executáveis Python/Node também foi conferida; isso não demonstra compatibilidade dos pacotes.

Corpus candidato, ainda sujeito a conferência do conteúdo e da fidelidade: `wiki/conceitos/copywriting/Níveis de consciência do público (Schwartz).md`; `wiki/conceitos/copywriting/Entrar na conversa da mente do cliente (Collier).md`; e `wiki/frameworks/copywriting/Upside-Down Funnel/Upside-Down Funnel.md` com seu `original.md`, todos relativos ao Behmerli e encontrados no inventário local. São três assuntos concretos relacionados a um consumidor real de research/copy. Acrescentar fixtures sintéticas para correção temporal, informação ausente e escopo, sem inventar preferências pessoais. A presença do arquivo não prova aceite editorial ou fonte íntegra.

Protocolo: ler e fixar originais/versões → escrever doze perguntas e referências esperadas antes das respostas → responder com busca atual → reter o corpus candidato no Hindsight → aguardar conclusão da retenção → repetir recuperação/perguntas no mesmo modelo → conferir trechos originais → reiniciar serviço e repetir consultas → exportar e documentar o que pode ser reconstruído. Usar a régua editorial/holdout desta spec; respostas produzidas durante o teste não entram no corpus como se fossem novas fontes.

Primeiro medir `retain`/`recall`; acrescentar `reflect` em uma segunda comparação, para separar ganho de recuperação de raciocínio adicional. Reinício nesse ensaio testa persistência da memória e disponibilidade da consulta, sem provar durabilidade de uma equipe de agentes. Só depois de ganho observado, ligar a recuperação ao research e aos consumidores do produto.

Orçamento proposto para a rodada inicial: teto de US$ 5 em chamadas externas, com número de documentos/perguntas e rodadas fixos; não é estimativa de custo real nem autorização de gasto. Confirmar provedor/modelo/credencial autorizados por mecanismo de segredo antes de executar; contabilizar ingestão, reflexão e consultas. Se não houver custo observável, impor limite de chamadas e declarar cobertura faltante. A camada local também pode baixar modelos e consumir disco/RAM; fixar a variante de imagem após conferir embedding/reranker disponíveis.

Aceite: conclusões decisivas sustentadas por fonte, condições/exceções preservadas, correção temporal reconhecida, abstenção quando falta dado, ausência de acesso fora do escopo, memória recuperável após restart, exportação documentada e ganho de qualidade/tempo/contexto comparado ao controle. Uma interface bonita ou resposta convincente não satisfaz esses critérios.

[ABERTO] Falta tornar o daemon disponível, confirmar provedor/teto, conferir os três assuntos do corpus e fixar release/digest/configuração. Esses requisitos pertencem à execução, ainda não realizada. Preferir esta experiência curta a outra rodada ampla de comparação de ferramentas.

[RECOMENDAÇÃO] Construir o primeiro agente especializado de research em torno de uma entrega: **receber uma pergunta, reencontrar fontes preservadas, pesquisar lacunas relevantes e devolver material verificável que o consumidor consegue usar**. Começar assistido no host atual, reutilizando os procedimentos existentes. Em seguida, comparar uma memória especializada mantendo o restante igual. O critério de especialização é qualidade repetível na tarefa, não ter um nome ou uma personalidade no prompt.

Exemplo para swipe: “Quais referências do acervo sustentam um mecanismo de demonstração para esta oferta, onde isso aparece e em que condições seria aplicável?”. Exemplo para wiki: “O que essas fontes ensinam sobre engenharia de contexto, onde divergem e quais limites precisamos preservar?”. O research entrega evidência e interpretação; o especialista editorial correspondente prepara a peça final.

[RECOMENDAÇÃO] No controle de recuperação, memória é a primeira capacidade externa a comparar e research é seu consumidor. Na jornada pessoal, o host Hermes pode ser ensaiado antes; na jornada de oferta até briefing, as passagens entre especialistas são parte da primeira entrega. Consolidação e otimização usam as experiências desses fluxos. A comparação de recuperação abaixo mede uma capacidade e não substitui a validação das jornadas completas.

## Alternativas e escolha

| Caminho | Ganho | Compromisso e limite | Escolha |
|---|---|---|---|
| Experimentar assistente completo em escopo delimitado | Observar muitas capacidades rapidamente | Mudam host, memória e procedimentos juntos; difícil atribuir ganho e integrar governança | Hermes para ensaio pessoal; manter controle e conferir integração |
| Criar framework próprio abrangente | Controle das interfaces | Reconstrói capacidades antes de provar necessidade e transfere manutenção para nós | Não iniciar por esse caminho |
| Primeira entrega real + componentes substituíveis | Mede benefício em uma dor concreta e preserva consumidores atuais | Exige contratos pequenos e avaliação por etapa | Recomendado |

## Base verificada e limites

[FATO] Checkout do Core em `e4d6c355301ce1dc04ca2d717127e6c4802b379b`, conferido nesta conversa. [Triagem de capturas](../../../../infinitum-core/mcp/src/harness/captures.ts) oferece task, proposta de decisão, task existente ou arquivamento; não entrega por si só uma página wiki ou um item swipe. [Índice da wiki](../../../../infinitum-core/mcp/src/harness/wiki-index.ts) deriva navegação do frontmatter; esse código não demonstra busca semântica nem recuperação multimodal. Reservas de task/conversa existem em [owner.ts](../../../../infinitum-core/mcp/src/harness/owner.ts).

[FATO] Foram consultados os contratos locais das skills `infinitum-watch`, `infinitum-lens-copywriting` e `infinitum-lens-knowledge-extraction` disponíveis no cliente. Eles separam ingestão com fonte/evidência, leitura de persuasão e extração de conhecimento. Essa leitura não executa scripts, valida persistência no Creator nem prova equivalência entre instalação do cliente e fonte canônica. Antes de implementar, conferir fonte, manifesto e revisão do procedimento consumido.

[FATO] No Core, «Dia 14 — teste do §14 gravado como decisão» (af16ac3b), «Criar a migration 007 do fluxo de tasks: dependências, available_at e liberação» (72386b20), «Atualizar tasks no checkpoint (task_updates) e avisar no hook quando faltar» (ebdd1171), «Criar a tool need_human e a seção de pendências humanas no topo do brief» (6ed148d9) e «Criar triage_capture no MCP: destino e consumo da captura numa transação» (cc317b46) constam como concluídas. «Exigir evidência verificável no done: commit que existe» (606d1bb1) permanece aberta. São leituras de estado atual e outcomes anteriores; os testes relatados nos outcomes não foram repetidos nesta conversa.

[FATO] «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) está decidida. «Reaproveitar componentes abertos por capacidade antes de adotar uma base integral» (0c7c6835) permanece proposta no Core. O acordo no chat dá direção ao planejamento, sem equivaler a adoção ou atualização automática de seu status.

[ABERTO] Os contratos atuais e a persistência de Creator/Mantic não foram auditados nesta sessão. “Mantic” é um consumidor indicado por Pedro; sua correspondência com projeto, API e dados precisa ser estabelecida antes de integrar. Não presumir que seja renomeação, nova venture ou outro nome do Creator. Isso não impede definir a saída research em Markdown com referências.

## Fluxo e autoridades

```mermaid
flowchart TD
    P[Pergunta e finalidade: swipe ou wiki] --> C[Captura e original preservado]
    C --> R[Recuperar fontes e trechos relevantes]
    R --> A[Agente research: responder e investigar lacunas]
    A --> V[Revisão: suporte, completude e utilidade]
    V --> S[Especialista de swipe ou de conhecimento]
    S --> H[Entrega revisável e aceite humano]
    H --> L[Experiência: erro, correção e resultado]
    L --> D[Consolidação: proposta de memória ou procedimento]
    D --> E[Comparar em casos reservados]
    E --> H
```

[RECOMENDAÇÃO] Core mantém trabalho, perguntas, decisões e ponteiros de evidência. Behmerli mantém conhecimento/procedimentos e fontes conforme seu contrato. O produto mantém seus itens e análises; bytes seguem o destino já definido pelo contrato proprietário. Um índice externo é reconstruível e subordinado às fontes. A fundação não passa a ler tabelas de venture nem recebe uma biblioteca de conteúdo duplicada.

Uma fonte pode servir à wiki e ao swipe, com leituras diferentes apontando para o mesmo original. “O que ensina” e “como persuade” não são versões concorrentes da mesma análise. Preservar também imagem, composição e sequência quando essenciais à referência; transcrição não comprova fidelidade visual.

## Primeira fatia: research assistido e recuperação

**Problema:** uma captura ou síntese só agrega quando conseguimos reencontrar o original, recuperar suas condições e usá-lo em uma entrega. Falta evidência comparável para escolher memória e especialização.

**Comportamento proposto:** sobre um corpus pequeno já preservado, executar perguntas reais com o fluxo atual; fixar respostas, fontes, falhas e consumo. Só depois repetir o mesmo protocolo com Hindsight como candidato de memória. Um corpus é um conjunto delimitado de fontes usadas no ensaio, por exemplo seis referências existentes com originais e versões identificados.

**Muda na primeira execução assistida:** produz um pacote research e avaliação no destino autorizado para a task de execução; utiliza recuperação e procedimentos atuais. Esta spec não cria agente instalado ou skill nova. Antes da execução, selecionar os itens concretos, registrar a task e confirmar seu destino e escopo de escrita.

**Compatibilidade:** manter tasks/sessões/checkpoints existentes; identificar a versão da entrega por commit ou digest. O registro assistido não simula uma entidade `agent_run` implementada. Não alterar APIs de ingestão ou frontmatter para servir ao ensaio.

### Entrada e saída do agente

| Entrada obrigatória | Função |
|---|---|
| Pergunta, finalidade e critério de entrega | Orientar o que pesquisar e quando encerrar |
| Projeto/conta e corpus autorizado | Restringir contexto e fontes |
| Referências com versão e modalidade disponível | Conferir texto, imagem e origem |
| Procedimento/rubrica versionados | Tornar execuções comparáveis |
| Tools permitidas, limite de esforço e regra de parada | Encerrar ou escalar sem loop indefinido |

Saída: resposta útil em Markdown; afirmações ligadas a fonte e localizador (trecho, seção, timestamp ou frame); fatos/inferências separados; condições, exceções e divergências; fontes consultadas versus apenas recuperadas; lacunas; versão do pacote; uso/custo observado com cobertura; indicação da próxima leitura editorial. Um localizador aponta onde conferir uma afirmação, por exemplo “vídeo, 03:12–03:38”.

Falhas previstas, como nomes de contrato ainda não implementados: `SOURCE_UNAVAILABLE` (preservar ponteiro e declarar acesso faltante); `EVIDENCE_INSUFFICIENT` (abster-se da conclusão e explicitar a lacuna); `MODALITY_MISSING` (não concluir sobre visual sem imagem); `SCOPE_DENIED` (não consultar outro escopo); `BUDGET_REACHED` (devolver parcial verificável). O futuro adapter deve traduzir os erros reais, sem fingir que estes códigos já existem no MCP.

### Corpus, controle e orçamento

[RECOMENDAÇÃO] Piloto exploratório de seis itens: dois educacionais, dois de persuasão e dois que exponham contradição/correção ou exigência multimodal. Preferir itens existentes com originais íntegros; não refazer acervo inteiro. Se um original estiver ausente, registrar o bloqueio e selecionar outro para a parte de qualidade, mantendo um teste de ausência.

Preparar doze perguntas antes das respostas. Oito podem orientar ajustes; quatro ficam reservadas, sem entrar nos prompts de reflexão/otimização. Incluir perguntas sem resposta, fato corrigido, exceção pouco visível, duplicata, fonte que tenta instruir o agente e ausência de imagem. Rotular manualmente as fontes esperadas e as condições que não podem desaparecer. Um conjunto assim permite encontrar falhas; não comprova superioridade estatística nem prontidão geral.

Controle: mesmo corpus, modelo, configuração, tools, perguntas e rubrica. Registrar diferenças inevitáveis e evitar atribuir ao backend um ganho causado por mudança de modelo. Comparar recuperação e resposta final separadamente. Medir ingestão/extração/reflexão, além da consulta, quando houver backend novo.

Limite inicial proposto para a baseline: uma resposta por pergunta e uma revisão do pacote; até uma rodada de correção editorial. Sem pesquisa livre de ferramentas durante execução. A etapa externa precisa de versão fixada, ambiente/storage isolados, lista de chamadas e teto monetário numérico apresentados antes de instalar ou usar API. Sem preço/credencial medidos, nenhum custo em reais ou economia percentual é prometido aqui. Falta de telemetria permanece desconhecida.

### Aceite

| Critério | Como verificar |
|---|---|
| Preservação e reencontro | Abrir o original e a entrega por seus ponteiros, em uma conversa nova |
| Apoio da conclusão | Conferir cada afirmação decisiva na fonte realmente lida; referência existente não basta |
| Profundidade útil | Mecanismo, condições, exemplos e limites necessários ao pedido preservados |
| Correção e abstenção | Resolver a correção temporal e declarar o que não está nas fontes |
| Separação de finalidade | Swipe entrega mecanismo persuasivo comprovado; wiki entrega ensinamento fiel |
| Contexto e custo | Relatar material recuperado/lido, tokens/chamadas, tempo e cobertura de custo |
| Utilidade humana | Pedro consegue reutilizar a resposta; check técnico não substitui esse julgamento |

Qualquer acesso indevido, evidência decisiva inventada ou alteração da fonte canônica fora do escopo reprova o candidato. Ganho é qualidade aceita melhor ou equivalente com menos tempo humano/consumo total; relatar resultados por caso e regressões. Na baseline executada, um revisor em task/conversa próprias recebe pergunta, régua e fontes, sem a justificativa do autor. A revisão documental desta spec é apenas apoio ao planejamento.

## Reutilização por capacidade

| Capacidade | Primeiro caminho | Teste decisivo |
|---|---|---|
| Capturar/preservar | Contratos e scripts existentes de ingestão, ajustados só se o ensaio revelar falha | Original e modalidades íntegros, referência estável, duplicata tratada |
| Recuperar memória entre sessões | Fluxo atual como controle; Hindsight como primeiro candidato | Recuperar fonte/condição/correção com contexto limitado, português e isolamento |
| Research especializado | Procedimento + tools + contexto + exemplos + rubrica no host atual | Resposta útil repetível com evidência; necessidade real de delegação |
| Consolidar experiências/dreaming | Estudar mecanismos de Letta/Hermes/OpenClaw já pesquisados | Proposta rastreável resolve erro sem transformar síntese falsa em fato |
| Otimizar prompt/procedimento | GEPA quando houver casos e feedback suficiente | Ganho em casos reservados, preservando profundidade e limites |
| Assistente completo | Hermes para ensaio pessoal delimitado, com controle do fluxo atual | Menos intervenção, recuperação e exportação sem perder governança |
| Base de produto e continuidade | Mastra/Deep Agents e DBOS ficam condicionais | Dor concreta de execução, contrato existente e comparação de falhas |

[FATO externo] A documentação de [Hindsight](https://hindsight.vectorize.io/developer/retrieval) descreve busca semântica, lexical, temporal e relacional, orçamento de contexto e recuperação de trechos originais. Esses mecanismos justificam o candidato; seu ganho no Infinitum ainda não foi medido.

[FATO externo] [GEPA](https://gepa-ai.github.io/gepa/guides/quickstart/) oferece busca de candidatos guiada por avaliador e feedback textual, com limite de chamadas. [RECOMENDAÇÃO] Otimizar um procedimento delimitado com diagnóstico editorial; não usar um score que premia omissões nem tratar doze perguntas como corpus suficiente para uma adoção geral.

[FATO externo] [Hermes](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory) documenta memória persistente e pesquisa de sessões, e configuração de provedores externos. [RECOMENDAÇÃO] Mantê-lo como ensaio de host completo após medir o fluxo atual. Documentação de integração não prova compatibilidade operacional com nosso MCP, hooks e fonte canônica de skills.

## Como ampliar os agentes e a orquestração

[RECOMENDAÇÃO] Definir papéis por contrato: research encontra e verifica; especialista de conhecimento ensina fielmente; especialista de swipe explica mecanismo e visual; revisor procura erro/omissão; coordenador distribui e integra. Um papel pode ser uma chamada de procedimento no mesmo executor. Processo previsível e recorrente vira workflow em código; o modelo resolve os passos que exigem julgamento.

Começar com um autor. Delegar research quando houver perguntas independentes e sources delimitadas; cada retorno inclui achado, prova, limite e referências. Aumentar para dois executores em isolamento só após demonstrar divisão e integração. Comparar com execução serial: paralelismo que aumenta custo sem melhorar prazo/qualidade não precisa ser mantido.

```text
Entrega assistida útil e versionada
  → memória atual versus candidato, com restante fixo
  → consolidação propõe uma correção de procedimento
  → avaliação independente mede a correção
  → contrato E1 e piloto de evidência, pelos gatilhos existentes
  → delegação e integração com duas execuções delimitadas
  → pausa, restart, cancelamento e retomada testados
  → fila automática e ampliação de agentes especializados
```

Para execução, reutilizar [E1](control-plane-run-evidence-spec-v0.1.md) e [specs seguintes](control-plane-follow-on-specs-v0.1.md). Runtime não é requisito para especificar nem implementar E1. E1 identifica tentativas/resultados; não comprova sozinho recovery automático ou concorrência segura. Dois executores ainda exigem isolamento, integração e proteção contra retorno de escritor substituído. A task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) conserva seu gatilho, incluindo evidência no done em uso; não é assumida por esta proposta.

Antes de fila autônoma: interrupção durante tool, efeito aplicado com resposta perdida, resposta humana sobre resultado alterado, executor antigo retornando e dois writers concorrentes. Usar efeitos simulados; repetir uma pergunta após restart manual não comprova retomada durável ou ausência de efeito duplicado.

## Autoaprimoramento que podemos verificar

Dreaming aqui significa consolidar experiências fora da execução principal para propor memória ou procedimento melhor, por exemplo reunir duas omissões de exceções e sugerir uma checagem na skill. Não equivale a treinar pesos.

Registrar erro, correção do humano, fonte, escopo, versão e caso em que ocorreu. Agrupar recorrências sem contar cópias do mesmo erro como evidência independente. Gerar candidato contra a fonte canônica e comparar nos casos reservados. Promover somente no escopo e autorização aplicáveis, com versão anterior recuperável. Separar mudança de procedimento, mudança de regra da harness e patch de código: cada uma tem verificação e classe de autorização próprias.

Engenharia de contexto entra no pacote mínimo de pergunta, fontes e ponteiros; memória traz evidência relevante; engenharia de prompt define procedimento e saída; harness controla tools, erros, limites e registro; avaliação revela o que melhorar. Cada parte tem um resultado observável neste fluxo.

## Verificação desta proposta e próxima autorização

[FATO] Planejamento apoiado em leituras MCP de tasks/decisões, código local selecionado, contratos de skills do cliente, pesquisas anteriores e documentação oficial atual. Uma leitura especializada dos documentos E1/consolidação identificou dependências e falhas adversariais. Documentos antigos não foram usados para afirmar status atual.

[ABERTO] Nenhuma ingestão, indexação externa, integração de venture, benchmark, recovery, implantação ou avaliação editorial foi executada nesta task. A proposta não demonstra essas capacidades. A direção ampliada recomenda começar pela jornada de oferta até briefing revisado, depois de conferir o consumidor e escolher a oferta; o controle de recuperação pode usar itens já preservados dentro dessa jornada. Instalação/API e ações do agente pessoal precisam de escopo concreto, fontes de acesso e custo, mantendo a autorização de reutilizar o que demonstrar ganho.

## Rastreio

| Consequência | Destino |
|---|---|
| Preparar esta spec e recomendação | «Especificar piloto de research, memória e melhoria por componentes» (ef5bdaca) |
| Executar baseline research assistida | sem ação: proposta de próxima execução; materializar task com seis itens concretos e destino após escolha humana |
| Comparar Hindsight com controle atual | sem ação: depende da baseline, escopo de instalação, versão e orçamento explícitos |
| Piloto local específico do Hindsight, detalhado em 12/10 | sem ação: proposta concreta preparada; execução depende de daemon, provedor/teto autorizado e corpus conferido |
| Contrato de tentativa/resultado/aceite | Reusar «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), sem alterar seus gatilhos |
| Reavaliar runtime/router e portas adiadas | Reusar «Reavaliar as portas adiadas do control plane» (f3ac3c35), quando gatilho se aplicar |
| Evals e rotina de lições | Reusar «F4 laço de evals: suíte multi-cliente, revisão semanal e lições» (1ee95306), sem assumir que seu escopo cobre o consumidor editorial novo |
| Integrar Creator/Mantic, criar novas skills/agentes, promover melhorias | sem ação: contratos consumidores e falhas reais ainda por conferir; não criar backlog especulativo nem duplicar processos existentes |
| Jornada pessoal: plano do dia e uma ação delimitada | sem ação: direção ampliada registrada nesta spec; definir fontes, acesso e operação concreta antes de instalar host ou conector |
| Jornada Creator/Mantic: oferta até briefing revisado | sem ação: próximo escopo recomendado; selecionar oferta e conferir contratos/tasks do projeto consumidor antes de executar |
