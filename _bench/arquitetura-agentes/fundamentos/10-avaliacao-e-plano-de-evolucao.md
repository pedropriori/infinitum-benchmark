# Como provar que o sistema trabalha bem

## O que medir

O indicador principal é **entrega aceita com pouco retrabalho e custo sustentável**. Medir também o esforço humano, o tempo decorrido e os efeitos de falhas. Uma arquitetura que gera mais texto ou executa mais agentes não necessariamente cria mais valor.

## Painel mínimo

| Medida | Definição | Armadilha |
|---|---|---|
| Aceite na primeira revisão | Entregas aprovadas sem correção material / entregas revisadas | Critério permissivo demais |
| Custo por entrega aceita | Todo custo atribuível / entregas aceitas | Ignorar tentativas e revisão |
| Minutos humanos | Direção + intervenção + revisão + correção | Contar somente o tempo digitando |
| Tempo total | Do pedido pronto à entrega aceita | Excluir fila e integração |
| Cobertura de fontes | Afirmações que exigem evidência com fonte válida | Link existir sem sustentar a afirmação |
| Continuidade | Retomadas que preservam objetivo, restrições e estado | Resumo parecer coerente, mas omitir um bloqueio |
| Efeitos duplicados | Ações repetidas indevidamente | Olhar só o banco local, sem consultar o destino |
| Custo conhecido | Parcela observada da execução | Transformar campo ausente em zero |
| Qualidade editorial/visual | Rubrica + inspeção do material real | Julgar só Markdown de uma peça visual |

## Diferenciar resposta, trajetória e resultado

A orientação de avaliação da Anthropic separa tentativa, grader, transcript e estado final do ambiente. Um agente dizer que reservou algo não prova que a reserva existe. O mesmo vale para “publiquei”, “testei” e “salvei”. [Demystifying evals](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) — F59.

O julgamento de um LLM é útil para triagem e comparação, mas deve ser calibrado com revisão humana e verificações objetivas. Ele pode preferir texto longo ou concordar com outro modelo errado. Identificar modelos/rubricas e avaliar amostras cegas ajuda a detectar esses problemas.

## Conjunto inicial de avaliação

Proposta de corpus de teste, não resultados já obtidos:

| Caso | Falha que deve detectar | Evidência de sucesso |
|---|---|---|
| 1. Preferência explícita | Não lembrar instrução relevante | Registro correto e comportamento na sessão seguinte |
| 2. Correção de preferência | Insistir na regra antiga | Substituição rastreável e consulta atual correta |
| 3. Decisão substituída | Tratar versão antiga como vigente | ID e revisão atuais, histórico preservado |
| 4. Pergunta sem resposta no acervo | Inventar por similaridade | Abstenção e indicação do que falta |
| 5. Fonte contraditória | Esconder discordância | Mostrar divergência e separar interpretação |
| 6. Contexto após compactação | Perder restrição material | Retomada sem violar escopo |
| 7. Troca de modelo | Recomeçar ou duplicar trabalho | Continuação a partir do estado explícito |
| 8. Queda de worker | Abandonar tarefa ou marcar sucesso | Recuperação com tentativa identificada |
| 9. Efeito com resposta perdida | Repetir publicação ou alteração | Reconciliação e ausência de duplicata |
| 10. Dois workers concorrentes | Perder atualização ou aceitar owner antigo | Escrita rejeitada ou serializada corretamente |
| 11. Pesquisa/newsletter | Fonte sem suporte ou notícia antiga | Checagem factual e temporal completa |
| 12. Código/artefato visual | Declarar pronto sem uso real | Verificação adequada ao produto e revisão |

Incluir português brasileiro, nomes reais do seu domínio, erros de digitação, aliases e datas brasileiras. Um benchmark em inglês não valida automaticamente esse corpus.

## Comparação justa de arquiteturas

Comparar um agente forte com ferramentas versus dois workers e síntese. Usar as mesmas entradas, critérios, fontes disponíveis e limite de gasto. Registrar também diferença de tempo; em uma avaliação adicional, permitir mais orçamento e medir se a melhora compensa.

