# Próximos passos: autonomia, ingestão e memória

**Recomendação:** usar o fluxo de uma referência real até uma folha de copy revisável para provar a ligação entre captura, conhecimento, retomada e execução. Primeiro estabilizar a ingestão e a passagem entre sessões; depois conectar um canal e ampliar a autonomia. A edição audiovisual completa fica como expansão, com contrato próprio.

Pesquisa de 17/10/2026 · «Confrontar próximos passos de agentes com backlog e jornada de reels» (c99e6d95). Este documento é aconselhamento e retrato das consultas desta data, não fila operacional. Status e próximas ações continuam no Core. Nenhuma prioridade, dependência ou decisão de adoção foi alterada.

## 1. O que a conversa anterior deixou

**[FATO — Core]** A sessão `4931e9b1`, conversa Codex `01a14b5f`, encerrou com `outcome=done`, sem perguntas abertas. Sua única task, «Criar navegador visual da pesquisa de arquitetura de agentes» (09376d82), está `done`. O estado da sessão ainda aparece como aberta; isso não torna a task uma implementação pendente. Não havia task dela em andamento para assumir.

A entrega foi o navegador local do acervo, com mapa, comparação, busca e leitura integral; o outcome aponta o commit `d5c2ddc` e a [verificação do navegador](navegador/VERIFICACAO.md). Não foi adoção de runtime ou implementação da arquitetura pesquisada.

O aconselhamento anterior está na [comparação de arquitetura, especialmente §§8–10](comparacao/comparacao-arquitetura-agentes.md#9-caminho-de-implementação):

1. Aproveitar Core, Behmerli, skills e ferramentas existentes; começar pelo executor disponível.
2. Tornar uma entrega portátil: entradas identificadas, resultado verificável, revisão e retomada por outra sessão.
3. Comparar executores sobre as mesmas entradas e corrigir a falha de contexto observada.
4. Automatizar um fluxo delimitado que já passou pela execução assistida e por um ensaio de interrupção.

**[FATO — decisão vigente]** «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) continua `decided`. A decisão preserva Core para trabalho e governança, e o runtime para execução. Ela exige escolher trabalho e unidade de aceite e não autoriza migration, instalação ou custo recorrente por consequência.

**[INFERÊNCIA]** O exemplo do reels oferece um caso mais concreto para aplicar essa direção. Ele justifica priorizar uma jornada; não comprova que algum framework ou banco de memória seja necessário.

## 2. O que sabemos e o que ainda é hipótese

| Frente | Evidência consultada agora | Limite e consequência |
|---|---|---|
| Ingestão | A skill `infinitum-watch` já descreve extração, original, evidências, página no destino v5 e registro opcional no Mantic. «Piloto ingest 1» (0c518ee9) e «Gerar o índice da wiki» (bec63223) estão concluídas no Core. | Procedimento e pilotos anteriores não provam extração confiável para todo link atual ou utilidade editorial aceita. |
| Download no Windows | A task «Fazer o extract_content.py baixar vídeo no Windows sem o executável yt-dlp» (71e8fa09) está aberta. O código local de `_download_video` ainda monta o comando começando por `yt-dlp`. | Confirma que a adaptação proposta não está nesse trecho. A falha precisa ser reproduzida no ambiente atual antes de corrigir; não rodei download. |
| Confiança na wiki | «Rodar o experimento de 14 dias da wiki» (4b8c899e) permanece `in_progress`, com próxima ação dizendo que está pausado por pilotos, incluindo os dois já concluídos. | O registro requer conciliação; não significa que todos os critérios do experimento foram atendidos. Lint não prova que Pedro encontra e reutiliza o conteúdo. |
| Pendência editorial | «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem» (006d6f9f) permanece humana/aberta, embora a próxima ação registre uma escolha do Pedro em 05/10. | Há diferença entre decisão registrada e execução/fechamento. Não se deve pedir a mesma decisão outra vez sem verificar o residual. |
| Evidência | `assertTaskDone`, em `systems/infinitum-core/mcp/src/harness/validate.ts`, exige outcome e reconhece padrões de ponteiro. «Exigir evidência verificável no done: commit que existe» (606d1bb1) está aberta. | O trecho não resolve existência do commit nem conteúdo/qualidade da entrega. Mesmo um commit existente não prova aceite. |
| Discord | «Bot do Discord no Echo: ler o #inbox na triagem e rota de Interactions» (9ff26e1b) está aberta. A MEMORY-SPEC §12 prevê leitura periódica do inbox e comandos por HTTP. | Esse escopo captura mensagens; sozinho não executa extração, autópsia e geração. A leitura diária também não entrega a expectativa de processamento imediato. |
| Fluxo Mantic | Há tasks distintas para captura, autópsias, blueprints, voz, revisão e resultados. | Parte espera contrato, outras implementações ou revisão humana. Existência de backlog não comprova integração operacional. |
| Execução autônoma | Core fornece claim, checkpoint e estado. A pesquisa anterior não demonstrou dispatcher, recuperação e cancelamento global operacionais. | Não testei workers ou deploy nesta retomada. Claim não é trava que impeça qualquer escritor concorrente. |

