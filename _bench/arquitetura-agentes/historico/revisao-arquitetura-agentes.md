# Revisão da arquitetura de agentes

**Recomendação:** oferecer capacidades reutilizáveis de coordenação, contexto, produção especializada e revisão, compondo o caminho conforme o pedido e o material disponível. Preservar uma autoridade clara para o trabalho e uma entrega verificável. O desenho completo é uma referência de responsabilidades; não é uma lista de serviços que precisam ser instalados.

**Estado em 17/10/2026:** retomada e revisão explicativa da pesquisa entregue na conversa anterior. A arquitetura continua proposta. A implementação atual do Infinitum não foi auditada nesta revisão.

**Detalhamento disponível:** [Copywriter — conhecimento, contexto e colaboração](contrato-copywriter.md). Define o especialista, as entradas variáveis, a seleção de conhecimento, a colaboração e a retomada entre executores.

## 1. Onde a conversa parou

A pesquisa documental havia sido entregue. Ficaram separados três trabalhos:

| Trabalho | Situação |
|---|---|
| Pesquisar alternativas e construir referência independente | Entregue na conversa anterior |
| Revisar a referência e suas consequências práticas | Esta entrega |
| Comparar a referência com o Infinitum real | Pendente de investigação específica |

Este documento esclarece a referência existente. Não repete a busca de ferramentas nem transforma recomendações em decisões adotadas. Os números de fontes e os resultados de verificação do pacote anterior não foram recontados nesta retomada.

## 2. O mecanismo central

Pense numa operação de trabalho: existe um pedido, alguém com responsabilidade por ele, material de apoio, uma área de produção e uma revisão. O modelo é uma capacidade usada nessa operação. A continuidade depende de preservar o trabalho fora da conversa.

```mermaid
flowchart TD
    P[Pedido: objetivo e critérios de pronto] --> C[Controle: estado, responsável e limites]
    C --> X[Contexto da etapa: entradas e referências vigentes]
    K[Conhecimento e procedimentos versionados] --> X
    X --> E[Executor: modelo, ferramentas e área de trabalho]
    E --> A[Entrega: artefatos e evidências]
    A --> V[Verificação e revisão]
    V --> R{Atende aos critérios?}
    R -->|Sim| F[Aceite registrado]
    R -->|Não| Q[Correção específica dentro do limite de tentativas]
    Q --> C
```

Essas caixas podem começar como etapas assistidas no mesmo ambiente. Separá-las conceitualmente ajuda a descobrir a causa de uma falha: pedido ambíguo, contexto errado, execução defeituosa ou revisão insuficiente.

## 3. Newsletter: capacidades disponíveis e caminhos variáveis

**Correção de Pedro nesta revisão:** uma edição pode partir de assunto, tema, notas, referências ou material já desenvolvido. Pesquisa não é uma etapa obrigatória. O trabalho precisa de competência editorial e de copywriting para escolher o que comunicar e escrever conteúdo bom.

O fluxo anterior, pesquisa → briefing → redação, era um exemplo estreito. A arquitetura deve permitir escolher o percurso conforme a entrada e as lacunas reais. Não há demonstração de que um único processo seja o melhor para todas as edições.

```mermaid
flowchart TD
    I[Tema, notas, referências, briefing ou rascunho] --> C[Entender o pedido e o material disponível]
    C --> W[Copywriter com competência editorial de newsletter]
    C -. Quando houver lacuna relevante .-> P[Pesquisa de apoio]
    P --> W
    K[Voz, público, exemplos e métodos de escrita] --> W
    W --> E[Edição escrita ou revisada]
    E --> R[Revisão editorial e checagens pertinentes]
    R --> F[Entrega para aprovação]
```

O diagrama ilustra um caminho possível. Uma edição pode voltar à pesquisa durante a escrita, chegar pronta para revisão ou exigir apenas reorganização das notas. A direção editorial pode ser resolvida pelo próprio copywriter quando houver contexto suficiente.

