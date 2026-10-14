# Síntese — IA Vertical: A Harness é MAIS importante que o Modelo (Ronnald Hawk)

> Condições desta rodada (registro do benchmark, não faz parte do output do prompt): prompt = `GPT Prompt.md` da pasta do Pedro, executado nesta sessão (Claude, Opus 5) em 2026-09-13; entrada = somente a transcrição (SRT TurboScribe), sem slides e sem pesquisa web, para igualar o insumo que o NotebookLM recebeu na rodada A. Tudo abaixo desta linha é o output do prompt.

---

## Sumário executivo

**Tese central.** No mercado de IA vertical, o modelo de linguagem é uma capacidade generalista e trocável; a única vantagem competitiva que um construtor pode ter é a harness — o conjunto de contexto, ferramentas, regras, memória e evals ao redor do modelo — construída dentro da própria empresa e melhorada continuamente com o feedback do uso real.

**Ideias mais importantes.**

- Ideia não é vantagem: "se a tua ideia é fácil de implementar, qualquer um pode implementar".
- O mercado tem um shape: produtores de modelo no topo (escala), consumidores na base (conveniência), construtores no meio (especificidade) — e o meio está sendo comprimido pelos dois lados.
- Há graus de independência: produto pronto → agente gerenciado → app + API → harness + ativos → modelo próprio; o alvo é "harness + ativos".
- O trabalho do construtor é sobre dados, processos, estado, integrações, regras, evals, ferramentas e feedback — não sobre o modelo.
- Três testes dizem onde você está: o que permanece se o modelo sumir; o produto some se o fornecedor lançar a feature; cada operação melhora o sistema.
- Dois ativos precisam ser construídos e não se terceirizam: inteligência do negócio e capacidade de engenharia.

**Conclusões.** Não é um negócio de venda única, é de recorrência e acumulação; quem construir agora terá anos de vantagem, quem ficar na conveniência será absorvido pelos produtores ou descartado pelo mercado.

**Princípios e frameworks.** Modelo trocável / harness como muro; pirâmide produtores–construtores–consumidores; cinco graus de independência; três testes; dois ativos; ciclo virtuoso de feedback.

**Implicações práticas.** Abandonar a postura de consumidor ao construir (não ao usar); escolher um vertical que já se conhece; imergir no domínio "mentalmente e materialmente"; achar o par de engenharia; instrumentar a solução para que o uso a melhore.

---

## Síntese detalhada

### 1. A promessa rejeitada e a "cabeça de consumidor"

**O que o autor afirma.** O vídeo abre nomeando a promessa que circula no mercado de IA vertical: "Escolha um nicho, cria uma solução e você pode terceirizar de qualquer jeito, a solução realmente não importa e lucra infinitamente." O autor se posiciona como engenheiro de formação e empreendedor em tempo integral, e observa que empreendedores só de negócio, acostumados a "chama qualquer um, terceiriza", adotaram essa postura quando o vibe coding surgiu ("eu vou botar o Cloud Code, eu vou fazer tudo"). O erro, para ele: "se você está empreendendo, você não deve ter uma cabeça de consumidor" — e essa cabeça leva a crer que a harness não importa e que "tudo que eles precisam é de uma ideia".

**Raciocínio.** Ideia não diferencia porque é copiável: "ideia qualquer um pode ter, se a tua ideia é fácil de implementar, qualquer um pode implementar, você não tem nenhuma vantagem competitiva."

**Interpretação / implicação.** O alvo da crítica não é o uso de ferramentas de IA, é a confusão entre consumir tecnologia e construir um ativo com ela.

### 2. Modelo versus harness

**O que o autor afirma.** "A única vantagem competitiva e capacidade vertical que você pode construir é construir a harness." A harness é composta por "contexto, ferramentas, regras, memória e eval" — "esse aqui é o muro que você vai construir ao redor da sua solução". O muro "não é construído com uma ideia apenas, é construído com trabalho", e esse trabalho "não pode ser terceirizado": "partes do trabalho podem ser terceirizadas, mas o ativo tem que ser construído por você dentro da tua empresa, é isso que diferencia, você vai construir um ativo intelectual". O modelo, por sua vez, "é uma capacidade generalista que você vai poder trocar".