**[RELATO DE PEDRO]** Há pouca confiança na ingestão, perdas percebidas de memória, troca de contexto estranha e supervisão excessiva das tasks. O relato define o problema a investigar; não atribui sozinho a causa a modelo, busca, pipeline ou organização.

**[INFERÊNCIA]** O gargalo central parece ser a continuidade verificável entre peças já existentes. As tasks também misturam trabalho executável, portas condicionais, conteúdo legado e pendências de aceite. Isso dificulta delegar apenas olhando prioridade ou status.

## 3. A primeira jornada que eu implementaria

**[RECOMENDAÇÃO]** O primeiro resultado útil é: enviar uma referência com intenção de modelar e receber uma folha de copy com análise persuasiva e evidência do que foi observado. A criação na sua voz entra na expansão seguinte; edição e métricas ampliam o mesmo fluxo depois.

```mermaid
flowchart TD
    A[Link ou arquivo + intenção] --> B[Recibo e identificação da captura]
    B --> C[Preservar fonte, transcrição e evidência visual]
    C --> D[Organizar como referência reencontrável]
    D --> E[Folha de copy e análise da estrutura persuasiva]
    E --> R[Revisão da fidelidade e utilidade]
    R --> F[Brief + referências + corpus de voz]
    F --> G[Roteiro e direção visual em conjunto]
    G --> H[Revisão de qualidade e aprovação de Pedro]
    H --> I[Produção e edição audiovisual]
    I --> J[Uso e resultados medidos]
    J --> F
    C --> K[Conhecimento na wiki quando a intenção for aprender]
```

Um reel pode ensinar e também servir de referência, mas a análise precisa seguir a intenção. “Quero modelar” aponta para swipe e persuasão; “quero aprender” aponta para conhecimento. Uma transcrição não permite afirmar que foram vistos cortes, tipografia, movimento, trilha ou composição. Frames ajudam com estados visuais; ritmo, transições e sincronização exigem observação temporal adequada.

### Entregas incrementais

| Ordem proposta | Resultado que Pedro vê | Critério de passagem |
|---|---|---|
| 1. Ingestão assistida confiável | Original acessível, transcrição, observações visuais delimitadas, destino correto e análise fiel. | Reencontrar e usar; falha visível; nenhuma atribuição inventada. |
| 2. Continuidade entre executores | Outra sessão/modelo abre a mesma referência e continua a análise. | Recupera objetivo, restrições, versões e pendências sem reconstrução manual por Pedro. |
| 3. Uma entrada pelo celular | Um canal recebe o link, confirma recebimento e permite acompanhar o processamento. | Reenvio não cria duplicata acidental; interrupção não perde a captura; latência combinada. |
| 4. Criação assistida | Roteiro e direção visual coerentes, usando brief e corpus de voz. | Peça rastreável e utilizável; voz julgada pelo texto real, não por adjetivos. |
| 5. Execução com menos supervisão | Etapas autorizadas rodam, revisam e corrigem antes de apresentar. | Limite de tentativas, custo e tempo; retomada após falha; intervenção somente por bloqueio real. |
| 6. Edição e aprendizado | Vídeo revisável e resultados que alimentam novas hipóteses. | Contrato audiovisual e métricas com janela, denominador e contexto. |