### Quem contribui com o quê

| Capacidade | Contribuição | Quando entra |
|---|---|---|
| Coordenação | Entender objetivo, material disponível, lacunas e quem deve trabalhar | Ao receber ou retomar o pedido |
| Direção editorial | Definir utilidade para o leitor, recorte, ângulo, seleção e organização do conteúdo | Na criação de uma edição ou quando essa direção estiver indefinida |
| Copywriting | Transformar o material em comunicação: assunto, abertura, narrativa, exemplos, transições, ritmo e fechamento; chamada quando fizer sentido | Na escrita e nas revisões que exigirem reescrita |
| Pesquisa | Encontrar informação, exemplos, referências ou esclarecer uma dúvida específica | Quando o material disponível não bastar |
| Revisão | Avaliar clareza, interesse, coerência, voz e problemas factuais pertinentes | Conforme o estado e o objetivo da entrega |

**Minha recomendação para começar:** um copywriter com competência editorial de newsletter pode combinar direção e escrita. Separar editor e copywriter em agentes diferentes é uma opção a avaliar pelo trabalho, não uma exigência arquitetural.

O especialista precisa receber referências de boa escrita, voz, público e propósito pertinentes ao pedido. O título “copywriter” sozinho não define qualidade. O procedimento de escrita deve orientar escolhas e adaptação ao material, sem impor uma estrutura única a toda edição.

### Exemplos de percursos

| O que já existe | Percurso possível |
|---|---|
| Tema e notas próprias | Copywriter organiza o argumento e escreve; pesquisa apenas lacunas |
| Referências selecionadas | Copywriter interpreta, escolhe o ângulo e produz a edição |
| Briefing pronto | Escrita com o contexto disponível e revisão |
| Rascunho | Avaliação editorial, edição e eventual reescrita |
| Apenas intenção de manter uma newsletter | Definição de público, propósito e proposta editorial antes de produzir a edição |

### Pesquisa proporcional ao conteúdo

Registrar links e origem do material utilizado pode bastar como apoio. Números, citações, notícias e alegações factuais relevantes pedem checagem correspondente. Reflexões pessoais e desenvolvimento de uma ideia não precisam virar uma matriz formal de afirmações.

O trabalho pode terminar na entrega para revisão. Publicação é uma operação com destino e autorização próprios.

**Paralelismo:** depende das partes independentes encontradas naquele pedido. Não criar pesquisa, briefing e revisão como tarefas separadas apenas para ocupar agentes. Se houver divisão, preservar uma direção editorial coerente na integração.

## 4. Onde cada informação fica

| Informação | Lugar lógico | Regra essencial |
|---|---|---|
| Tarefa, dependências, responsável e situação | Serviço responsável pelo trabalho; estado estruturado quando necessário | Uma autoridade para cada campo |
| Decisão e justificativa | Documento ou conteúdo versionado | Conseguir localizar a versão discutida |
| Aprovação e vigência | Registro vinculado à revisão aprovada | Mudança material de conteúdo não herda aprovação silenciosamente |
| Conhecimento e procedimentos | Acervo canônico versionado | Origem, escopo e atualidade identificáveis |
| Rascunhos e tentativas | Área própria da execução | Separar produção em andamento de conteúdo canônico |
| Entregas e evidências | Área de artefatos com referências à tarefa e execução | Conseguir revisar a versão efetivamente entregue |
| Índices, embeddings e caches | Camada derivada | Reconstruíveis a partir da origem preservada |

**Decisões em Markdown ou banco:** ambos podem funcionar. No híbrido, o documento explica a decisão e o registro operacional controla vigência/aprovação. A referência precisa identificar a revisão exata; um link para um arquivo mutável é insuficiente para representar o conteúdo aprovado.

## 5. O que significa manter contexto

Não significa levar todas as conversas para cada agente. Significa fornecer o necessário para aquela etapa e permitir consultar o restante com origem e versão.

