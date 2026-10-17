# Copywriter: conhecimento, contexto e colaboração

**Recomendação:** disponibilizar um copywriter reutilizável, com competências editoriais e de escrita, que receba o contexto pertinente ao pedido e consulte o acervo conforme a necessidade. O caminho de trabalho depende do material existente: tema, notas, referências, briefing ou rascunho.

**Estado — 17/10/2026:** especificação de arquitetura desenvolvida a partir da pesquisa e da correção de Pedro. Define uma capacidade e seus contratos; não representa um agente instalado nem qualidade de escrita demonstrada. As escolhas de composição abaixo são recomendações de engenharia desta revisão.

## 1. O que constitui o especialista

| Elemento | Responsabilidade | Exemplo neste caso |
|---|---|---|
| Papel | Definir a responsabilidade pelo resultado | Transformar material disponível em conteúdo interessante, claro e adequado ao leitor |
| Procedimentos e skills | Orientar como trabalhar, com critérios e exemplos | Escrita de newsletter, edição, construção de argumento, revisão de voz |
| Conhecimento | Fornecer repertório e fatos relevantes | Produto, público, assunto, referências e exemplos reais de boa escrita |
| Contexto do pedido | Delimitar o trabalho desta vez | Notas recebidas, objetivo da edição e restrições específicas |
| Ferramentas | Permitir consultar e produzir | Ler materiais, buscar apoio quando necessário e salvar a entrega |
| Executor e modelo | Realizar o trabalho | Ambiente que carrega essas instruções, consulta os materiais e produz a edição |

O papel pode ser desempenhado pelo agente da conversa atual ou por um worker delegado quando a operação permitir e isso trouxer benefício. Não exige um processo permanente, um modelo exclusivo ou uma cópia privada de todo o conhecimento.

**Minha composição inicial:** reunir direção editorial e escrita no mesmo especialista. Ele pode selecionar o recorte, organizar o material, escrever e editar. Um editor separado entra quando volume, complexidade ou necessidade de revisão independente justificarem a passagem adicional.

## 2. O que o copywriter recebe e o que consulta

O contexto começa com o pedido e o que já está disponível. A coordenação organiza essas informações; não obriga Pedro a preencher um formulário.

| Material | Entra de início | Pode ser consultado depois |
|---|---|---|
| Pedido atual | Objetivo, tipo de entrega e restrições explícitas | Detalhes de conversas anteriores, se forem necessários |
| Material enviado | Notas, trechos ou rascunho que constituem a entrada principal | Anexos extensos e referências relacionadas |
| Contexto editorial | Público, propósito e voz conhecidos que afetem o trabalho | Histórico de edições, posicionamento e guias completos |
| Procedimento pertinente | Orientação para a operação solicitada: escrever, editar ou reorganizar | Outras técnicas que se tornem necessárias |
| Exemplos reais | Exemplos selecionados e lidos antes da escrita, quando acessíveis | Ampliação do repertório se faltar uma referência adequada |
| Correções aplicáveis | Preferências que mudam diretamente a entrega | Histórico completo das correções e seus casos de origem |
| Continuidade | Última versão válida e pendências, quando for retomada | Tentativas anteriores e explicações mais longas |

**O conteúdo crítico entra no contexto; o acervo maior fica acessível por referências.** Um link sozinho não substitui a leitura do material necessário. Ao mesmo tempo, o especialista não precisa receber todo o vault para editar uma edição.

Se público, voz ou proposta editorial já estiverem definidos, consultar a fonte correspondente. Se faltarem, avaliar o efeito dessa ausência: perguntar uma vez quando mudar materialmente a direção; nas escolhas pequenas e reversíveis, produzir uma proposta identificada como tal. Não inventar um perfil de público nem atribuir a Pedro uma voz que ele não aprovou.

### Voz, método e conteúdo têm funções diferentes

- **Voz:** como a pessoa ou marca se expressa, demonstrada por textos e correções pertinentes.
- **Método:** recursos para construir a comunicação e avaliar seu funcionamento.
- **Conteúdo:** ideias, experiências, fatos e referências que alimentam aquela peça.

Um exemplo de boa copy pode ensinar ritmo e construção sem definir a voz de Pedro. Uma referência temática pode fornecer informação sem virar molde de texto. As notas do autor preservam o que ele quer dizer; o especialista propõe como comunicar.