**Evidência.** O autor remete a um vídeo técnico da Y Combinator sobre por que a harness é mais importante que o modelo e a um vídeo próprio, em outro canal, construindo uma harness para WhatsApp com essas características.

**Definições.** *Harness*: infraestrutura ao redor do modelo (contexto, ferramentas, regras, memória, evals). *Eval*: não definido pelo autor; pelo uso, avaliação sistemática do comportamento da solução. *Modelo*: capacidade generalista, trocável.

### 3. O shape do mercado: produtores, consumidores e construtores

**O que o autor afirma.** "A maioria das pessoas é consumidor, elas buscam conveniência", portanto "a primeira coisa que você deveria abandonar se você quer de fato entrar no mercado de IA vertical é abandonar a conveniência" — com a ressalva de que ele próprio "paga cloud code" e usa Codex; a inconveniência é para construir o ativo, e "está em dois lugares" (os dois ativos da seção 9).

No topo estão os produtores: "cloud, na antropic, open AI, o google, xai e meta" (Meta com "um asterisco"). Eles têm "capital intelectual, muito capital intelectual, eles conseguem treinar o modelo do zero, eles conseguem criar harness" e "muito capital financeiro" para "construir data centers enormes do dia para noite", embora forneçam modelos "através de infraestrutura que não é deles" (Amazon, Azure). "Esses caras estão no jogo diferente de nós, e esses caras são da escala." Eles vendem para o autor e para os consumidores finais, e estes "estão recebendo agora o grande bônus": a assinatura sai mais barata que a API porque os produtores estão "na fase de reconhecimento da marca", fazendo "com que você fique acostumado a harness dele, para que eventualmente você não tenha motivo para sair".

A prova de que o consumidor é o maior mercado: "eu botei aqui 55%, mas poderia ser uns 70%"; qualquer vídeo sobre "opencloud, hermes, cloudcode" tem muitos views "porque a maioria das pessoas quer consumir apenas, elas não querem construir".

**Construtores falsos.** "Muitos dos consumidores estão disfarçados de construtores": pegam um produto pronto e revendem — "no fundo, eles são apenas revendedores dos produtores, e em última instância eles vão ser descartados assim que o mercado pegar a próxima fase." A escolha: ser "atravessador, representante" ou mudar "de conveniência para especificidade" e "se tornar um especialista".

**Interpretação / implicação.** Os percentuais são declaradamente aproximados; funcionam como ilustração da assimetria de atenção e margem, não como dado.

### 4. Os níveis de independência

**O que o autor afirma.** "Ao longo desse caminho, a gente tem aqui diferentes níveis de independência":

1. *Produto pronto.* "Quem apenas usa um produto pronto, seja ele qual for, está no nível de dependência maior, então ele não tem saída, ele vai aceitar tudo que vier." Público de "conveniência e preço muito baixo"; "as margens aqui são muito comprimidas". Dá para ganhar dinheiro — "fazendo um curso de cloud code, e vender ele, rodar bastante tráfego" — mas "você vai ter que cobrar um preço baixinho" e "existe muita concorrência porque isso é fácil de fazer".
2. *Agentes gerenciados.* "A Antropic começou a fornecer isso, a OpenAI, eu sei que o Linkchain também fornece"; "você tem alguma customização a mais, só que você aluga toda a inteligência". Os produtores "estão tentando comprimir esse cara aqui" — não vão "mastigar todo esse mercado, mas eles vão comprimir". Logo: "não basta ter algo que a Antropic tem, você tem que ter algo de diferente, e obviamente não vai ser um modelo."
3. *App + API.* "Aqui ao menos você tem um app, só que você não está construindo uma harness, você só está chamando" — "você de fato não está construindo vantagem competitiva ao redor".
4. *Harness + ativos.* "Onde a gente quer estar é aqui" — "a própria harness já é um ativo".
5. *Modelo próprio / open-weight.* "Você pode comprar milhares de placas de vídeo e fornecer IA usando o modelo de terceiros" — "não é um trabalho barato, nem é um trabalho fácil, mas é possível". Objeção antecipada: "a gente já comprou um monte de DGX Spark" — resposta: "a gente não constrói inteligência, então você é só um consumidor gourmet, porque o modelo você troca, não interessa, o que interessa pra gente aqui é a harness".

