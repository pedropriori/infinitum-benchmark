# Aplicação às áreas em que os agentes vão trabalhar

## Recomendação

Organizar a operação em fluxos de entregas com contexto compartilhado e rastreável. Evitar começar com um organograma de personagens permanentes. Um papel existe para executar um contrato de trabalho; só precisa de memória própria quando isso melhora o resultado.

Esta camada usa as áreas que você informou: pesquisa, código, conteúdo, copy, roteiro, métricas, anúncios, fontes, ideias, newsletter e notícias.

## A cadeia comum

```mermaid
flowchart LR
  F[Fontes e dados] --> E[Extração com origem]
  E --> S[Síntese e hipóteses]
  S --> B[Briefing da entrega]
  B --> P[Produção]
  P --> R[Revisão e verificação]
  R --> A[Aceite e publicação autorizada]
  A --> M[Métricas e feedback]
  M --> L[Lições propostas]
  L --> B
```

A mesma fonte pode servir a várias peças. Uma peça pode ter várias versões e publicações. As métricas se vinculam à versão e à exposição corretas. Sem essa identidade, o sistema pode aprender uma conclusão sobre a peça errada.

## Contratos por domínio

| Domínio | Entradas | Entrega verificável | Aceite principal |
|---|---|---|---|
| Pesquisa | Pergunta, escopo, data e fontes | Relatório com método, evidências e limites | Responder a pergunta sem extrapolar as fontes |
| Captura | URL/arquivo e intenção de uso | Fonte preservada quando permitido, metadados e extração | Fidelidade, integridade e localizador |
| Notícias | Assuntos, janela de tempo e fontes | Digest com evento, publicação, atualização e links | Novidade real, relevância e ausência de duplicação |
| Newsletter | Tese editorial, público e fontes | Edição pronta com referências | Coerência, utilidade, voz e checagem factual |
| Conteúdo/ideias | Público, objetivo e conhecimento | Backlog de pautas com ângulo e fundamento | Distinção entre evidência e ideia criativa |
| Copy | Oferta, público, prova e restrições | Peça com versões e justificativa | Precisão, persuasão, voz e adequação ao canal |
| Roteiro | Formato, duração, argumento e materiais | Roteiro executável e plano de produção | Ritmo, clareza e viabilidade de execução |
| Anúncios | Estratégia, assets e parâmetros autorizados | Criativos revisados e pacote de campanha | Peça correta, rastreamento e limites de publicação/gasto |
| Métricas | Dados, definições, período e timezone | Números reconciliados e interpretação | Reprodução dos cálculos e limites causais |
| Código | Task, ambiente e requisitos | Mudança revisável com evidências | Funcionalidade, integração e manutenção |

## Paralelismo recomendado por caso

**Pesquisa:** dividir por pergunta ou conjunto de fontes. Consolidar desacordos, datas e evidências duplicadas antes de concluir.

**Conteúdo:** após aprovar o briefing, gerar peças de formatos diferentes em paralelo. A versão da oferta, público e afirmações permitidas permanece comum. Não deixar cada agente inventar um posicionamento próprio.

**Copy e roteiro:** explorar alternativas pode ser paralelo; decisão editorial deve preservar uma linha coerente. Verificação factual e revisão de estilo podem ser separadas, sem multiplicar revisores por ritual.

**Métricas:** coleta e cálculos devem ser determinísticos quando possível. Um agente interpreta discrepâncias e investiga hipóteses. Não permitir que ele altere silenciosamente definições de receita, conversão ou atribuição para fazer os números fecharem.

**Código:** separar por módulos depois de definir interfaces. Código que altera um schema compartilhado tem dependência com consumidores; não é independente só porque fica em outro arquivo.

## Exemplo: newsletter sem perder contexto

1. Capturar dez fontes candidatas com URL, autoria, data do evento e data de publicação.
2. Extrair afirmações e marcar divergências; eliminar duplicações de uma mesma notícia replicada.
3. Selecionar uma tese para a edição e produzir briefing com evidências aprovadas.
4. Redigir o texto; um verificador confere fatos, referências e temporalidade.
5. Entregar Markdown e pacote de publicação para revisão.
6. Após publicação autorizada, registrar ID, versão e métricas disponíveis.
7. Propor uma lição editorial. Uma taxa de abertura isolada não demonstra a causa de desempenho.

Uma fonte externa pode conter material sem licença para redistribuição integral. Captura, armazenamento interno, citação e republicação são operações diferentes. Preservar o necessário e registrar restrições conhecidas, sem fingir direitos ausentes.

## Exemplo: análise de campanha

O worker de dados produz uma tabela com consulta/versionamento, janela, timezone, moeda, definições e origem. O analista recebe esses números e o contexto da campanha. Ele entrega achados, hipóteses e o que falta para decidir.

O registro de uma hipótese tem vínculo com os dados que a motivaram; o registro da decisão inclui ator e escopo. Uma alteração de orçamento é uma ação separada, com limites próprios. O modelo não recebe liberdade para movimentar verba só porque conseguiu ler o relatório.

## Memórias compartilhadas e privadas

| Compartilhar de forma canônica | Manter por tarefa/execução | Compartilhar apenas por permissão |
|---|---|---|
| Oferta vigente e fatos do produto | Rascunhos e tentativas | Dados pessoais e de clientes |
| Público e direção editorial | Checkpoints e logs | Credenciais e dados de contas |
| Procedimentos aprovados | Resultados de ferramentas | Estratégia financeira e contratos |
| Definições de métricas | Hipóteses ainda não revisadas | Informações de outros projetos |

Um agente de newsletter não precisa de todas as conversas de engenharia. Precisa dos fatos do produto e fontes que sustentam aquela edição. Um agente de código não precisa conhecer dados pessoais para alterar uma função.

## O primeiro workflow que eu escolheria

**Pesquisa delimitada → briefing → rascunho de uma newsletter curta → checagem → entrega para revisão.** Usa várias capacidades desejadas, tem resultado visível e não exige gasto com mídia, publicação automática ou novo hardware.

Um briefing fixo, poucas fontes e uma saída por vez tornam o custo de correção pequeno. Depois de demonstrar continuidade e qualidade, automatizar captura, agendamento e distribuição conforme o orçamento.
