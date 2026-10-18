# Próximos passos: ingestão, memória e autonomia

**Recomendação atual: corrigir o extrator, entregar uma referência analisada de ponta a ponta e provar que outra sessão consegue continuar o trabalho. Depois conectar um canal móvel e automatizar a execução validada.** Core permanece autoridade de trabalho e autorização; Behmerli guarda conhecimento; executores continuam substituíveis.

Atualizado em **18/10/2026**, retomando «Definir próximos passos do harness» (conversa `01a14bb0`, sessão `12013c4b`). Revisão: «Definir sequência verificável para ingestão, memória e autonomia» (e397dbbb). O caminho original deste documento foi mantido para preservar links; a recomendação vigente está em cima e o histórico no final.

**[FATO]** Há base suficiente para escolher a próxima correção e preparar o ensaio. Ainda não há verificação de ponta a ponta para prometer confiabilidade geral, recuperação automática ou processamento com o PC desligado.

## 1. O que está confirmado agora

| Evidência de 18/10 | O que demonstra | Limite |
|---|---|---|
| Sessão `12013c4b`: outcome `done`, sem perguntas abertas; tocou apenas «Confrontar próximos passos de agentes com backlog e jornada de reels» (c99e6d95), também `done`. | Nenhuma task daquela sessão em andamento para assumir. | Sessão com `state=aberta` não significa task em execução. |
| `_download_video` do extrator instalado ainda usa `cmd = ["yt-dlp", ...]`. O módulo Python existe; o executável não está no PATH. | A incompatibilidade registrada continua no código e no ambiente. | Não mede todos os caminhos de extração. |
| Probe sem rede: `python -m yt_dlp --version` retorna código 0, versão `2026.08.19`; subprocesso com `yt-dlp --version` gera `FileNotFoundError`, WinError 2. | Reproduz a falha de inicialização e confirma alternativa disponível. | Não é download, transcrição nem extração de frames. |
| `assertTaskDone` usa `hasEvidence`, baseado em padrões de texto. | A função exige ponteiro, sem conferir existência/qualidade do artefato. | Não audita todos os caminhos de escrita do Core. |
| Echo faz upload R2 antes do INSERT Core; o caminho usa UUID aleatório e não apresenta chave de idempotência nessa operação. | Há fronteira de recuperação/deduplicação a tratar antes de retries automáticos. | Não comprova perda ou duplicação em produção. |
| A task Discord exige captura no Core e reação/comando. | Existe escopo para uma porta de entrada. | Não inclui, por si, despacho imediato e análise completa. |
| O piloto E1/P1 continua aberto com gatilhos explícitos e proposta de schema. | A evolução do contrato de execução está prevista e condicionada. | Não autoriza migration nem dispensa pré-requisitos. |

**[INFERÊNCIA]** As dores atravessam três fronteiras: obter material fiel; recuperar o contexto certo; executar e comprovar o resultado. Instalar um coordenador ou memória especializada não resolve automaticamente as três.

**[ABERTO]** Falta diagnóstico causal de cada esquecimento: dado nunca salvo, busca falha, registro desatualizado, contexto não carregado e informação ignorada são problemas diferentes.

## 2. As três opções reais

Avaliação de encaixe e manutenção abaixo é **[RECOMENDAÇÃO/INFERÊNCIA]**, não benchmark de produtividade. Custo total inclui integração, operação, inferência e atenção de Pedro. Preços e acesso programático não foram comprovados nesta revisão.

| Caminho | Ganho | Custo e limite | Julgamento |
|---|---|---|---|
| **A. Evoluir Core + Behmerli + skills + executores oficiais** | Corrigir defeito reproduzido, medir entrega e transportar artefatos entre sessões; integração programática pequena depois. | Retomada inicial assistida; não oferece 24/7 por existir. | **Escolher agora:** menor mudança estrutural para uma entrega real e evidência útil. |
| **B. Adicionar já execução durável** | DBOS ou outro motor pode persistir etapas e recuperar execução após reinício. | Backend, versionamento e reconciliação de efeitos; não melhora fidelidade ou julgamento editorial. | **Primeiro teste quando recuperação automática for requisito demonstrado.** |
| **C. Migrar para plataforma de agentes/framework amplo** | Grafo, infraestrutura gerenciada ou ferramentas integradas, conforme produto. | Integração de autorização, exportação, custo e aceite permanece; risco de duplicar estado. | **Condicional:** precisa superar A no mesmo trabalho ou atender requisito bloqueador de disponibilidade. |