**Relação entre ideias.** Nível 5 não é superior ao 4 no argumento: posse do modelo sem inteligência vertical é consumo caro. O valor está em acumular capacidade, não em possuir o modelo.

### 5. O quadrante: mais inteligência com você

**O que o autor afirma.** "Você quer mais inteligência com você e não menos inteligência do que você" — "se você não entendeu isso ainda, ou você pausa o vídeo e começa de novo, ou esse mercado não é pra você". Limites: "você não pode competir aqui, no mercado vertical com a antrópica, não tem como, não existe, você vai perder"; "você não pode ficar aqui, porque aqui é o mercado onde é fácil fazer"; "a tua única opção é fazer algo que seja difícil de replicar".

**Interpretação / implicação.** O quadrante (referido mas não descrito verbalmente) opõe quem retém inteligência do negócio a quem a aluga; a frase "mais inteligência com você" é o critério de posicionamento.

### 6. Compressão do meio e a janela de tempo

**O que o autor afirma.** "Tanto a parte de cima, quanto a parte de baixo vão tentar entrar aqui." De cima: "a parte de cima vai entrar como agentes gerenciados, eles vão fornecer serviço, a antrópica e a OpenAI já estão aqui no Brasil fornecendo serviços" — "se o teu serviço é apenas um agente gerenciado, se é apenas uma API, eles vão roubar o teu mercado, é inevitável". De baixo: os consumidores disfarçados "ou vão sair do mercado, porque ele vai ficar muito competitivo, porque é muito fácil fazer, ou então eles vão tentar migrar pra cá" — mas "quanto mais tempo passar, mais difícil vai ser entrar aqui, porque quem tá aqui construindo vantagem competitiva, vai ter uma vantagem competitiva enorme de um, dois, três anos". Conclusão: "você tem que escolher hoje o que você quer, se você quer a conveniência, ou se você quer construir, de fato, o teu futuro através de especialidade".

### 7. A camada vertical e o ciclo virtuoso

**O que o autor afirma.** Sobre o modelo: "pode ser qualquer um, tanto faz aqui, eu vou usar o modelo que resolve o problema, com o melhor custo, melhor prazo, melhor contrato, tanto faz, briguem entre vocês, pra quem me fornece, não me interessa, eu não tô nesse jogo". Sobre o trabalho: "você tá preocupado em dados, processos, estado, integrações, regras, evals, ferramentas e feedback".

O modelo a imitar são os próprios produtores: "eles têm dados, processo, feedback, eles pegam isso aqui, retroalimentam isso aqui e criam uma melhor harness, ao longo do tempo" — por isso "se você quisesse construir uma ferramenta de harness de código hoje do zero, provavelmente você tem muito problema já de informação".

A regra do feedback: "soluções de IA, você não sabe como ela, de fato, funciona até você dar na mão do teu cliente"; "pegar esse feedback e voltar pra sua harness, a partir desse momento, você começa a construir um ciclo virtuoso, onde a tua harness começa a ficar melhor, ao longo do tempo".

O custo: "isso não é conveniente, isto é trabalho"; "você tem que começar a trocar essa chavinha mental de conveniência pra especialidade, e obviamente, se fosse fácil, todo mundo faria"; "pouca gente fala dessas coisas aqui, porque provavelmente ninguém faz"; "parece que quem tá construindo, vive no universo diferente de quem fala que tá construindo".