Essas são passagens de escopo. Não é necessário construir uma nova plataforma para realizar o primeiro ensaio. Captura e consulta básicas também não precisam esperar o design de todas as telas do Mantic.

### Contrato mínimo entre etapas

**[RECOMENDAÇÃO]** Cada etapa recebe objetivo, intenção, entradas identificadas, procedimento e critérios de pronto; devolve artefatos identificados, verificações, limitações e referência de continuidade. Estado e próxima ação ficam no Core; documentação e artefatos não viram backlog paralelo.

No primeiro ensaio, um manifesto de artefatos versionado pode registrar fontes, versões e hashes. Tentativa, progresso e autorização continuam no Core. A implantação de entidades próprias de execução/aceite só entra pelo piloto E1 e pelo delta aprovado quando necessário. Evitar criar um segundo sistema de estado em JSON.

**Teste decisivo:** interromper após a extração. Uma sessão nova deve achar a captura, conferir o material já produzido e continuar a análise sem baixar tudo de novo nem perguntar a Pedro o que já estava registrado. Trocar de fornecedor deve transportar material legível e verificável; não depender do estado privado do modelo.

## 4. Como aproveitar as tasks que já existem

Consulta das listas ativas: Core 64, Mantic 39, Atlas 12 e Prism 2. São 117 registros nesses quatro projetos, antes da criação da task desta síntese; não é inventário completo do ecossistema nem quantidade de tarefas prontas. Foram lidos corpos e critérios das tasks centrais abaixo.

| Frente | Task existente | Encaixe recomendado e ressalva |
|---|---|---|
| Falha concreta de extração | «Fazer o extract_content.py baixar vídeo no Windows sem o executável yt-dlp» (71e8fa09) | Primeiro trabalho pequeno: reproduzir o caso registrado, corrigir e verificar. Não ampliar para suportar toda plataforma. |
| Qualidade da ingestão | «Comparar Codex e Claude no fixture da rubrica do infinitum-watch» (3bd9b31a) | Usar o fixture aceito; registrar fidelidade, utilidade, correções e esforço humano. A skill atual trata o teste de ensino como opcional; conciliar esse critério antes de avaliar. |
| Retomada do experimento | «Rodar o experimento de 14 dias da wiki» (4b8c899e) e «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem» (006d6f9f) | Conferir o residual da decisão já registrada e reconciliar as dependências antigas. Não repetir o experimento inteiro por reflexo. |
| Fechamento confiável | «Exigir evidência verificável no done: commit que existe» (606d1bb1) | Avançar no escopo existente. Não confundir essa checagem com uma avaliação editorial. |
| Execução e aceite | «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) | Revalidar necessidade e gatilhos; o próprio body pede isso. Não exige implementar todo o schema antes do ensaio documental de retomada. |
| Entrada móvel | «Bot do Discord no Echo: ler o #inbox na triagem e rota de Interactions» (9ff26e1b) | Primeiro canal recomendado por já haver escopo e base descritos. Verificar permissões atuais; processamento rápido exige detalhar o acionamento além da captura. |
| Contrato multimodal | «Validar contrato multimodal e desenhar Biblioteca, Referência e Modelagem» (7fddf2a9) | Está em andamento no Core, mas sua continuidade foi interrompida por Pedro e a direção do protótipo rejeitada. Não retomar a UI rejeitada implicitamente. |
| Captura preservada | «Implementar captura preservada e busca textual do swipe do Mantic» (3f66ab2a) | Espera a validação do contrato acima. Já prevê URL/texto/upload sem análise obrigatória, preservação, busca e idempotência. |
| Autópsia | «Persistir autópsias versionadas e referências compostas do Mantic» (7295c3fb) | Depende da captura preservada; serve para análises com versões e âncoras na fonte. |
| Escopo de criação | «Escrever a spec da camada de geração e aprendizado do Mantic» (39242670) | Reaproveitar para detalhar o fluxo de criação pedido agora, preservando o inventário de ideias anteriores. |
| Criação com referências | «Persistir blueprints e criação com proveniência no Mantic» (001fd77d) | No backlog atual espera padrões/busca híbrida (4bc4118e). Um ensaio manual pode avaliar criação antes; mudar a dependência da implementação seria proposta separada. |
| Voz | «Ligar o registro de vozes à geração do Mantic» (d1a37d74) | Espera a spec de geração. O corpus e a voz de Pedro são insumos distintos da identidade/voz institucional do Mantic. |
| Revisão | «Construir os gates de geração e de revisão do Mantic» (88c43e38) | Critérios e revisão antes da apresentação; não aceitar score agregado como prova de peça boa. Listagem consultada; body não auditado nesta síntese. |
| Uso e métricas | «Registrar uso e resultados reais de referências e blueprints no Mantic» (2241475e) e «Trazer métricas reais das redes e dar nota a cada peça do Mantic» (d4d7bba8) | O conceito já está coberto. Começar ligando a peça ao uso e ao resultado; integrações de rede vêm conforme contrato e acesso. |
| Aprendizado de procedimentos | «Mantic: fechar o laço da D-30 — mantic eval reflect / compare sobre a migration 006» (09e5c2c9) | Melhoria proposta, versionada e comparada; não alteração automática de skill por uma métrica favorável. |
| Escolha de executor | «Escrever o guia de modelo e esforço por tipo de trabalho (Claude e Codex)» (019a37c3) | Aplicar comparações reais por domínio; não transformar a tabela histórica em router operacional. |