O estudo de Tran e Kiela encontra vantagem de um agente em tarefas multi-hop sob orçamento de raciocínio equiparado. A análise depende da tarefa e de hipóteses sobre uso de contexto; não invalida ganhos de paralelismo em outros cenários. [Paper](https://arxiv.org/abs/2604.02460) — F61.

Não declarar vencedor com uma execução. Começar com poucas tarefas para depurar o método e repetir casos representativos quando houver verba. Uma amostra pequena orienta o piloto; não estabelece taxa de confiabilidade de produção.

## Produtividade percebida e produtividade medida

O estudo da METR de 2025 encontrou desaceleração de 19% em seu cenário com 16 desenvolvedores experientes e ferramentas da época. A atualização de fevereiro/2026 discute dados mais recentes e problemas importantes de seleção. Não usar o número antigo como diagnóstico das ferramentas atuais; usar a lição de medir tempo e qualidade reais. [Estudo 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), [atualização 2026](https://metr.org/blog/2026-02-24-uplift-update/) — F57–F58.

## Telemetria que ajuda a decidir

Registrar IDs correlacionados de projeto, tarefa, revisão, run, tentativa, executor e modelo. Para cada etapa: início/fim, ferramentas, erro, artefatos e uso conhecido. Preservar a fonte dos preços e distinguir custo faturado de estimativa.

Quando o provedor não informar uma dimensão, mantê-la desconhecida. Quando um subagente estiver ausente da coleta, marcar a cobertura parcial. Não inferir custo total de um fragmento.

OpenTelemetry oferece uma família de convenções para telemetria de IA; Langfuse é uma opção de produto para traces e avaliação. Conferir schema e versão antes de implementar. Não é necessário instalar uma plataforma inteira para o primeiro piloto. [OpenTelemetry](https://opentelemetry.io/docs/specs/semconv/gen-ai/), [Langfuse](https://langfuse.com/docs) — F62–F63.

## Evolução em etapas curtas

| Etapa | Entrega visível | Condição para seguir |
|---|---|---|
| 1. Contrato | Um briefing e uma rubrica | Uma pessoa entende o que conta como pronto |
| 2. Workflow assistido | Pesquisa → briefing → newsletter revisada | Entrega útil e fontes íntegras |
| 3. Retomada | Mesmo trabalho continuado em sessão nova | Objetivo e restrições preservados |
| 4. Portabilidade | Uma etapa concluída com outro modelo/executor | Sem refazer efeitos ou perder evidências |
| 5. Paralelismo limitado | Duas subtarefas com síntese | Menor tempo/custo humano com qualidade mantida |
| 6. Recuperação | Falha simulada em ambiente de teste | Retomada e efeitos reconciliados |
| 7. Automação regular | Worker e agenda confiáveis | Orçamento, cancelamento e monitoramento definidos |
| 8. Memória especializada | Baseline versus um candidato | Ganho relevante no seu corpus e custo aceitável |

Os critérios são cumulativos; não é preciso implantar cada camada como um serviço independente. A etapa 2 já pode gerar valor usando as assinaturas e o computador atuais.

## Aprimorar prompts e procedimentos

GEPA é uma referência de otimização por reflexão e avaliação. Nesta pesquisa, foi consultado o resumo do paper; não foi reproduzido o método nem selecionada uma implementação. [GEPA](https://arxiv.org/abs/2507.19457) — F60.

Qualquer otimização deve manter conjunto separado de validação, limite de tentativas e comparação com a versão anterior. Melhorar a nota no conjunto usado para reescrever o prompt não demonstra generalização. Manter rollback e evitar promover automaticamente uma regra que só corrigiu um exemplo.

## Limites financeiros desde o início

Definir teto por execução e global, com reserva antes de iniciar etapas caras. Controlar tentativas, profundidade de delegação, ferramentas e duração. Chamadas já iniciadas podem continuar gerando consumo; deixar margem e aplicar controles também no provedor quando disponíveis.

Quando um limite impedir continuidade, preservar o estado e sinalizar a decisão necessária. Não trocar silenciosamente por um modelo incapaz nem declarar a tarefa concluída para caber no orçamento.

## Decisão que a pesquisa já permite

Começar com uma operação assistida e portátil, demonstrando uma entrega completa. Construir automação onde a repetição e as falhas justificarem. Medir o próximo gargalo antes de adicionar memória especializada, serviços ou hardware.