**Evidência.** O podcast com Guilherme, "que ele tem uma solução de IA vertical".

### 8. Duas empresas, o mesmo Claude — e o fim da primeira leva

**O que o autor afirma.** O padrão: "duas empresas usando o cloud lá, o Antropic. Botezinho de Whatsapp, esse é o padrão. O cloud chama o CSVzinho, lê e tal, envia a resposta." A alternativa: "você vai ter que ter integração histórico, regra de negócio, todas as coisas que acontecem ali, pra ele dar a resposta".

O diagnóstico de época: "nessa primeira leva de soluções de IA, se convencionou que é, ah não, se é IA respondendo, é a solução de IA. Só que essa época já passou." "Agora a gente precisa, de fato, criar soluções robustas de IA. Já acabou a época de que você ia vender um negocinho e ia dar certo." Exceção temporária: mercados "onde o público ainda é muito verde" — "você pode ser o revendedor dele, você pode se dar esse luxo, mas esse luxo vai acabar. Então, se você tá nesse mercado aí, mova-se para fora."

**Exemplo.** "Aqui no Brasil tem uma empresa que tem um monte de propaganda, onde eles fornecem assim, eu forneço milhares de modelos de IA por uma assinatura. Obviamente, isso funcionou dois anos atrás, porque o mercado era cru." Hoje, "se você tá na comunidade, o primeiro projeto que você faz lá, é construir exatamente a aplicação parecida. Não existe necessidade desse serviço mais." A empresa "fez um cash ali na hora", mas "para ele se ir para a próxima etapa, ele só tem a opção de vir para cá", porque "esse mercado consumidor vai ser completamente absorvido pelos produtores, e isso é inevitável, porque eles têm muito capital, tem tanto físico quanto intelectual".

### 9. Os três testes

**O que o autor afirma.** Um teste "para definir qual é o seu estado agora", porque "tudo que eu falei, se você não acompanha o negócio de perto, pode ser abstrato":

**Pergunta:** Se o modelo desaparecer, o que permanece?
**Resposta:** Se "permanece nada" ou "permanece a tua skill, só a skill que você fez lá", "então você tem um problema grande".

**Pergunta:** Se o fornecedor lançar uma função, o teu produto desaparece?
**Resposta:** "Isso tá acontecendo bastante no WhatsApp. A meta tá absorvendo todos os botes do WhatsApp. Eles estão criando feature, feature, feature. Se a meta lançar a feature lá, que o cara bota o número de telefone, ele bota um prompt e simplesmente funciona — o teu negócio desaparece."

**Pergunta:** Toda operação que acontece na sua solução de IA leva o seu sistema a uma melhoria?
**Resposta:** "Nós estamos no negócio de melhoria contínua. Não existe negócio de IA que você vende e vai embora, que você faz e vai lá, fiquei rico e vou pra praia. É um negócio de longo prazo. IA veio pra ficar. Não é um bandaidzinho que você bota ali e vai embora — isso aí, você vai fazer um cash agora. Só que a gente tá no negócio da recorrência, não no negócio da venda única." Se não tem isso, "você deveria começar a pensar em acumulação".

### 10. Os dois ativos

**O que o autor afirma.** "Os dois ativos principais" são ilustrados pelo podcast com Guilherme: "são dois fundadores, um cara vindo de negócio e um cara vindo da área técnica, e eles se encontram aqui no meio, exatamente, que eles estão construindo, que é a harness sob controle, sob medida para o problema vertical que eles têm."

*Inteligência de negócio.* "Você vai ter que entender do problema, do domínio, do processo." Dificuldade: "apesar de você estar na mesma área, cada empresa funciona de um jeito, apesar de ter o mesmo nome e o mesmo cargo. Então você vai ter que conseguir generalizar esses processos, e isso demanda tempo." Ponto de partida: "qual o negócio que você já conhece bem? Começa por ele."

