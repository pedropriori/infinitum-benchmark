---
type: deep-dive
source_title: "IA Vertical - A Harness é MAIS importante que o Modelo"
source_url: https://youtu.be/GVtuSONhlA4
author: Ronnald Hawk
channel: "Mercado de IA (Ronnald Hawk | IA & Negócios)"
platform: youtube
duration: "19:02"
extracted: 2026-09-13
extracted_by: infinitum-watch (sessão Claude Code, passo 2-3)
transcript_source: srt-turboscribe (fornecido pelo Pedro) + auto-caption youtube
frames: 8 capturas de slide feitas pelo Pedro (não extraídas pela skill — vídeo > 15 min)
vault_item_id: null
lenses: [knowledge_extraction]
language: pt-BR
---

# IA Vertical — A Harness é MAIS importante que o Modelo (Ronnald Hawk)

> **Como ler este documento.** Cada seção separa duas vozes que nunca se misturam: `### O que Ronnald Hawk disse` reproduz o que o autor afirmou, com citações diretas e timestamp `[mm:ss]` da transcrição (SRT TurboScribe) e o texto literal dos slides quando houver; `### Aprofundamento` traz o contexto pesquisado ao vivo em 2026-09-13 (quem criou o conceito, o que a fonte primária diz, o que está em disputa), sempre com link. Interpretações minhas estão marcadas `[inferência]`. Nada foi adaptado à voz do Pedro nem a nenhum projeto — isso é papel de outro passo (ADR-005).

## 0. Ficha da fonte

Vídeo de 19 minutos, formato talking-head com slides. Ronnald Hawk se apresenta como "engenheiro de formação, mas empreendedor full time" `[01:02]` e afirma que o vídeo é a leitura **de negócio** de um vídeo técnico da Y Combinator sobre por que "a harness é mais importante do que o modelo" `[00:36–00:54]`. O canal é "Mercado de IA"; ele tem um segundo canal técnico e cita um vídeo próprio onde constrói uma harness para WhatsApp `[02:01–02:10]` e um podcast com "Guilherme", fundador de uma solução de IA vertical `[11:42–11:49, 15:13–15:31]`.

**Estrutura do argumento em uma linha:** o modelo é commodity trocável; o único ativo defensável de quem não é produtor de modelo é a harness construída em casa, alimentada por feedback contínuo, e isso exige duas capacidades humanas (negócio + engenharia) que não podem ser terceirizadas.

```
  PROMESSA (nicho + ideia + terceiriza + lucra)     ──► rejeitada [00:00–00:21]
          │
          ▼
  MODELO = capacidade generalista, trocável          [02:36–02:40]
  HARNESS = contexto·ferramentas·regras·memória·evals = "o muro"  [02:13–02:20]
          │
          ▼
  SHAPE DO MERCADO: produtores (escala) / construtores (especificidade) / consumidores (conveniência)
          │
          ▼
  5 GRAUS DE INDEPENDÊNCIA → alvo = nível 4 "harness + ativos"   [05:58–08:06]
          │
          ▼
  COMPRESSÃO DO MEIO: produtores descem (agentes gerenciados), ferramentas sobem   [08:45–09:45]
          │
          ▼
  A CAMADA VERTICAL: dados·processos·estado·integrações·regras·evals·ferramentas·feedback → ciclo virtuoso  [09:45–11:12]
          │
          ▼
  3 TESTES: modelo some? fornecedor lança feature? cada operação melhora o sistema?   [13:39–15:07]
          │
          ▼
  2 ATIVOS: inteligência do negócio + capacidade de engenharia, "harness sob controle"   [15:08–16:52]
          │
          ▼
  MENSAGEM: "a capacidade específica precisa ser construída" — especialidade é o custo do dinheiro  [16:55–17:19]
```

---

## 1. Modelo versus harness — "a distinção fundamental"

### O que Ronnald Hawk disse

A tese é enunciada nos primeiros dois minutos e sustentada pelo primeiro slide. A promessa que ele rejeita tem um "shape": "Escolha um nicho, cria uma solução e você pode terceirizar de qualquer jeito, a solução realmente não importa e lucra infinitamente" `[00:09–00:15]`. Contra isso: "ideia qualquer um pode ter, se a tua ideia é fácil de implementar, qualquer um pode implementar, você não tem nenhuma vantagem competitiva, a única vantagem competitiva e capacidade vertical que você pode construir, é construir a harness" `[01:45–01:59]`.

O que compõe a harness, na fala: "contexto, ferramentas, regras, memória e eval, esse aqui é o muro que você vai construir ao redor da sua solução, e esse muro não é construído com uma ideia apenas, é construído com trabalho" `[02:13–02:24]`. E a regra de propriedade: "esse trabalho de construir a harness não pode ser terceirizado, obviamente, partes do trabalho podem ser terceirizadas, mas o ativo tem que ser construído por você dentro da tua empresa, é isso que diferencia, você vai construir um ativo intelectual" `[02:24–02:36]`. O modelo, por contraste: "o modelo no fim é uma capacidade generalista que você vai poder trocar" `[02:36–02:40]`.

**Slide 1 — "A DISTINÇÃO FUNDAMENTAL / Modelo e harness"** (texto literal): `01 MODELO — capacidade generalista` → `02 HARNESS — contexto · ferramentas · regras · memória · evals` → `03 CAPACIDADE VERTICAL — problema específico`. Rodapé: **"O modelo fornece capacidade. A harness dá direção e finalidade."**

O público-alvo da crítica é nomeado: quem tem "a formação só de negócio" e "sempre entendeu o negócio em tecnologia como, os meus meninos lá, chama qualquer um, terceiriza" `[01:08–01:18]`; esses "adotaram isso quando o VibeCoding surgiu" e disseram "eu vou botar o Cloud Code, eu vou fazer tudo" `[01:18–01:28]`, sem entender que "se você está empreendendo, você não deve ter uma cabeça de consumidor" `[01:28–01:35]`.

### Aprofundamento: o termo "harness" e a tese "harness > modelo"