A opção A respeita a decisão vigente «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d), relida no MCP. Não é uma nova decisão de adoção.

## 3. Escolhas concretas por camada

Todas as escolhas desta tabela são **[RECOMENDAÇÃO]**.

| Camada | Escolha inicial | Alternativa e gatilho |
|---|---|---|
| Trabalho/autorização | Core existente, task e checkpoint por conversa. | Sem substituição proposta; medir lacuna antes de redesenhar. |
| Executor | Codex assistido; depois `codex exec` para unidade delimitada. | Claude Code/Agent SDK no mesmo fixture se reduzir revisão ou melhorar qualidade aceita. |
| Integração | Contrato pequeno de entrada/resultado, reaproveitando a harness. | Codex SDK quando facilitar iniciar/retomar/observar; app-server quando a interface precisar de sessões, eventos e aprovações. |
| Conhecimento | Behmerli/Git e skills, com origem localizável. | Índice textual/híbrido derivado se o teste demonstrar falha de busca. |
| Memória especializada | Classificar falhas e medir baseline antes de instalar. | Hindsight como candidato a experimento, sem virar autoridade de decisões/backlog. |
| Recuperação automática | Primeiro interromper e retomar assistidamente. | DBOS como primeiro teste de serviço TS pequeno; LangGraph se grafo/checkpoints forem centrais; Temporal se coordenação distribuída justificar sua operação. |
| Entrada móvel | Discord pela continuidade com o backlog existente. | Telegram se for o canal efetivamente usado, mantendo o núcleo de processamento. |
| Integrações | Adaptador curto ou ferramenta atual para o primeiro evento. | n8n quando vários conectores justificarem operá-lo. |