**[ABERTO]** Não identifiquei uma task explícita de Telegram nem um contrato completo de edição audiovisual nas quatro listas consultadas. Isso não prova ausência no ecossistema inteiro. As expansões precisam ser localizadas ou especificadas antes de alegar cobertura.

**[RECOMENDAÇÃO]** Para uso próprio, provar primeiro o fluxo pela skill e pelos artefatos existentes. Para produto persistente do Mantic, respeitar contrato, revisão de migrations e dependências. A escolha da primeira casa também tem registro próprio: «Confirmar o Mantic/swipe como primeira casa sobre a fundação» (a6e03ed2), ainda humana. O exemplo atual orienta o conselho, mas não foi registrado como aceite dessa decisão.

## 5. O que pode trabalhar com mais independência

**[RECOMENDAÇÃO]** Delegar unidades com resultado verificável e região de escrita clara. “Pesquisar, planejar, desenvolver, testar e corrigir” pode ocorrer dentro de um escopo autorizado. Decisão estrutural nova, credencial ausente ou critério contraditório vira intervenção objetiva; revisão rotineira e correção de teste não precisam de microaprovação.

| Trabalho | Autonomia e concorrência úteis |
|---|---|
| Correção de extração | Executor com reprodução e testes proporcionais. Pode trabalhar separado de uma task de evidência no Core. |
| Comparação de ingestão | Execuções sobre entradas congeladas, com saídas separadas; revisão sobre os mesmos critérios. Não comparar versões diferentes da skill como se fossem apenas modelos. |
| Análise de copy e análise visual | Podem partir da mesma referência preservada e trabalhar em paralelo; integração posterior resolve divergências e ancora observações. |
| Roteiro final e direção visual final | Dependem de brief e análise aceitos; iteram em conjunto. Não deixar dois especialistas definirem promessas e cenas incompatíveis. |
| Contratos, migrations, hooks e regras | Trabalho em série onde há fronteira compartilhada. Worktree não isola banco, bucket, credenciais ou efeitos externos. |