*Capacidade de engenharia.* "Você vai ter que encontrar o seu par de engenharia, que vai se preocupar com a arquitetura da harness, com integração, com eval. Esse cara aqui vai trabalhar em conjunto com você o tempo inteiro. Ambos não ficam isolados, tanto na parte técnica quanto na parte de negócios. Vocês têm que se encontrar aqui, porque é isso que você vive ou morre." "O ciclo de melhoria precisa ser contínuo." "Não existe harness, não existe negócio vertical sem capacidade de engenharia. Sinto muito, caras."

### 11. A mensagem: capacidade específica e imersão

**O que o autor afirma.** "A capacidade específica precisa ser construída. Essa é a mensagem do vídeo." Começa "individualmente, através de estudo". "Você tem que entender onde está o dinheiro, e o custo desse dinheiro aqui é especialidade. Você tem que se tornar especialista em uma solução, mas não da boca pra fora. Você se torna mentalmente e você se torna materialmente."

Método: "ler livro daquele mercado", "ir em evento daquele mercado", "em palestra" — "nem todo lugar que você vai, você precisa vender"; em vez de "summit geral, que fala de todos os assuntos", se você "está no ramo da imobiliária, vai em todos os eventos de imobiliária, conversa com todas as pessoas de imobiliária, arruma alguém que trabalha em imobiliária". E do lado técnico: "não entender de todos os modelos, não é isso. Você tem que entender como construir uma harness. Por que o eval é importante? Por que o dado é importante? Por que o feedback é importante?"

Fechamento: "dinheiro você pode fazer de uma hora pra outra, mas no geral o que funciona é você vai acumulando patrimônio — no nosso caso, ativos que trazem vantagem competitiva e constroem um muro ao redor do que você faz." O "fake construtor que tentar entrar daqui a seis meses, daqui a um ano, na tua área, ele vai ser repelido, porque a tua vantagem competitiva vai ser tão grande que ele vai falar: cara, dá muito trabalho." "Se você tem medo de trabalho, essa área não é pra você. Essa área aqui é pra quem trabalha e constrói."

---

## Pensamento e visão de mundo do autor

- **Crença recorrente:** valor vem de trabalho acumulado e difícil de copiar, nunca de ideia ou conveniência; "se fosse fácil, todo mundo faria".
- **Pressuposto:** o modelo é e continuará sendo commodity; a diferenciação está sempre na camada ao redor.
- **Prioridade:** acumulação e recorrência sobre caixa imediato ("negócio de longo prazo", "não é venda única").
- **Atitude frente à concorrência:** realista sobre os produtores (não dá para competir com eles em modelo) e desdenhosa com os "falsos construtores".
- **Atitude frente ao trabalho:** o esforço é a barreira de entrada desejável; "essa área é pra quem trabalha e constrói".
- **Distinções recorrentes:** consumir vs construir; conveniência vs especificidade; falar que constrói vs construir; venda única vs recorrência; ideia vs ativo.
- **O que rejeita:** promessas de enriquecimento rápido, terceirização da tecnologia como estratégia, wrappers e revenda, comprar hardware como diferencial, especialização "da boca pra fora".

## Voz e expressão

Tom didático, direto e provocador, em primeira pessoa e com autoinclusão ("eu pago cloud code"). Frases curtas encerradas por "tá?", "correto?", "muito bem", "beleza". Diminutivos pejorativos para a solução rasa ("botezinho de WhatsApp", "CSVzinho", "negocinho", "bandaidzinho"). Vocabulário de engenharia usado sem definição (harness, eval, estado, open-weight, DGX). Ultimatos retóricos ("ou esse mercado não é pra você", "sinto muito, caras"). Certeza alta na tese; números apresentados como aproximações ("55%, mas poderia ser 70%").

## Relações entre ideias