**[FATO DOCUMENTAL]** OpenAI distingue exec para jobs delimitados, SDK para controle programático e app-server para ciclo de conversa/eventos/aprovações. O modo não interativo documenta JSONL, resposta com JSON Schema e retomada por ID. Isso não comprova os hooks/MCP locais funcionando nesse modo. [Codex como plataforma](https://developers.openai.com/blog/codex-as-a-platform), [execução não interativa](https://learn.chatgpt.com/docs/non-interactive-mode).

**[FATO DOCUMENTAL]** Claude Agent SDK oferece o loop e ferramentas do Claude Code em Python/TypeScript, com sessões, hooks e MCP. Autenticação deve ser conferida no modo escolhido; não presumir que assinatura interativa autoriza qualquer produto via SDK. [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview).

**[FATO DOCUMENTAL]** DBOS retoma workflows pelos steps persistidos e exige determinismo na coordenação. LangGraph distingue checkpoints de uma thread e stores entre threads; backend em RAM não sobrevive a restart. Essas capacidades não eliminam teste de efeitos externos e subprocessos. [DBOS workflows](https://docs.dbos.dev/typescript/tutorials/workflow-tutorial), [LangGraph persistence](https://docs.langchain.com/oss/python/langgraph/persistence).

**[FATO DOCUMENTAL]** Hindsight expõe retenção, recuperação e reflexão; não foi demonstrado ganho no acervo do Pedro. n8n documenta operação por fila, com infraestrutura própria. [Hindsight](https://github.com/vectorize-io/hindsight), [n8n queue mode](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md).

**[RECOMENDAÇÃO]** Manter saída exportável em Markdown/JSON, fonte, versão e identidade do artefato. Não instalar DBOS, LangGraph, n8n e Hindsight juntos para o primeiro ensaio. A [comparação ampla por camada](comparacao/comparacao-arquitetura-agentes.md) permanece referência histórica; suas alegações comerciais/versões mantêm datas e limites próprios.

## 4. A entrega que deve guiar as correções

**[RECOMENDAÇÃO]** Usar uma referência de vídeo com intenção explícita, preservá-la e entregar uma análise útil. Conhecimento para aprender segue a wiki; referência persuasiva para modelar segue swipe/autópsia. O mesmo material pode alimentar ambos com artefatos identificados.

```mermaid
flowchart TD
  A[Link ou arquivo + intenção] --> B[Identificar e preservar a fonte]
  B --> C[Extrair texto e evidências visuais disponíveis]
  C --> D{Intenção}
  D -->|Aprender| E[Nota de conhecimento com fonte]
  D -->|Modelar| F[Folha de copy e análise persuasiva]
  E --> G[Revisar fidelidade, utilidade e recuperação]
  F --> G
  G --> H[Outra sessão continua pelos mesmos artefatos]
  H --> I[Canal móvel aciona o fluxo validado]
  I --> J[Execução com limites e recuperação testada]
  J --> K[Brief + voz → roteiro e direção visual]
  K --> L[Edição → aprovação → uso e métricas]
```

Original, transcrição e análise são distintos. Transcrição não prova observação de ritmo/edição; frames mostram estados, mas cortes, movimento, trilha e sincronização exigem evidência temporal adequada. Declarar uma vez o que foi efetivamente acessado.

Bytes seguem a política existente: Drive para documentos humanos e R2 para mídia processada, quando aplicável; Markdown/Git para prosa e referências. Pasta temporária não é preservação definitiva. Abrir ou recuperar o original pelo ponteiro final é parte do ensaio.

## 5. Sequência por entrega e critério de passagem

Critérios abaixo são **[RECOMENDAÇÃO]** para piloto, não resultados obtidos nem promessa estatística. Não alteram os critérios das tasks sem revisão do escopo.

| Ordem | Ação e motivo | Resultado observável | Backlog existente |
|---|---|---|---|
| **1. Remover defeito reproduzido** | Corrigir seleção de yt-dlp no Python usado e manter erro explícito. | Caso `8-q3ClOYoyA` entrega raw e frames; dependência ausente gera erro acionável; sem substituir o extrator manualmente. | «Fazer o extract_content.py baixar vídeo no Windows sem o executável yt-dlp» (71e8fa09). |
| **2. Medir qualidade** | Fixture aceito + pequena amostra real distinguem falha técnica de nota ruim. | Fonte acessível, conteúdo fiel, destino correto, análise útil e reencontro; medir tempo, correções e intervenção humana. | «Comparar Codex e Claude no fixture da rubrica do infinitum-watch» (3bd9b31a); conciliar rubrica histórica e skill atual. |
| **3. Provar continuidade** | Interromper após extração e abrir sessão nova; depois ensaio com outro executor. | Recupera objetivo, restrições, versões e pendências; continua sem reconstituir o contexto com Pedro. | Ensaio precisa de escopo; «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) cobre evolução formal, condicionada aos gatilhos. |
| **4. Confiar mais no fechamento** | Verificar existência do artefato; separar teste, revisão e aceite. | Ref inexistente não vira prova; repo indisponível fica explícito; conteúdo ainda passa por revisão. | «Exigir evidência verificável no done: commit que existe» (606d1bb1), que pede proposta do mecanismo antes da implementação. |
| **5. Ligar uma entrada móvel** | Link + intenção + recibo + acionamento/enfileiramento definido. | Reenvio não duplica trabalho acidentalmente; erro visível; captura preservada durante indisponibilidade do worker. | «Bot do Discord no Echo: ler o #inbox na triagem e rota de Interactions» (9ff26e1b) cobre captura; despacho/recovery exigem delta explícito. |
| **6. Ampliar autonomia** | Executor recebe task pronta, artefatos, checks e limites; pesquisa, produz, revisa e corrige. | Entrega completa ou bloqueio explícito; cancelamento/interrupção testados; custo conhecido ou marcado parcial. | E1/P1 após gatilhos; dispatcher geral não foi comprovado nesta revisão. |
| **7. Expandir criação** | Brief, referência, voz e direção visual; depois edição e métricas. | Peça revisável/rastreável; resultado real informa próxima hipótese. | Tasks Mantic da seção 8. |

A ordem descreve dependências da demonstração; não exige terminar toda a fundação para testar um vídeo. Evidência no Core pode avançar em frente própria quando autorizada. Retomada assistida não exige antecipar schema E1; implementação E1 deve respeitar seus gatilhos.

**Amostra proposta:** cinco casos — YouTube já registrado, reel acessível, vídeo local com transcrição disponível, documento/texto do PC e link indisponível. Busca modos de falha distintos, não taxa populacional de sucesso. Caso inacessível termina com limitação e alternativa de fornecer arquivo, sem análise inventada.

Além dos itens: reenviar um input, interromper após extração, retirar uma dependência e reencontrar a fonte em sessão nova. Na comparação de modelos, preservar inputs/critérios e registrar influência de uma análise sobre a outra. Medir qualidade aceita, minutos de intervenção de Pedro, tempo total, custo/cobertura e retrabalho. Score ou schema válido sozinho não aprova entrega.

## 6. Memória e contexto: corrigir a causa observada

| Sintoma | Verificação | Correção candidata |
|---|---|---|
| Esquece decisão/próximo passo | Registro existe, está atual e foi recuperado? | Core + checkpoint correto + leitura pertinente. |
| Não acha material salvo | Fonte preservada e busca encontra pelas palavras de Pedro? | Organização/referências; depois índice textual/híbrido. |
| Ignora preferência | Caderno correto entrou no contexto e regra é aplicável? | Seleção de contexto e teste do executor. |
| Troca de modelo perde o fio | Objetivo, limites, fontes e versões foram entregues? | Pacote legível por etapa e artefatos portáveis. |
| Conversa longa fica confusa | Qual etapa terminou e o que precisa seguir? | Contexto novo em marco coerente; compactação na continuidade; separar subproblemas independentes. |
| Processo cai e ninguém continua | Estado foi persistido e há host responsável por retomar? | Recuperação técnica e dono dos retries. |

**[RECOMENDAÇÃO]** Usar dez perguntas reais de recuperação sobre material salvo, com resposta esperada e fonte; classificar falhas antes de instalar busca híbrida/Hindsight. Complementa o experimento da wiki; não requer despejar todo histórico numa memória nova.

O pacote por etapa identifica objetivo, restrições/autorizações, inputs/revisões, artefatos, checks e limitações. Progresso/próxima ação ficam no Core. Manifesto descreve artefatos; não vira backlog paralelo ou arquivo HANDOFF.

## 7. Autonomia e disponibilidade

**[RECOMENDAÇÃO]** Delegar uma entrega verificável. Dentro do escopo aprovado, executor investiga, implementa, testa, revisa e corrige sem confirmação para cada ação reversível. Apresenta resultado com julgamento técnico, evidência e limitações.

Antes de automatizar, configurar caminhos/ferramentas permitidos, resultado, critérios, limite de tentativas/duração/custo, comportamento na interrupção e condições de intervenção. Esses limites serão definidos no piloto; não estão implicitamente autorizados por esta pesquisa.

Um responsável integra cada entrega. Pesquisa factual e observação visual podem ser unidades independentes depois de preservar a mesma fonte. Roteiro e direção convergem no brief. Em código, concorrência exige regiões de escrita/worktrees e integração explícitas; claim no Core não trava filesystem.

**[ABERTO]** O primeiro fluxo móvel precisa apenas capturar com PC desligado ou também concluir a análise nesse estado? Qual atraso é aceitável? Captura remota + processamento local posterior é a hipótese inicial de menor escopo; processamento sem PC exige executor disponível em outro ambiente. Isso altera infraestrutura, sem bloquear correção local do extrator.

## 8. Rastreio e fronteiras

| Consequência | Cobertura ou sem ação |
|---|---|
| Revisar recomendação | «Definir sequência verificável para ingestão, memória e autonomia» (e397dbbb). |
| Extrator e avaliação | «Fazer o extract_content.py baixar vídeo no Windows sem o executável yt-dlp» (71e8fa09); «Comparar Codex e Claude no fixture da rubrica do infinitum-watch» (3bd9b31a). Recomendadas, não assumidas aqui. |
| Evidência e contrato de execução | «Exigir evidência verificável no done: commit que existe» (606d1bb1); «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1). Gatilhos/proposta prévia preservados. |
| Canal móvel | «Bot do Discord no Echo: ler o #inbox na triagem e rota de Interactions» (9ff26e1b). Sem ação sobre despacho/retries: delta ainda não especificado/aceito. |
| Conciliação editorial | «Rodar o experimento de 14 dias da wiki no repertório de IA e conteúdo» (4b8c899e), ainda em andamento/pausada na próxima ação; «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem» (006d6f9f), aberta/humana com próxima ação que registra decisão de 05/10. Sem alteração de estado aqui. |
| Captura persistente e autópsias | «Implementar captura preservada e busca textual do swipe do Mantic» (3f66ab2a); «Persistir autópsias versionadas e referências compostas do Mantic» (7295c3fb). Respeitar contrato, direção e revisão de migrations. |
| Criação e voz | «Escrever a spec da camada de geração e aprendizado do Mantic» (39242670); «Persistir blueprints e criação com proveniência no Mantic» (001fd77d); «Ligar o registro de vozes à geração do Mantic» (d1a37d74). |
| Métricas | Mapeadas em 17/10: «Registrar uso e resultados reais de referências e blueprints no Mantic» (2241475e), «Trazer métricas reais das redes e dar nota a cada peça do Mantic» (d4d7bba8). Status/corpos não relidos hoje. |
| Dez perguntas, ensaio entre modelos e harness programática | sem ação: testes propostos para detalhar no escopo escolhido; E1/P1 não comprova cobertura integral. |
| Memória especializada, motor durável, migration ou serviço novo | sem ação: recomendação condicional, sem adoção/autorização de instalação ou custo. |
| Telegram e editor audiovisual | sem ação: expansão não escolhida; localizar cobertura e especificar antes. |
| Direção/UI Mantic e primeira casa | sem ação: não retomadas. A revisão de 17/10 registrou rejeição do protótipo e escolha humana pendente «Confirmar o Mantic/swipe como primeira casa sobre a fundação» (a6e03ed2). Status não relido hoje; exemplo de reels não substitui decisão. |

## 9. Método, fontes e limites

Consultas pelo MCP conectado em 18/10: sessão `12013c4b`, task `c99e6d95`, brief Benchmark, decisão `7ebfa39d` e corpos/estado das treze tasks centrais. A leitura da conversa Codex «Definir próximos passos do harness» (`01a14bb0-d29e-7eb2-99e3-6a0f11d0244b`) recuperou pedido e resultado. A listagem de 117 registros em quatro projetos feita em 17/10 não foi repetida; sua contagem não é estado atual.

Inspeção local: `C:/Users/kadil/.codex/skills/infinitum-watch/scripts/extract_content.py` (skill ligada ao Prism); `systems/infinitum-core/mcp/src/harness/validate.ts`; captura em `systems/infinitum-core/echo/src/index.js`. HEAD observados: Core `8bee9d2`, Prism `c316591`; não afirmam árvore limpa ou deploy. Probes Python sem rede confirmaram módulo disponível e executável ausente.

Contexto: [comparação por camada](comparacao/comparacao-arquitetura-agentes.md), [base de evidências](comparacao/base-evidencias-agentes.md), [auditoria independente](contexto-infinitum/auditoria-independente-ecossistema-2026-10-13.md), [guia do acervo](README.md). Memória anterior localizou auditoria e cuidados metodológicos; estado central foi relido no Core/código nesta conversa.

Documentação primária aberta em 18/10: Codex, Claude SDK, DBOS, LangGraph, Temporal, Hindsight e n8n. A rota Hindsight `/developer/` falhou; a descrição usa o README oficial. Não foram revalidados preços, licenciamento comercial de todas as opções, autenticação ou acesso de conta; não há benchmark desses candidatos nesta revisão.

Não houve download de mídia, ingestão, bot, teste completo de produto, SQL direto, migration, deploy, instalação ou publicação. Probes demonstram falha local de inicialização; código não confirma produção. Validação desta entrega: revisão do diff, links locais e integridade Markdown.

## Histórico

- **17/10/2026:** síntese inicial por «Confrontar próximos passos de agentes com backlog e jornada de reels» (c99e6d95), sessão `12013c4b`, commit `100ffc7`. Cruzou 117 registros naquele momento e recomendou extrator → ingestão → retomada → canal → criação. Sem implementação.
- **18/10/2026:** revisão atual confirma falha de inicialização do yt-dlp, compara caminhos de arquitetura e explicita critérios/cobertura parcial das tasks. Extrator continua primeira ação; entrega útil e retomada são as provas seguintes. Sem alterar prioridades, dependências ou decisões.

**Próximo passo concreto:** executar «Fazer o extract_content.py baixar vídeo no Windows sem o executável yt-dlp» (71e8fa09), começando pela reprodução completa do caso `8-q3ClOYoyA` e fechando com raw e frames conferidos.