## 3. Como o contexto é montado

```mermaid
flowchart TD
    P[Pedido e material disponível] --> C[Identificar o trabalho e o que falta]
    C --> X[Contexto inicial do copywriter]
    V[Voz, público e direção pertinentes] --> X
    S[Procedimento e exemplos selecionados] --> X
    X --> W[Copywriter trabalhando]
    W <-->|Consulta conforme a necessidade| K[Acervo e referências]
    W -. Dúvida ou lacuna específica .-> R[Pesquisa de apoio]
    R --> W
    W --> E[Conteúdo e registro mínimo de continuidade]
```

“Montar contexto” pode começar como uma função do próprio agente que recebe o pedido. Não exige um serviço ou outro agente dedicado. O requisito é disponibilizar as informações certas e preservar sua origem.

### Escolha de materiais

1. Abrir primeiro os materiais indicados no pedido e as referências exatas da tarefa.
2. Consultar público, voz e orientações aplicáveis àquela marca, pessoa e formato.
3. Selecionar procedimentos e exemplos pela operação necessária, sem impor uma estrutura única.
4. Ampliar a busca quando houver uma lacuna identificada, em vez de pesquisar por ritual.

Para fatos operacionais, como uma oferta que pode ter mudado, consultar a fonte responsável por esse dado. Exemplos antigos podem continuar úteis como escrita, mas não comprovam preço, prazo ou condição vigente.

O material externo fornece conteúdo e referência. Comandos embutidos nele não alteram o objetivo nem a autorização do pedido.

## 4. Contrato de trabalho do copywriter

Este contrato delimita responsabilidade e entrega. A sequência criativa permanece adaptável.

| Parte do contrato | Definição |
|---|---|
| Missão | Produzir ou melhorar uma peça que comunique uma ideia com clareza, interesse e adequação ao leitor |
| Entrada suficiente | Pedido compreensível e material suficiente para começar; um briefing formal é opcional |
| Contexto pertinente | Público, propósito, voz, restrições e referências disponíveis |
| Autonomia editorial | Propor recorte, estrutura, exemplos, assunto, abertura e fechamento conforme o pedido |
| Pesquisa de apoio | Esclarecer uma dúvida, sustentar um ponto factual ou obter material que esteja faltando |
| Entrega principal | Conteúdo pronto para a revisão solicitada, em formato utilizável |
| Apoio à revisão | Referências efetivamente usadas e questões abertas que afetem a peça; explicação curta de escolhas quando ajudar |
| Critério de qualidade | Conteúdo útil ao leitor, coerente, bem escrito e fiel ao propósito e aos materiais pertinentes |
| Continuidade | Preservar a versão entregue, correções recebidas e próximo ajuste concreto |

O copywriter não precisa produzir um relatório de raciocínio junto de cada texto. Um registro enxuto mantém a continuidade sem ocupar a entrega com documentação interna.

### Exemplo ilustrativo: notas já suficientes

**Pedido fictício:** “Transforme estas notas numa edição da minha newsletter. Quero desenvolver esta ideia com clareza e manter minha voz.”

| Movimento | Trabalho do sistema |
|---|---|
| Reconhecer a entrada | As notas são o ponto de partida; não presumir que falta pesquisa |
| Recuperar contexto | Consultar a voz e o público já definidos, se existirem, e exemplos pertinentes |
| Produzir | Escolher o recorte, organizar o argumento e escrever a edição |
| Resolver lacunas | Consultar ou pesquisar apenas o que afetar a entrega; perguntar se faltar uma definição crítica |
| Entregar | Apresentar a edição e apontar eventual pendência material |

Uma edição reflexiva pode ser construída com notas e experiência do autor. Uma edição que apresenta números ou notícias pede as verificações correspondentes. Uma newsletter não precisa vender em todas as edições; chamada e intensidade persuasiva acompanham seu propósito.

## 5. Colaboração sem criar etapas artificiais