O vocabulário é recente e a atribuição é disputada. A [Wikipedia](https://en.wikipedia.org/wiki/Agent_harness) define agent harness como "the software infrastructure surrounding a large language model (LLM) that enables it to operate as an AI agent", resumido na fórmula **agent = model + harness**, e registra que "harness engineering" emergiu no início de 2026 — uns creditam um post de Mitchell Hashimoto (HashiCorp) de fevereiro de 2026, outros o "Anatomy of an Agent Harness" de Vivek Trivedy (LangChain); OpenAI, Thoughtworks e Anthropic publicaram relatórios de engenharia nas semanas seguintes ([aibuilderclub](https://www.aibuilderclub.com/blog/harness-engineering-agent-production-guide), [datanorth](https://datanorth.ai/blog/harness-engineering-the-complete-guide-to-ai-agent-scaffolding)). Os componentes canônicos nessas fontes são tool dispatch, memória/estado, sandbox, gestão de contexto e guardrails — próximos dos cinco de Ronnald, mas com "sandbox/execução" no lugar de "regras".

O vídeo da YC que ele diz ter assistido é, com alta probabilidade, o **YC Paper Club "Why The Harness Matters More Than The Model"**, publicado em 7 de setembro de 2026 (seis dias antes desta extração), com Seth Karten (Prime Agent), Jon Saad-Falcon (OpenJarvis) e Josh France/Regan Bell (QM, a harness interna da YC com ~50 agentes) — a alegação central de lá: "the same model weights that score 30% on ARC-AGI score 95% with a better harness" ([The Futurist](https://www.thefuturist.co/why-the-harness-matters-more-than-the-model-yc-paper-club/)). `[inferência]` A data bate com o "eu estava assistindo aqui no escritório esse vídeo da Y Combinator" `[00:36]`; ele não cita título nem link, então a identificação é provável, não confirmada.

A evidência empírica mais forte da tese, no momento, é da Nvidia: em agosto de 2026 a empresa reportou 100% no ARC-AGI-3 usando Claude Opus 5 com uma harness própria (AVO, com um componente "supervisor"), contra ~30% do mesmo modelo sem ela; a Databricks acrescentou que a escolha da harness pode dobrar o custo independentemente do modelo ([TechCrunch, 21/08/2026](https://techcrunch.com/2026/08/21/nvidia-just-showed-that-the-harness-not-the-ai-model-is-now-the-real-hero/)). Cabe a ressalva que o próprio ecossistema faz: esses resultados são em benchmarks de agentes de longo horizonte (jogos ARC, tarefas de código), não em qualquer aplicação — a generalização "harness > modelo" para um bot de cobrança é plausível, mas é extrapolação, não medida.

**Ponto de tensão que o vídeo não declara:** Ronnald critica quem vende "um curso de cloud code" para consumidores `[06:16–06:26]`, mas ele próprio opera uma comunidade paga que oferece um "Sistema de Chat IA Comercial e Harness" ([rhawk.pro/comunidade](https://www.rhawk.pro/comunidade)) e um vídeo "Criei uma Harness para Agentes de Whatsapp (Arquitetura Completa)" de abril de 2026 ([YouTube](https://www.youtube.com/watch?v=uezD0dRdz9Q)). Isso não invalida o argumento, mas o vídeo é também peça de posicionamento para esse produto — o leitor deve pesar o conselho "saia da conveniência, construa" sabendo que o autor vende o caminho.

---

## 2. O shape do mercado — produtores, construtores, consumidores

### O que Ronnald Hawk disse

"A maioria das pessoas é consumidor, elas buscam conveniência, então a primeira coisa que você deveria abandonar se você quer de fato entrar no mercado de IA vertical, é abandonar a conveniência" `[02:47–02:59]`. Ele se inclui: "eu não estou dizendo que você não deveria usar cloud code, codex, etc, eu pago cloud code, eu também busco conveniência, só que para construir o seu ativo ou a sua vantagem competitiva, você vai ter que sair da zona de conforto e buscar alguma inconveniência, e essa inconveniência está em dois lugares" `[02:59–03:18]` (os dois lugares são os dois ativos da seção 8).

**Produtores** (topo): "cloud, na antropic, open AI, o google, xai e meta" — Meta com "um asterisco" `[03:20–03:38]`. O que os define não é só o modelo: "capital intelectual, muito capital intelectual, eles conseguem treinar o modelo do zero, eles conseguem criar harness e eles tem muito capital financeiro" `[03:38–03:47]`; "constroem data centers enormes do dia para noite" `[03:49–03:54]`; e "fornecem seus modelos através de infraestrutura que não é deles, que é da amazon por exemplo, que é da azure" `[04:00–04:08]`. Conclusão: "esses caras estão no jogo diferente de nós, e esses caras são da escala" `[04:08–04:13]`.

**Consumidores** (base): "eu botei aqui 55%, mas poderia ser uns 70%" `[04:54–05:00]`. A prova: qualquer vídeo "opencloud, hermes, cloudcode" tem muitos views "porque a maioria das pessoas quer consumir apenas, elas não querem construir" `[05:04–05:17]`.

A jogada dos produtores sobre os consumidores: "eu uso o codex aqui, porque é conveniente para mim, se eu for pagar API direto, ela é mais cara do que eu pagar a assinatura da open AI, e eles estão na fase de reconhecimento da marca, esse é negócio one a one, eles estão fazendo com que você fique acostumado a harness dele, para que eventualmente você não tenha motivo para sair, já que está tudo lá" `[04:32–04:50]`.

**Construtores falsos:** "muitos dos consumidores estão disfarçados de construtores, pelo seguinte, eles estão pegando uma solução pronta, um produto pronto, e estão revendendo, no fundo, eles são apenas revendedores dos produtores, e em última instância eles vão ser descartados assim que o mercado pegar a próxima fase" `[05:17–05:36]`. A escolha: "se você quer ser só um atravessador, um representante, beleza, se você quer construir sua vantagem competitiva, a sua postura deve mudar de conveniência para especificidade" `[05:37–05:52]`.

**Slide 2 — "O SHAPE DO MERCADO / A cadeia da inteligência"**: pirâmide com `PRODUTORES — escala` no topo, `CONSTRUTORES — especificidade · 30%` no meio (com o cifrão, "$"), `CONSUMIDORES — conveniência · 55%` na base; eixo vertical rotulado `MAIS POSSE`.

### Aprofundamento: a categoria "IA vertical"

"Vertical AI" como categoria de investimento foi popularizada pela própria Y Combinator no episódio do Lightcone "Vertical AI Agents Could Be 10X Bigger Than SaaS" (dezembro de 2024), com Jared Friedman e outros sócios argumentando que agentes verticais substituem não só o software mas o trabalho operacional, podendo gerar empresas de US$300 bi ([YC Library](https://www.ycombinator.com/library/Lt-vertical-ai-agents-could-be-10x-bigger-than-saas), [Tech Startups](https://techstartups.com/2024/12/03/why-vertical-ai-agents-could-be-10x-bigger-than-saas-insights-from-y-combinator/)). Ronnald usa o termo como já assentado ("muito já foi falado sobre o mercado de IA vertical" `[00:00]`) — a novidade dele não é a categoria, é aplicar o argumento harness-versus-modelo ao posicionamento de quem entra nela.

Os percentuais 55% e 30% são declaradamente ilustrativos ("botei aqui 55%, mas poderia ser uns 70%") — não há fonte, e o vídeo não pretende que haja. `[inferência]` Vale ler a pirâmide como um argumento sobre atenção e margem, não como dado de mercado.

A observação sobre assinatura mais barata que API é verificável na prática dos produtores em 2026 (planos de consumo de Claude Code e Codex a preço fixo), mas a explicação "fase de reconhecimento de marca" é a leitura dele; explicações concorrentes (subsídio para coletar dados de uso, alavancar cache e batch, precificar por valor e não por token) não são discutidas no vídeo.

---

## 3. Os cinco graus de independência

### O que Ronnald Hawk disse

"Ao longo desse caminho, a gente tem aqui diferentes níveis de independência" `[05:56–06:01]`:

1. **Produto pronto.** "quem apenas usa um produto pronto, seja ele qual for, está no nível de dependência maior, então ele não tem saída, ele vai aceitar tudo que vier" `[06:01–06:11]`. O que esse público busca: "Conveniência e preço muito baixo, as margens aqui são muito comprimidas" `[06:12–06:16]`. Dá dinheiro? "você pode fazer muito dinheiro para esse público aqui, por exemplo, fazendo um curso de cloud code, e vender ele, rodar bastante tráfego, vai ter uma massa querendo consumir isso aqui, mas você vai ter que cobrar um preço baixinho" `[06:16–06:26]`; a desvantagem: "existe muita concorrência porque isso é fácil de fazer" `[06:27–06:31]`.
2. **Agente gerenciado.** "a Antropic começou a fornecer isso, a OpenAI, eu sei que o Linkchain também fornece" `[06:41–06:48]`; "você tem alguma customização a mais, só que você aluga toda a inteligência" `[06:50–06:55]`. O efeito: "Eles estão tentando comprimir esse cara aqui, mas obviamente eles não vão conseguir mastigar todo esse mercado, mas eles vão comprimir" `[06:56–07:02]`; logo, "não basta ter algo que a Antropic tem, você tem que ter algo de diferente, e obviamente não vai ser um modelo" `[07:04–07:10]`.
3. **App + API.** "você tem um app e chama uma API, aqui ao menos você tem um app, só que você não está construindo uma harness, você só está chamando, alguém pergunta uma coisa e chama a volta, mas você de fato não está construindo vantagem competitiva ao redor" `[07:11–07:22]`.
4. **Harness + ativos.** "onde a gente quer estar é aqui, harness mais ativos, a gente vai entrar nesses ativos agora, mas a própria harness já é um ativo" `[07:22–07:31]`.
5. **Modelo próprio.** "se você tiver dinheiro suficiente, ou o teu projeto fizer sentido, você pode comprar milhares de placas de vídeo e fornecer IA usando o modelo de terceiros, você baixa o modelo openweight e fornece, esse não é um trabalho barato, nem é um trabalho fácil, mas é possível" `[07:31–07:47]`. A objeção que ele antecipa: "Ah, Ronnald, mas aqui na minha empresa a gente já comprou um monte de DGX Spark, etc, mas a gente não constrói inteligência, então você é só um consumidor gourmet, porque o modelo você troca, não interessa, o que interessa pra gente aqui é a harness" `[07:48–08:06]`.

**Slide 3 — "DO USO À PRODUÇÃO / Graus de independência"** (eixo `MENOR CONTROLE → MAIOR CONTROLE`): `01 PRODUTO PRONTO — usa capacidade` · `02 AGENTE GERENCIADO — configura capacidade` · `03 APP + API — constrói aplicação` · `04 HARNESS + ATIVOS — acumula capacidade` (destacado) · `05 MODELO PRÓPRIO — produz capacidade`. Rodapé: **"A propriedade começa antes da posse do modelo."**

`[inferência]` O rodapé do slide corrige uma leitura ingênua da escada: o nível 5 (ter o modelo) fica à direita no eixo de controle, mas o vídeo não o trata como alvo — "posse do modelo" sem inteligência vertical é o "consumidor gourmet". O alvo é o 4; o 5 só interessa se acumulado sobre o 4 (ver o quadrante da seção 4).

### Aprofundamento: agentes gerenciados existem mesmo, e desde abril de 2026

O nível 2 não é hipótese. A Anthropic lançou **Claude Managed Agents** em beta público em 8–9 de abril de 2026: API hospedada com sandbox, sessões longas, permissões escopadas, execução de ferramentas e tracing, cobrada a tarifa de token mais US$0,08 por sessão-hora, com Notion, Rakuten, Sentry e Asana em produção ([InfoQ](https://www.infoq.com/news/2026/05/code-with-claude/), [pasqualepillitteri.it](https://pasqualepillitteri.it/en/news/755/anthropic-managed-agents-cowork-ga-april-9-2026), [opslyft](https://www.opslyft.com/blog/anthropic-managed-agents)). A promessa declarada é "de protótipo a produção em dias, não meses" — exatamente o produto que compete com quem está no nível 3 (app + API). A OpenAI e a LangChain têm ofertas equivalentes, como o vídeo diz.

O "DGX Spark" citado na objeção é a estação de trabalho pessoal de IA da Nvidia (Grace Blackwell, lançada em 2025) — uma máquina para rodar modelos open-weight localmente. `[inferência]` A objeção "compramos DGX" é plausivelmente uma cena real das conversas que ele diz ter com empreendedores `[00:57–01:00]`; o vídeo não a atribui a ninguém.

---

## 4. O quadrante — tecnologia versus inteligência do negócio

### O que Ronnald Hawk disse

"O que nos leva a esse quadrante aqui, se você não entender isso, aí não tem mais o que fazer, que é, você quer mais inteligência com você e não menos inteligência do que você" `[08:06–08:19]`. A consequência: "se você não entendeu isso ainda, ou, duas opções, você pausa o vídeo e começa de novo, ou esse mercado não é pra você" `[08:20–08:26]`. E o limite: "você não pode competir aqui, no mercado vertical com a antrópica, não tem como, não existe, você vai perder, você não pode ficar aqui, porque aqui é o mercado onde é fácil fazer, a tua única opção é fazer algo que seja difícil de replicar" `[08:27–08:45]`.

**Slide 4 — "INDEPENDÊNCIA E DIFERENCIAÇÃO / Tecnologia e inteligência do negócio"**: eixo vertical `QUANTO DA TECNOLOGIA VOCÊ CONTROLA?` (menos → mais), eixo horizontal `QUANTO DA INTELIGÊNCIA DO NEGÓCIO FICA COM VOCÊ?` (menos → mais). Quatro posições, texto literal:

- `WRAPPER SOBRE API — Aluga o modelo. Pouca inteligência se acumula no sistema.` (baixo-esquerda)
- `MODELO PRÓPRIO SEM INTELIGÊNCIA VERTICAL — Controla o modelo. A capacidade continua genérica.` (alto-esquerda)
- `IA VERTICAL SOBRE API — Aluga o modelo. A inteligência do negócio permanece no sistema.` (baixo-direita, **destacado**)
- `SISTEMA VERTICAL + MODELO PRÓPRIO — Controla o modelo e a inteligência do negócio.` (alto-direita)

Rodapé: **"O modelo define o eixo vertical. A harness com ativos próprios leva o negócio para a direita."**

`[inferência]` Este é o slide mais preciso do vídeo e o que a fala menos explica: o eixo que importa é o horizontal. "IA vertical sobre API" (alugar o modelo, reter a inteligência) é o alvo realista; subir para "modelo próprio" só vale depois de estar à direita. É a formalização do "consumidor gourmet" da seção 3.

### Aprofundamento: "difícil de replicar" na literatura de estratégia

`[inferência]` A frase "a tua única opção é fazer algo que seja difícil de replicar" é a forma coloquial do que a estratégia clássica chama de recurso valioso, raro e inimitável (a visão baseada em recursos, Barney 1991) e do que o discurso de startups chama de *moat*. O vídeo não cita nenhuma dessas fontes; o argumento é apresentado como observação de mercado, não como teoria. Não há controvérsia a registrar aqui — a disputa real é empírica (quanto de "inteligência do negócio" de fato fica retida numa harness quando o fornecedor do modelo também vende harness, ver seção 5).

---

## 5. Compressão do nível intermediário

### O que Ronnald Hawk disse

"tanto a parte de cima, quanto a parte de baixo vão tentar entrar aqui, a parte de cima vai entrar como agentes gerenciados, eles vão fornecer serviço, a antrópica e a OpenAI já estão aqui no Brasil fornecendo serviços, por exemplo, e tem a chance de você estar perdendo clientes pra eles, se o teu serviço é apenas um agente gerenciado, se é apenas uma API, eles vão roubar o teu mercado, é inevitável" `[08:48–09:11]`.

Da base: "Muitos desses consumidores disfarçados de construtores, ou vão sair do mercado, porque ele vai ficar muito competitivo, porque é muito fácil fazer, ou então eles vão tentar migrar pra cá, só que, quanto mais tempo passar, mais difícil vai ser entrar aqui, porque quem tá aqui construindo vantagem competitiva, vai ter uma vantagem competitiva enorme de um, dois, três anos, que esse cara aqui vai ter muita dificuldade de replicar" `[09:13–09:36]`. "definitivamente, você tem que escolher hoje o que você quer, se você quer a conveniência, ou se você quer construir, de fato, o teu futuro através de especialidade" `[09:36–09:45]`.

**Slide 5 — "PRESSÃO NAS DUAS DIREÇÕES / Compressão do nível intermediário"**: `PRODUTORES — modelos + agentes + produtos` (em cima) → `CONSTRUTORES — especificidade` (caixa destacada no meio) ← `CONSUMIDORES — ferramentas cada vez mais capazes` (embaixo). Rodapé: **"O meio só consegue vencer por especificidade."**

### Aprofundamento: a pressão de cima é documentada; a de baixo também

De cima, ver os Managed Agents (seção 3). De baixo, o exemplo que o próprio vídeo usa mais adiante — a Meta absorvendo bots de WhatsApp — aconteceu: o **Meta Business Agent** foi lançado globalmente em 3 de junho de 2026, "handling FAQ responses, product recommendations, and appointment bookings without any extra software", com mais de um milhão de empresas testando antes do rollout ([TechCrunch, 03/06/2026](https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/), [WhatsApp for Business](https://whatsappbusiness.com/blog/introducing-meta-business-agent-ai/)). Os fornecedores de plataformas de bots respondem exatamente com o argumento do vídeo: o agente nativo cobre o caso simples, e "once a support operation grows past the scope of the native agent, a dedicated AI agent is needed" ([Sleekflow](https://sleekflow.io/blog/meta-whatsapp-business-ai-vs-ai-agents)) — ou seja, a defesa é especificidade e integração, não o modelo.

---

## 6. A camada vertical e o ciclo virtuoso

### O que Ronnald Hawk disse

Sobre o modelo: "Você tem um modelo, capacidade genérica, pode ser qualquer um, tanto faz aqui, eu vou usar o modelo que resolve o problema, com o melhor custo, melhor prazo, melhor contrato, tanto faz, briguem entre vocês, pra quem me fornece, não me interessa, eu não tô nesse jogo" `[09:48–10:02]`.

Sobre o que ocupa a atenção: "você tá preocupado em dados, você tá preocupado em processos, estado, integrações, regras, evals, ferramentas e feedback" `[10:02–10:15]`.

O ciclo: "Você vai fazer exatamente como as empresas estão fazendo, que te fornece harness, eles têm tudo isso, eles desenvolveram a capacidade, por exemplo, de fazer código, eles têm dados, processo, feedback, eles pegam isso aqui, retroalimentam isso aqui e criam uma melhor harness, ao longo do tempo" `[10:17–10:33]`. O exemplo do custo de entrada: "se você quisesse construir uma ferramenta de harness de código hoje do zero, provavelmente você tem muito problema já de informação, porque a quantidade de informação que eles têm sobre o problema e como as pessoas usam, seria muito difícil você conseguir replicar" `[10:33–10:47]`.

A regra do feedback: "soluções de IA, você não sabe como ela, de fato, funciona até você dar na mão do teu cliente, você precisa dar a solução na mão do teu cliente, você precisa ver como é que é o uso, pegar esse feedback e voltar pra sua harness, a partir desse momento, você começa a construir um ciclo virtuoso, onde a tua harness começa a ficar melhor, ao longo do tempo, você começa a construir uma vantagem competitiva, que fica muito difícil pra alguém entrar naquele mercado" `[10:47–11:12]`. E o preço: "isso não é conveniente, isto é trabalho" `[11:12–11:14]`; "você tem que começar a trocar essa chavinha mental de conveniência pra especialidade, e obviamente, se fosse fácil, todo mundo faria" `[11:22–11:30]`; "Parece que quem tá construindo, vive no universo diferente de quem fala que tá construindo" `[11:49–11:54]`.

**Slide 6 — "ONDE O VALOR SE ACUMULA / A camada vertical"**: `MODELO — capacidade genérica` → `HARNESS` (com o rótulo `AQUI ESTÁ O OURO`) contendo oito caixas: `DADOS · ESTADO · REGRAS · FERRAMENTAS / PROCESSOS · INTEGRAÇÕES · EVALS · FEEDBACK` → `CAPACIDADE SOBRE UM PROBLEMA`. Rodapé: **"A especialização se acumula dentro do sistema."**

`[inferência]` O vídeo usa duas decomposições da harness sem dizer que são a mesma coisa em granularidades diferentes: cinco componentes no slide 1 (contexto, ferramentas, regras, memória, evals — a "arquitetura") e oito no slide 6 (dados, estado, regras, ferramentas, processos, integrações, evals, feedback — "onde o valor se acumula"). "Memória" e "contexto" do primeiro correspondem a "dados" e "estado" do segundo; "processos", "integrações" e "feedback" só aparecem no segundo. Não é contradição, mas quem for citar "os componentes da harness segundo Ronnald" precisa dizer qual lista.

### Aprofundamento: o ciclo de feedback é o núcleo de "harness engineering" nas fontes primárias

A versão de Hashimoto (fevereiro de 2026), segundo a Wikipedia, é literalmente uma disciplina de feedback: "engineering a permanent fix into an agent's environment each time it makes a mistake". A Thoughtworks (Birgitta Böckeler) separa a harness em "guides" (que direcionam antes da ação) e "sensors" (que observam o resultado) — a segunda metade é o que Ronnald chama de evals + feedback ([Wikipedia](https://en.wikipedia.org/wiki/Agent_harness)). O exemplo do "custo de informação" para construir uma harness de código do zero é consistente com o que a Anthropic e a OpenAI publicaram sobre suas próprias ferramentas de código — a vantagem vem do volume de uso observado, não de um modelo melhor. `[inferência]` A tese de Ronnald é essencialmente a de Hashimoto aplicada a negócio: o ativo não é a harness parada, é a harness que muda a cada erro observado.

---

## 7. "Duas empresas, o mesmo Claude" — o exemplo do wrapper

### O que Ronnald Hawk disse

"A maioria vai fazer isso aqui, por exemplo, duas empresas usando o cloud lá, o Antropic, Botezinho de Whatsapp, esse é o padrão, O cloud chama o CSVzinho, lê e tal, envia a resposta" `[11:59–12:10]`. A alternativa: "Se você quer construir algo duradouro e que você vai criar vantagem competitiva, ele tá aqui, e aí o que que você vai ter? Você vai ter que ter integração histórico, regra de negócio, todas as coisas que acontecem ali, pra ele dar a resposta" `[12:10–12:23]`.

O diagnóstico de época: "nessa primeira leva de soluções de IA, se convencionou que é, ah não, se é IA respondendo, é a solução de IA. Só que essa época já passou, se você ainda não percebeu. Agora a gente precisa, de fato, criar soluções robustas de IA. Já acabou a época de que você ia vender um negocinho e ia dar certo" `[12:23–12:39]`. A exceção e o prazo: "Isso vai dar certo para alguns mercados, onde o público ainda é muito verde, aí você pode ser o revendedor dele, você pode se dar esse luxo, mas esse luxo vai acabar. Então, se você tá nesse mercado aí, mova-se para fora" `[12:39–12:54]`.

O caso brasileiro: "Aqui no Brasil tem uma empresa que tem um monte de propaganda, onde eles fornecem assim, eu forneço milhares de modelos de IA por uma assinatura. Obviamente, isso funcionou dois anos atrás, porque o mercado era cru. Se você tá na comunidade, o primeiro projeto que você faz lá, é construir exatamente a aplicação parecida. Não existe necessidade desse serviço mais" `[12:55–13:12]`; "ele fez um cash ali na hora. Só que, para ele se ir para a próxima etapa, ele só tem a opção de vir para cá, Porque esse mercado consumidor vai ser completamente absorvido pelos produtores, e isso é inevitável, Porque eles têm muito capital, tem tanto físico quanto intelectual" `[13:17–13:37]`.

**Slide 7 — "O MESMO INSUMO, DOIS NEGÓCIOS / Duas empresas, o mesmo Claude"**: à esquerda, `WRAPPER · 30%`: `CSV → CLAUDE → WHATSAPP — envia mensagens`. À direita, `IA VERTICAL · 70%`: entradas `ERP · HISTÓRICO · ACORDOS · REGRAS · LGPD` → `HARNESS (capacidade própria)` → `MESMO CLAUDE` → saídas `NEGOCIAÇÃO · AÇÕES · LOGS · RESULTADOS + EVALS`, com uma seta de `FEEDBACK` voltando das saídas para a harness. Rodapé: **"Uma envia mensagens. A outra opera parte da cobrança."**

`[ABERTO]` Os rótulos "30%" e "70%" no slide 7 não são explicados na fala. Podem ser distribuição de esforço, de valor capturado, ou eco dos percentuais da pirâmide (30% construtores) — o vídeo não diz. Não atribuir significado.

`[inferência]` Este slide é o único lugar onde a "inteligência do negócio" ganha nomes concretos: ERP, histórico, acordos, regras, LGPD como entradas; negociação, ações, logs, resultados+evals como saídas. É o exemplo de cobrança (a empresa da direita "opera parte da cobrança"), provavelmente o domínio da harness de WhatsApp do outro canal.

### Aprofundamento: o "agregador de modelos" e o custo de replicar

A empresa brasileira de "milhares de modelos por uma assinatura" não é nomeada e não há como verificar sem inventar — fica como afirmação do autor. O ponto estrutural é verificável: interfaces multi-modelo se tornaram trivial de construir (o próprio vídeo diz que é "o primeiro projeto" de quem entra na comunidade dele), e é isso que define o nível 1–3 da escada: a facilidade de replicar é a medida da fragilidade.

---

## 8. Os três testes de sobrevivência

### O que Ronnald Hawk disse

Ele introduz o bloco como diagnóstico: "Um teste que você pode fazer para definir qual é o seu estado agora, Como que eu ajudo alguém que tá vendo esse vídeo aqui, a entender onde ele tá? Porque tudo que eu falei, se você, de repente, não acompanha o negócio de perto, pode ser abstrato" `[13:39–13:53]`.

**Teste 1 — o modelo some.** "Se o modelo desaparecer, o que permanece? Então, sei lá, você usa a Antropic aí, chama o Cloud de Cloudin e toda aquela coisa. Se o modelo desaparecer, o que permanece? Permanece nada? Permanece a tua skill? Só a skill que você fez lá? Então, você tem um problema grande" `[13:55–14:08]`.

**Teste 2 — o fornecedor lança a feature.** "se o fornecedor lançar uma função, o teu produto desaparece, isso tá acontecendo bastante no WhatsApp. A meta tá absorvendo todos os botes do WhatsApp, correto? Eles estão criando feature, feature, feature. Se a meta é lançar a feature lá, que o cara bota o número de telefone, ele bota um prompt e simplesmente funciona. O que vai acontecer? O teu negócio desaparece" `[14:08–14:28]`.

**Teste 3 — cada operação melhora o sistema.** "E, o principal aqui, toda operação que acontece na sua solução de IA, leva o seu sistema a uma melhoria? Nós estamos no negócio de melhoria contínua. Não existe negócio de IA que você vende e vai embora. Que você faz e vai lá, fiquei rico e vou pra praia. Não existe. É um negócio de melhoria contínua. Esse é um negócio de longo prazo. IA veio pra ficar. Não é uma solução que você, é um bandaidzinho que você bota ali e vai embora, Isso aí, você vai fazer um cash agora. Só que a gente tá no negócio da recorrência, não no negócio da venda única" `[14:31–15:00]`. Conclusão: "se você não tem isso, você também tem um problema e você deveria começar a pensar em acumulação" `[15:03–15:07]`.

Não há slide específico para os três testes nas capturas fornecidas.

### Aprofundamento: os testes 1 e 2 têm precedente; o 3 é o que distingue o vídeo

O teste 2 é a versão IA do "platform risk" clássico (o risco de construir sobre a plataforma de outro que pode absorver sua função) e, como visto na seção 5, o caso WhatsApp materializou-se em junho de 2026. O teste 1 é a formulação de negócio da fórmula agent = model + harness: se agent − model = 0, não há harness.

`[inferência]` O teste 3 é o mais exigente e o menos comum na literatura de negócios, porque não é sobre defesa e sim sobre desenho: exige que o sistema tenha instrumentação (logs, evals) e um caminho de retorno (feedback → regras/contexto/evals) embutidos desde o início. É também o único dos três que uma harness pode falhar mesmo sendo proprietária — uma harness estática passa nos testes 1 e 2 e reprova no 3.

---

## 9. Os dois ativos e a "harness sob controle"

### O que Ronnald Hawk disse

"aqui, os dois ativos, os dois ativos principais, você vai construir" `[15:08–15:13]`. O caso: "o podcast que eu fiz aqui, A conversa que eu tive com o Guilherme. É um exemplo muito legal disso aqui, porque, são dois fundadores, um cara vindo de negócio e um cara vindo da área técnica. E eles se encontram aqui no meio, exatamente, que eles estão construindo. Que é a Harness Sob Controle Sob Medida para o problema vertical que eles têm" `[15:13–15:31]`.

**Inteligência do negócio:** "você vai ter que construir inteligência de negócio. Você vai ter que entender do problema, você vai ter que entender do domínio, você vai ter que entender do processo" `[15:31–15:37]`. A dificuldade: "apesar da, você tá na mesma área, cada empresa funciona de um jeito, apesar de ter o mesmo nome e o mesmo cargo. Então, você vai ter que conseguir generalizar esses processos, vai ter que entender isso muito bem e isso demanda tempo" `[15:38–15:56]`. O conselho de partida: "se você tem uma cabeça comercial? Cara, qual o negócio que você já conhece bem? Existe algum negócio que você já conhece bem? Começa por ele" `[15:56–16:04]`.

**Capacidade de engenharia:** "de preferência, você vai ter que encontrar o seu par de engenharia, que vai se preocupar com a arquitetura da Harness, com integração, com eval. Esse cara aqui vai trabalhar em conjunto com você o tempo inteiro. Ambos esses caras aqui não ficam isolados, tanto na parte técnica quanto na parte negócios. Vocês têm que se encontrar aqui, porque é isso que você vive ou morre" `[16:05–16:28]`. "o ciclo de melhoria precisa ser contínuo. Você vai criar esses dois ativos, tanto a inteligência de negócio quanto a capacidade de engenharia. Não existe Harness, não existe negócio vertical sem capacidade de engenharia. Sinto muito, caras" `[16:40–16:52]`.

**Slide 8 — "PROPRIEDADE EXIGE DUAS CAPACIDADES / Os dois ativos da IA vertical"**:

- `01 INTELIGÊNCIA DO NEGÓCIO`: `+ problema + domínio` · `+ processos + exceções` · `+ dados + contexto` · `+ critérios de resultado` · `+ cliente + distribuição`
- Centro, `CONTROLE DA EVOLUÇÃO — HARNESS SOB CONTROLE`: `manter · avaliar · adaptar · operar · substituir partes`
- `02 CAPACIDADE DE ENGENHARIA`: `+ arquitetura da harness` · `+ integrações + contratos` · `+ evals + observabilidade` · `+ operação + versionamento` · `+ equipe + conhecimento`

Rodapé: **"Ter os ativos sem conseguir evoluir o sistema não basta."**

`[inferência]` Os cinco verbos do centro do slide 8 (manter, avaliar, adaptar, operar, substituir partes) são a definição operacional de "sob controle" que a fala não dá; "substituir partes" é a versão de engenharia do "modelo trocável" — a harness precisa ser modular o suficiente para trocar o modelo (ou qualquer outra parte) sem perder o resto. E "critérios de resultado" na coluna de negócio é o par de "evals + observabilidade" na coluna de engenharia: quem define o que é "certo" é o negócio; quem mede é a engenharia.

### Aprofundamento: o par negócio + engenharia

`[inferência]` A tese de que verticais exigem um fundador de domínio e um técnico é o padrão que a YC descreve no episódio de vertical AI (seção 2) e o que investidores de verticais em geral repetem; o vídeo a apresenta a partir de um caso próprio (Guilherme), não de dados. O argumento novo é o do slide: os dois ativos não bastam sem a capacidade de *evoluir* o sistema — o que liga esta seção ao teste 3.

---

## 10. A mensagem — especialidade como custo do dinheiro

### O que Ronnald Hawk disse

"A capacidade específica precisa ser construída. Essa é a mensagem do vídeo. Você precisa construir a capacidade específica. Você começa construindo essa capacidade específica individualmente, através de estudo" `[16:55–17:04]`. "você tem que entender onde está o dinheiro. E o custo desse dinheiro aqui é especialidade. Você tem que se tornar especialista em uma solução, mas não da boca pra fora. Não fala assim, eu sou um fulano de tal, do mercado tal. Não. Você se torna, mentalmente, e você se torna materialmente" `[17:14–17:32]`.

O método de imersão: "Você vai entender aquele mercado mais do que ninguém. Você vai começar a ler livro daquele mercado. Você vai em evento daquele mercado. Você vai em palestra. Nem todo lugar que você vai, você precisa vender. Por exemplo, aqui no Brasil tem muito aqueles summit geral, que fala de todos os assuntos. De repente você não precisa ir nesse, mas tem, sei lá, você está no ramo da imobiliária. Cara, vai em todos os eventos de imobiliária. Conversa com todas as pessoas de imobiliária. arruma alguém que trabalha em imobiliária. Conversa com o cara. Você tem que entender tudo desse mercado" `[17:35–18:07]`.

E o lado técnico, com o limite: "você tem que entender tudo de engenharia. Você tem que entender tudo de IA. Você tem que entender, não entender de todos os modelos. Não é isso. Você tem que entender como construir uma harness. Por que que o EVAL é importante? Por que que o DADO é importante? Por que o FEEDBACK é importante? É aí que você vai construir a tua vantagem competitiva" `[18:07–18:22]`.

Fechamento: "Dinheiro, você pode fazer de uma hora pra outra. Beleza. Mas, no geral, o que funciona é você vai acumulando patrimônio. No nosso caso aqui, você vai acumulando ativos. Ativos que trazem vantagem competitiva e constroem um muro ao redor do que você faz. Cada novo construtor, O fake construtor que está aqui, que na verdade é um consumidor que tentar entrar aqui, daqui a seis meses, daqui a um ano, na tua área, ele vai ser repelido, porque a tua vantagem competitiva vai ser tão grande que ele vai falar assim, cara, dá muito trabalho, E se você tem medo de trabalho, essa área não é pra você. Essa área aqui é pra quem trabalha e constrói" `[18:25–19:01]`.

`[inferência]` Note a inconsistência de prazo, sem consequência para o argumento: na seção 5 a vantagem acumulada é de "um, dois, três anos" `[09:31]`; aqui o entrante é repelido "daqui a seis meses, daqui a um ano" `[18:48]`. São horizontes diferentes de coisas diferentes (tamanho da vantagem versus quando o entrante desiste), mas quem citar deve escolher.

---

## 11. Vocabulário do autor (como ele usa)

- **Harness** — o "muro" de contexto, ferramentas, regras, memória e evals ao redor do modelo; ativo intelectual construído dentro da empresa.
- **Consumidor / cabeça de consumidor** — quem busca conveniência; inclui empreendedores que terceirizam a tecnologia.
- **Construtor falso / consumidor disfarçado de construtor / atravessador / representante** — quem revende produto de produtor sem construir nada ao redor.
- **Produtor** — Anthropic, OpenAI, Google, xAI, Meta: quem tem capital intelectual e financeiro para treinar modelos e construir harness em escala.
- **Consumidor gourmet** — quem compra hardware (DGX) e roda modelos abertos sem construir inteligência vertical.
- **Agente gerenciado** — a oferta dos produtores que "aluga toda a inteligência"; nível 2 da escada.
- **Conveniência versus especificidade / especialidade** — o eixo moral do vídeo; "trocar a chavinha mental".
- **Ciclo virtuoso / melhoria contínua / acumulação** — o feedback do cliente voltando para a harness; "negócio da recorrência, não da venda única".
- **Bandaidzinho / negocinho / botezinho de WhatsApp / CSVzinho** — diminutivos para a solução rasa da "primeira leva".
- **Harness sob controle sob medida** — a harness dos dois fundadores (Guilherme); no slide, "manter · avaliar · adaptar · operar · substituir partes".

Tom: direto, imperativo, com bordões de fechamento ("tá?", "correto?", "muito bem"), provocação explícita ao público ("ou esse mercado não é pra você", "sinto muito, caras", "se você tem medo de trabalho, essa área não é pra você") e autoinclusão nas críticas ("eu pago cloud code"). Fala de negócio com vocabulário de engenharia sem explicar os termos (eval, estado, harness) — assume audiência que já os conhece.

---

## 12. Síntese aplicável — guia de estudo

Como usar cada peça do vídeo, na ordem em que elas se encadeiam. Tudo aqui é derivado do que o autor disse; onde é leitura minha está marcado.

1. **Diagnóstico de posição (5 minutos).** Responda os três testes `[13:55–15:07]` por escrito para a sua solução: (a) se o modelo sumir amanhã, o que fica de código, dado, regra e eval? (b) que feature de Meta/Anthropic/OpenAI tornaria seu produto redundante, e quanto do produto sobreviveria? (c) o que muda no sistema depois de cada uso real — nada, ou algo rastreável? Se (a) = "só o prompt/skill" ou (c) = "nada", você está nos níveis 1–3 da escada.
2. **Localize-se no quadrante (slide 4).** O eixo que importa é o horizontal: quanto da inteligência do negócio fica *no sistema* (não na cabeça do fundador). Alvo realista: "IA vertical sobre API". Não gaste em modelo próprio antes de estar à direita.
3. **Inventarie a harness pelas oito caixas do slide 6.** Para cada uma (dados, estado, regras, ferramentas, processos, integrações, evals, feedback) escreva o que existe hoje e o que está só na promessa. `[inferência]` As duas últimas — evals e feedback — são as que separam uma harness estática de uma que passa no teste 3; se estão vazias, comece por elas.
4. **Faça o modelo trocável de verdade** (teste 1 + "substituir partes" do slide 8): nome do modelo em configuração, nunca em código; contrato de entrada/saída independente do fornecedor; um eval que roda igual com qualquer modelo — é isso que transforma "briguem entre vocês" `[09:56]` de bravata em fato.
5. **Desenhe o caminho de retorno do feedback** antes de escalar: onde o uso real é observado (logs), como vira medida (evals), e quem/o que altera regras e contexto em resposta. Sem esse caminho, "melhoria contínua" é intenção.
6. **Escolha o vertical pelo que você já conhece** `[15:56–16:04]` e vá "materialmente" fundo `[17:27]`: livros, eventos e pessoas do setor, não summits gerais. Registre processos e exceções por empresa — "cada empresa funciona de um jeito apesar de ter o mesmo nome e o mesmo cargo" `[15:44–15:49]` — antes de generalizar.
7. **Monte o par negócio + engenharia** e mantenha os dois no mesmo ciclo `[16:05–16:28]`: o negócio define critérios de resultado, a engenharia os transforma em evals e observabilidade (slide 8, colunas espelhadas).
8. **Pese o conselho pela fonte.** O autor vende comunidade e curso de harness; o argumento é consistente com YC, Nvidia e a literatura de harness engineering de 2026, mas os números do vídeo (55%, 30%, 70%, "1, 2, 3 anos") são ilustrativos e não devem ser citados como dado.

### Perguntas que o vídeo deixa em aberto `[ABERTO]`

- Quanto custa, em tempo e dinheiro, manter evals e observabilidade numa operação pequena — o vídeo diz que é "trabalho", não diz quanto.
- Em que ponto a "inteligência do negócio retida no sistema" deixa de ser replicável pelo próprio fornecedor do modelo, que também vê o uso (Managed Agents com tracing) — o vídeo assume que o fornecedor não captura o domínio; isso é discutível.
- O que significam os 30%/70% do slide 7.
- Se a harness "que fica melhor a cada uso" é uma que aprende automaticamente ou uma que o time altera a partir do feedback — o vídeo usa as duas leituras sem distinguir.

---

## Fontes consultadas no aprofundamento (2026-09-13)

- [Agent harness — Wikipedia](https://en.wikipedia.org/wiki/Agent_harness)
- [Why The Harness Matters More Than The Model | YC Paper Club — The Futurist](https://www.thefuturist.co/why-the-harness-matters-more-than-the-model-yc-paper-club/)
- [Nvidia just showed that the harness, not the AI model, is now the real hero — TechCrunch, 2026-08-21](https://techcrunch.com/2026/08/21/nvidia-just-showed-that-the-harness-not-the-ai-model-is-now-the-real-hero/)
- [Harness Engineering: What OpenAI and Anthropic Changed — AI Builder Club](https://www.aibuilderclub.com/blog/harness-engineering-agent-production-guide)
- [What is Harness Engineering? — DataNorth](https://datanorth.ai/blog/harness-engineering-the-complete-guide-to-ai-agent-scaffolding)
- [Anthropic's Code with Claude Announces Managed Agents — InfoQ, 2026-05](https://www.infoq.com/news/2026/05/code-with-claude/)
- [Anthropic Launches Managed Agents and Claude Cowork GA — 2026-04-09](https://pasqualepillitteri.it/en/news/755/anthropic-managed-agents-cowork-ga-april-9-2026)
- [Anthropic Managed Agents: Pricing — Opslyft](https://www.opslyft.com/blog/anthropic-managed-agents)
- [Meta's AI agent for WhatsApp Business is now available globally — TechCrunch, 2026-06-03](https://techcrunch.com/2026/06/03/metas-ai-agent-for-whatsapp-business-is-now-available-globally/)
- [Conversations 2026: Introducing Meta Business Agent on WhatsApp — WhatsApp for Business](https://whatsappbusiness.com/blog/introducing-meta-business-agent-ai/)
- [Meta WhatsApp Business AI vs. AI Agents — Sleekflow](https://sleekflow.io/blog/meta-whatsapp-business-ai-vs-ai-agents)
- [Vertical AI Agents Could Be 10X Bigger Than SaaS — YC Library](https://www.ycombinator.com/library/Lt-vertical-ai-agents-could-be-10x-bigger-than-saas)
- [Why vertical AI agents could be 10X bigger than SaaS — Tech Startups, 2024-12-03](https://techstartups.com/2024/12/03/why-vertical-ai-agents-could-be-10x-bigger-than-saas-insights-from-y-combinator/)
- [Ronnald Hawk — comunidade (rhawk.pro)](https://www.rhawk.pro/comunidade)
- [Criei uma Harness para Agentes de Whatsapp (Arquitetura Completa) — YouTube, 2026-04](https://www.youtube.com/watch?v=uezD0dRdz9Q)