Cada unidade precisa de condição de pronto, limite de tentativas/tempo/custo e um responsável pela integração. “Até ficar bom” precisa significar critérios verificáveis mais julgamento editorial. Se o mesmo bloqueio persiste, o executor entrega diagnóstico e residual; repetir o loop indefinidamente não produz autonomia confiável.

**[INFERÊNCIA]** Já é possível aumentar a autonomia de tasks delimitadas sem um coordenador persistente geral. Escalar vários escritores desassistidos exige mais: exclusividade efetiva onde necessária, recuperação, orçamento e uma política clara de efeitos repetidos.

## 6. Memória, compactação e troca de modelo

| Necessidade | Onde está a informação | Como verificar |
|---|---|---|
| Saber o que falta fazer | Core: task, decisão, checkpoint e ponteiros | Outra sessão retoma a próxima ação correta. |
| Encontrar o que já aprendemos | Behmerli: fontes, notas, índices e busca | Perguntas reais localizam e aplicam o material certo. |
| Respeitar preferências e correções | Perfil e feedback curados, recuperados no momento pertinente | Correção aparece na execução seguinte do mesmo tipo. |
| Manter o raciocínio da etapa atual | Janela de contexto e compactação da harness | Continuação preserva restrições e consulta fontes quando necessário. |
| Continuar depois que o processo morre | Persistência do executor/workflow, correlacionada ao Core | Interrupção simulada retoma sem repetir trabalho ou efeito indevido. |