- Ideia copiável → nenhuma vantagem → a vantagem só pode estar na harness (problema → solução).
- Produtores têm capital de escala → não se compete em modelo → o modelo vira commodity para o construtor (premissa → conclusão).
- Consumidores buscam conveniência → o meio só vence por especificidade → especificidade exige abandonar a conveniência (princípio → consequência).
- Agentes gerenciados comprimem o meio → só sobrevive quem tem algo que o produtor não tem → e isso não é modelo, é inteligência do negócio (causa → efeito).
- Feedback do uso real → harness melhora → vantagem cresce com o tempo → entrantes são repelidos (estratégia → resultado).
- Inteligência do negócio + capacidade de engenharia → harness sob controle → ciclo de melhoria contínua (ativos → sistema).

## Contradições, tensões e nuances

- **Conveniência aceita e rejeitada:** o autor usa e paga Claude Code/Codex; a distinção é entre consumir (aceitável) e construir o ativo (onde a conveniência é inimiga). Não é contradição, mas exige a qualificação.
- **Prazos diferentes:** a vantagem acumulada é "de um, dois, três anos"; o entrante é repelido "daqui a seis meses, daqui a um ano". Medem coisas diferentes, mas o vídeo não as concilia.
- **Modelo próprio:** aparece como nível mais alto de independência e, ao mesmo tempo, como "consumidor gourmet" se não houver inteligência vertical — a posse do modelo é neutra, o que conta é a harness.
- **Mercados verdes:** a revenda ainda funciona onde o público é "muito verde", mas "esse luxo vai acabar" — exceção com prazo, não regra.
- **Não resolvido:** quanto custa manter evals e feedback; se "a harness fica melhor" por aprendizado automático ou por trabalho do time; o que o fornecedor do modelo captura da inteligência do negócio quando oferece agentes gerenciados.

---

## Principais lições

### Ideias essenciais

- O modelo é trocável; a harness é o ativo.
- O mercado tem produtores, consumidores e um meio comprimido que só vence por especificidade.
- Construir é inconveniente por definição; a inconveniência é a barreira que protege.

### Princípios

- Nunca ter cabeça de consumidor ao construir.
- Ter mais inteligência com você, não menos.
- Fazer o que é difícil de replicar.
- Toda operação deve melhorar o sistema.
- Recorrência e acumulação, não venda única.

### Frameworks e modelos

- Harness = contexto · ferramentas · regras · memória · evals.
- Camada vertical = dados · processos · estado · integrações · regras · evals · ferramentas · feedback.
- Pirâmide produtores / construtores / consumidores.
- Cinco níveis: produto pronto → agente gerenciado → app + API → harness + ativos → modelo próprio.
- Três testes: modelo some? fornecedor lança feature? cada operação melhora?
- Dois ativos: inteligência do negócio + capacidade de engenharia.

### Implicações práticas

- Abandonar a conveniência na construção; escolher o vertical que já conhece; imergir no setor (livros, eventos, pessoas); mapear processos e exceções empresa a empresa; encontrar o par de engenharia; construir evals e o caminho de feedback; tratar o modelo como peça trocável.

### Citações memoráveis

- "Ideia qualquer um pode ter."
- "A única vantagem competitiva e capacidade vertical que você pode construir é construir a harness."
- "O modelo no fim é uma capacidade generalista que você vai poder trocar."
- "Briguem entre vocês pra quem me fornece, não me interessa, eu não tô nesse jogo."
- "Isso não é conveniente, isto é trabalho."
- "Se o modelo desaparecer, o que permanece?"
- "Nós estamos no negócio de melhoria contínua."
- "Não existe harness, não existe negócio vertical sem capacidade de engenharia. Sinto muito, caras."
- "A capacidade específica precisa ser construída. Essa é a mensagem do vídeo."
- "Essa área aqui é pra quem trabalha e constrói."

### Questões em aberto

- Qual o custo real de manter evals, observabilidade e ciclo de feedback numa operação pequena?
- Até onde a inteligência do negócio retida na harness é de fato protegida quando o próprio fornecedor do modelo oferece agentes gerenciados e observa o uso?
- A harness "melhora" sozinha ou é o time que a melhora a partir do feedback?
- O que são, concretamente, os "dois lugares" da inconveniência além dos dois ativos?