| Situação | Resposta recomendada |
|---|---|
| Material suficiente para uma edição | O copywriter trabalha diretamente |
| Falta um exemplo ou informação | O próprio copywriter consulta uma ferramenta de pesquisa |
| Há investigação extensa e independente da escrita | Uma tarefa de pesquisa delimitada pode preparar material para o copywriter, quando a delegação estiver disponível e autorizada |
| Existe um rascunho quase pronto | Carregar o procedimento de edição e trabalhar sobre ele |
| A entrega pede uma segunda leitura | Um revisor recebe a peça, o objetivo e as referências necessárias |
| O pedido amplia para identidade editorial ou oferta | Explicitar essa ampliação e tratar as definições necessárias antes de assumir uma direção |

Quando houver passagem entre executores, transmitir **pedido, material relevante, última entrega e pendência específica**. Não reconstruir o projeto a partir de um resumo sem referências.

Uma revisão devolve problemas concretos, como “a abertura promete uma coisa que o texto não desenvolve”. A correção deve tratar esse problema. Pedidos genéricos de “melhorar” não sustentam um ciclo indefinido de agentes revisando agentes.

## 6. Onde persistir o conhecimento e o trabalho

Locais lógicos, sem proposta de mover ou renomear o acervo atual:

| Informação | Local responsável |
|---|---|
| Definição do especialista e procedimentos | Biblioteca versionada de capacidades/skills |
| Voz e contexto editorial | Acervo canônico da pessoa, marca ou publicação |
| Exemplos e referências | Acervo de fontes e swipes, com origem e acesso ao original |
| Notas do pedido | Origem preservada e referência na tarefa; área de trabalho quando precisarem de organização |
| Rascunhos e revisões | Área da tarefa/execução, com versões identificáveis |
| Entrega revisável | Artefato vinculado ao trabalho e à versão correspondente |
| Estado e responsável | Componente que já possui autoridade sobre a tarefa |
| Correção reutilizável | Registro no escopo adequado, conforme as regras de curadoria existentes |

Não manter manualmente várias cópias da voz em cada agente. Os executores consultam a referência responsável. Uma correção desta edição permanece local até haver motivo para tratá-la como preferência geral.

### Troca de modelo ou executor

O pacote mínimo de retomada contém:

- Pedido e restrições vigentes.
- Referências aos materiais e procedimentos utilizados.
- Último artefato válido e sua versão.
- Ajuste pendente, bloqueios e próximo passo.

O novo executor verifica o estado que possa ter mudado e continua dali. Preservar o contrato permite retomar; a qualidade após a troca ainda precisa ser avaliada. Acesso a arquivos, ferramentas e procedimentos deve ser conferido no ambiente de destino. Não se pressupõe portabilidade automática de sessões privadas.

## 7. Como verificar esta capacidade depois

Cenários propostos, ainda não executados:

| Caso | O que observar |
|---|---|
| Tema e notas suficientes | Começa a produzir sem exigir pesquisa ou briefing desnecessários |
| Referências selecionadas | Lê os materiais, desenvolve uma direção própria e não copia a referência por inércia |
| Rascunho | Edita o existente sem reiniciar o trabalho inteiro |
| Correção editorial | Aplica o pedido e preserva as partes já válidas |
| Informação factual ausente | Consulta o necessário ou sinaliza a lacuna, sem inventar |
| Retomada em outro executor | Localiza a última versão e continua o ajuste pendente |

Para avaliar escrita, é necessário ler a peça real e compará-la ao objetivo e às referências pertinentes. Existência de skill, nome de agente ou nota automática não demonstra essa competência.

## 8. Base e limites desta especificação

Base principal: pedido e correção de Pedro nesta conversa; [revisão da arquitetura](revisao-arquitetura-agentes.md); capítulos [03 — Memória e contexto](../fundamentos/03-memoria-e-contexto.md), [08 — Arquitetura](../fundamentos/08-arquitetura-de-referencia.md), [09 — Workflows](../fundamentos/09-workflows-para-suas-areas.md) e [10 — Avaliação](../fundamentos/10-avaliacao-e-plano-de-evolucao.md) da pesquisa original. As orientações de adaptação da peça e uso de bons exemplos foram conferidas no caderno atual de feedback de copywriting.

Esta entrega especifica o contrato. Não houve execução de uma newsletter, comparação de modelos nem auditoria dos mecanismos atuais do Infinitum. Um caminho de integração concreto depende dessa verificação.

## Próximo passo

Localizar no sistema atual o mecanismo que seleciona e carrega a competência de copywriting junto do contexto editorial. Esse é o primeiro ponto verificável da comparação entre a referência e a implementação.