**[FATO DOCUMENTAL]** A documentação oficial da [OpenAI sobre compactação](https://developers.openai.com/api/docs/guides/compaction) descreve redução do contexto preservando estado para os próximos turnos; o item compactado é opaco. Essa página trata da API e não comprova qual configuração está ativa neste app.

**[RECOMENDAÇÃO]** Usar compactação na continuidade da etapa; sessões novas em marcos coerentes ou mudanças de assunto; subagentes para partes realmente independentes; persistência para sobreviver à interrupção. Uma task longa pode atravessar várias sessões sem perder identidade. Não é necessário escolher um desses mecanismos como solução universal.

```text
mesma etapa e objetivo → continuar, com compactação quando necessária
novo marco ou executor → checkpoint no Core + artefatos → contexto novo
subproblemas independentes → execução separada → integração e revisão
processo interrompido → recuperar progresso persistido → conferir efeitos
```

**[RECOMENDAÇÃO]** Antes de adicionar memória especializada, classificar uma amostra das falhas: o dado nunca foi salvo, não foi encontrado, estava desatualizado, não entrou no contexto, foi contradito por outro registro ou foi ignorado pelo executor? São correções diferentes. O Hindsight era candidato a teste na pesquisa anterior; não foi adotado nem comparado aqui.

A [documentação atual de persistência do LangGraph](https://docs.langchain.com/oss/python/langgraph/persistence) também distingue estado de uma execução/conversa e dados compartilhados entre conversas. É confirmação da distinção conceitual; não recomendação de instalar esse framework.

## 7. Canais, disponibilidade e limites de escopo

**[RECOMENDAÇÃO]** Começar por um canal, com o mesmo núcleo de captura e execução. Discord tem vantagem de continuidade com o backlog existente; Telegram pode substituí-lo se o uso real no celular justificar. Não construir os dois e uma aplicação nova antes de validar o fluxo.

```text
Discord / Telegram / aplicação / IA com integração autorizada
                     ↓
      captura comum + intenção + recibo + deduplicação
                     ↓
      processamento acompanhado + referências preservadas
                     ↓
             resultado no mesmo acervo
```

Uma IA sem conector não consegue gravar automaticamente nesse núcleo. Um link também não garante acesso ao conteúdo; indisponibilidade deve gerar resultado explícito e permitir fornecer o arquivo, em vez de inventar uma análise.

**[ABERTO]** Falta definir a latência desejada e se processar com o PC desligado é requisito do primeiro fluxo. Captura remota e processamento local posterior são uma entrega menor; processamento imediato sem PC exige executor disponível remotamente. Não se deve prometer essa disponibilidade a partir de um webhook de captura.

Para o acervo parado no PC, primeiro escolher uma amostra pequena e heterogênea, preservar os originais e avaliar organização, fidelidade e recuperação. A ingestão em massa só ganha sentido depois de passar nesse uso real.

Para métricas, começar desde já a preservar identidade da peça, versão e hipótese. Isso evita perder rastreabilidade, sem obrigar a construir todos os conectores antes da primeira copy. Views, retenção, leads e vendas respondem a perguntas diferentes; resultado observado não isola causalmente uma técnica persuasiva.

## 8. Rastreio

| Consequência desta análise | Rastreio |
|---|---|
| Publicar esta síntese local de pesquisa | Task desta entrega: «Confrontar próximos passos de agentes com backlog e jornada de reels» (c99e6d95). |
| Corrigir e medir ingestão | Tasks existentes «Fazer o extract_content.py baixar vídeo no Windows sem o executável yt-dlp» (71e8fa09) e «Comparar Codex e Claude no fixture da rubrica do infinitum-watch» (3bd9b31a); recomendadas, não assumidas nesta conversa. |
| Conciliar experimento e residual editorial | Tasks existentes «Rodar o experimento de 14 dias da wiki» (4b8c899e) e «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem» (006d6f9f); sem alteração nesta pesquisa. |
| Provar evidência, retomada e aceite | Tasks existentes «Exigir evidência verificável no done: commit que existe» (606d1bb1) e «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1); sem antecipar schema. |
| Conectar o primeiro canal | Task existente «Bot do Discord no Echo: ler o #inbox na triagem e rota de Interactions» (9ff26e1b); acionamento e latência precisam ser detalhados no escopo escolhido. |
| Expandir para autópsia, criação, voz e resultados | Tasks do Mantic mapeadas na seção 4; nenhuma foi duplicada ou reordenada. |
| Criar task específica de Telegram, editor audiovisual ou memória especializada | sem ação: expansão ainda não escolhida; requer localizar cobertura adicional e especificar resultado. |
| Adotar runtime, mudar arquitetura ou contratar infraestrutura | sem ação: não autorizado por este pedido de retomada e aconselhamento. |
| Alterar o navegador da pesquisa | sem ação: esta entrega é Markdown; não houve rebuild ou modificação de UI. |

## 9. Método, fontes e limites

Foram consultadas as sessões `4931e9b1` e `8c0c80f2`, a task da sessão anterior, a decisão vigente indicada na seção 1, as listas ativas de Core/Mantic/Prism/Atlas e os corpos das tasks centrais. As consultas foram pelo MCP conectado; não houve acesso SQL direto. As listas foram lidas para responder à pergunta transversal do Pedro.

Fontes locais principais: [guia do acervo](README.md), [comparação](comparacao/comparacao-arquitetura-agentes.md), [verificação do navegador](navegador/VERIFICACAO.md), `specs/MEMORY-SPEC-v0.1.md` §12, `playbooks/context-hygiene.md`, `systems/infinitum-core/mcp/src/harness/validate.ts`, `systems/infinitum-core/echo/src/index.js` e a skill instalada `C:/Users/kadil/.codex/skills/infinitum-watch/SKILL.md` com seu extrator.

Memória de execuções anteriores foi usada para localizar a auditoria e a direção histórica; as afirmações centrais de estado foram conferidas nas consultas e nos trechos locais desta retomada. Comparações comerciais e capacidades dos candidatos mantêm os limites e datas do estudo original.

Não executei ingestão, testes dos produtos, fluxo móvel, restauração de backup, conexão com Discord/Telegram ou produção de vídeo. Leitura de código não confirma deploy. Esta entrega recomenda uma sequência; não declara o sistema confiável de ponta a ponta.

**Próximo passo recomendado:** iniciar «Fazer o extract_content.py baixar vídeo no Windows sem o executável yt-dlp» (71e8fa09), reproduzindo primeiro o caso de vídeo já registrado na task. É uma correção pequena, com critério de pronto e evidência concreta, que prepara o próximo ensaio de ingestão.