| Camada | Pergunta que responde | Exemplo |
|---|---|---|
| Estado operacional | O que vale e o que falta agora? | Etapa atual e bloqueio pendente |
| Conhecimento | O que sabemos sobre o assunto? | Pesquisa com fontes e procedimento |
| Histórico | O que aconteceu? | Tentativas e versões anteriores |
| Memória curada | Que experiência deve influenciar trabalhos futuros? | Correção com contexto e origem |
| Contexto da execução | O que este executor precisa receber agora? | Objetivo, entradas, restrições e referências selecionadas |

Uma retomada útil identifica objetivo, última entrega válida, pendências, restrições e próximo passo. O novo executor consulta fatos sujeitos a mudança. Um resumo antigo ajuda a localizar o trabalho, mas não comprova seu estado atual.

No caso do copywriter, o contexto combina pedido e material disponível, informações editoriais pertinentes, procedimento de escrita/edição, exemplos reais selecionados e correções aplicáveis. O conteúdo crítico entra de início; o acervo maior fica disponível para consulta. A montagem desse contexto pode ser função do agente que recebe o pedido, sem um serviço ou agente adicional obrigatório. [Contrato completo do especialista](contrato-copywriter.md).

## 6. Núcleo inicial e expansão

| Necessário para uma primeira entrega rastreável | Acrescentar quando a necessidade aparecer |
|---|---|
| Objetivo e critérios de pronto | Despacho automático de tarefas |
| Entradas e fontes localizáveis | Motor de execução durável |
| Executor com limites claros | Roteamento central entre provedores |
| Área de trabalho e artefatos identificados | Memória especializada |
| Revisão e registro de retomada | Mais workers e infraestrutura permanente |

A pesquisa ainda não demonstra qual ferramenta seria a melhor na sua operação, quantos agentes seu PC comporta em cada workload ou quanto tempo humano seria poupado. Esses resultados exigem execução e medição.

## 7. Minha leitura crítica da referência

**Ponto forte:** distingue intenção, execução, conhecimento e aceite. Isso permite substituir um executor sem entregar a ele toda a autoridade do trabalho.

**Risco de interpretação:** o diagrama completo pode virar um projeto grande antes de existir uma entrega útil. Entidades como tentativa, efeito e revisão descrevem diferenças importantes, mas não obrigam uma tabela ou um serviço separado para cada uma.

**Questão ainda aberta:** a arquitetura define responsabilidades; a comparação futura precisa localizar os mecanismos reais do Infinitum e demonstrar onde eles funcionam. Similaridade entre nomes ou diagramas não basta.

**Recomendação de sequência:** concluir esta revisão, escolher uma única jornada representativa e seguir essa jornada na implementação existente. Registrar evidência, lacuna e consequência prática por passagem, antes de propor alterações.

## 8. Base documental e limites

Síntese explicativa de arquivos locais lidos nesta retomada, com exemplos próprios derivados da referência. Não houve nova pesquisa externa, benchmark, teste de recuperação ou inspeção do ecossistema.

- [Índice da pesquisa original](../fundamentos/00-leia-primeiro.md).
- [Arquitetura de referência](../fundamentos/08-arquitetura-de-referencia.md).
- [Autoridade, decisões e arquivos](../fundamentos/04-decisoes-arquivos-e-armazenamento.md).
- [Workflows por domínio](../fundamentos/09-workflows-para-suas-areas.md).
- [Avaliação e evolução](../fundamentos/10-avaliacao-e-plano-de-evolucao.md).
- [Matriz para comparação futura](../fundamentos/11-roteiro-para-comparar-seu-sistema.md).
- [Matriz de escolha](../fundamentos/12-matriz-de-escolha.md).

## Próximo passo

**O contrato do copywriter está especificado.** O próximo ponto da comparação é localizar no sistema atual como a competência de copywriting e o contexto editorial chegam ao executor, começando pelo mecanismo de seleção e carregamento. Isso verifica uma capacidade concreta, sem pressupor um pipeline fixo.
