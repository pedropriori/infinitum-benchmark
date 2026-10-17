# Auditoria independente — segundo cérebro, ecossistema e Core

13/10/2026 · «Auditar os diagnósticos do segundo cérebro e do ecossistema» (441f4ee7) · conversa `01a135d9-95ff-7411-bd3f-fe42c63869ee` · auditoria, sem implementação.

**Veredito:** podemos começar a estratégia para uma jornada delimitada, confiança da evidência, redução de atrito e compatibilidade dos consumidores. Ainda não temos base para escolher um runtime persistente, expandir concorrência automática ou ordenar ventures por retorno econômico. Essas escolhas exigem verificações específicas; não impedem o planejamento das demais frentes.

[FATO] Os diagnósticos resistem em seus mecanismos centrais, com ressalvas importantes: o catálogo do acervo já existe; o G1 recebeu correção; o Atlas compartilha o domínio e sua UI está igual à Identity na amostra local; RLS funciona no cenário consultado. [INFERÊNCIA] O problema mais útil para orientar a estratégia continua sendo fechar passagens com resultado utilizado e esforço conhecido. A predominância desse gargalo sobre todos os outros ainda não foi medida.

## 1. Escopo, método e corte temporal

Fontes revisadas: [diagnóstico do segundo cérebro](diagnostico-segundo-cerebro-2026-10-12.md), de «Diagnosticar pontos críticos do segundo cérebro e da operação do Infinitum» (51e217d9), e [diagnóstico do ecossistema/Core](diagnostico-ecossistema-core-2026-10-13.md), de «Diagnosticar gargalos do ecossistema e do Core» (a96f73c0). Ambos permanecem `done`; não foram reabertos nem editados. O [prompt da auditoria](prompt-auditoria-ecossistema-2026-10-13.md) define os limites.

[FATO] O Core começou esta inspeção em `d8b361a`; os diagnósticos estão nos commits `5487c1e` e `7012949`. O Atlas consultado está em `cac5146`, de 12/10. Foram lidos o código local, manifestos, schemas, templates, consumidores, histórico Git selecionado e registros vivos do Core. Leituras entre projetos foram limitadas às dependências e exemplos necessários, conforme a autorização deste pedido. Nenhum acesso a WSL/Aurax, banco de venture, conteúdo sensível ou acervo inteiro.

Métodos usados: **inspeção** de código/configuração; **comparação** de arquivos locais; **execução** de funções puras e handler com dependências simuladas; **consulta viva** por MCP e SQL `READ ONLY`; **registro histórico** de tasks, outcomes e commits. Um outcome histórico relata uma verificação; não equivale a repetir o teste nesta auditoria. Não houve observação direta do uso humano.

[FATO] O levantamento vivo encontrou 18 projetos, 32 tasks ativas no Creator e sete na Identity. O Core apresentou 62 tasks ativas depois da criação desta auditoria; a diferença em relação às 61 do diagnóstico é esta task, não uma expansão de trabalho descoberta. Tasks ativas incluem espera e futuro; sessões abertas não provam processos trabalhando. Não foi feita contagem de executores ativos no sistema operacional.

**Classificação:** falha comprovada = cenário ou comportamento incorreto demonstrado no escopo; divergência de contrato = produtor/consumidor interpretam o dado de modo diferente; dívida de usabilidade = caminho exige esforço sem prova de facilidade; limitação deliberada = restrição explícita adequada a certo uso; risco não medido = consequência plausível sem incidência/frequência conhecida; proposta futura = desenho que ainda não está operacional. As classificações de cada achado aparecem abaixo.

## 2. O que foi confirmado, corrigido, refutado e acrescentado

| Resultado | Conclusão da auditoria |
|---|---|
| Confirmado | `done` confere forma, não existência nem aceite; template aponta para pasta antiga; índice da wiki tem escopo parcial; pausas/gatilhos em prosa divergem do estado; drift-check consulta schema de venture e escreve no backlog; dependências de produto atravessam projetos; utilidade/adoção e recuperação remota seguem sem medida suficiente. |
| Corrigido na leitura | “Falta de recuperação confiável” deve ser delimitada por porta e caso. Há busca lexical, manual, catálogo do acervo e uma cadeia local com original versionado. Não é ausência de mecanismos. A fragilidade de evidência é uma limitação explicitamente documentada do G7, cujo risco cresce quando alguém trata `done` como aceite. Drift-check já trata falha de rede de três checks de Supabase como dormência; não cria p1 por esse cenário específico. |
| Refutado como generalização | “O G1 ainda promove qualquer leitura seguida de edição”, “todas as cópias locais estão divergentes”, “Atlas duplica toda a escrita”, “não há telemetria de cobertura” e “não existe catálogo”. Essas frases não são conclusões literais dos dois diagnósticos, que já contêm ressalvas; seriam extrapolações incorretas deles. |
| Acrescentado | Divergência efetiva da UI Identity→Education; sessões recentes omitidas pelas consultas legadas do Atlas; fronteira de confiança de `human_quote`/actor; risco de compensação entre R2 e Core no Echo; cobertura de custo conservadora e incompleta no recorte vivo. |
| Não verificado | Perda de bytes, restauração remota, defeito visual causado pela cópia da Education, exploração de autorização, confiabilidade após reinício, ROI, adoção diária e eficácia editorial/recuperação do acervo inteiro. |

**Tempo importa.** [FATO] A correção do G1 é de 03/10; catálogo, domínio compartilhado e cobertura de custo também antecedem os diagnósticos. Portanto são contraevidências/preexistências, não correções feitas por esta auditoria nem evoluções posteriores ao diagnóstico. O histórico selecionado posterior no Behmerli contém feedback e não demonstra uma correção dos pontos técnicos revisados. Não foi encontrado delta técnico posterior relevante nesta amostra; isso não certifica todas as máquinas ou serviços.

## 3. Mapa visual: responsabilidades e passagens críticas

Legenda: **I** = implementação inspecionada ou cenário executado; **P** = proposta/spec; **NV** = adoção, operação remota ou resultado ainda não verificados. Uma caixa I não torna todas as suas setas operacionais.

```mermaid
flowchart TB
  H["Humano — intenção, decisão e aceite"]
  CORE["I · Core: estado, dependências, histórias e governança"]
  ATLAS["I parcial · Atlas: ver e agir; telas restantes e adoção NV"]
  HOST["I · Cliente/hook: contexto, gates e sessão"]
  EXEC["I assistido · executor e ferramentas"]
  RUN["P · tentativa, resultado versionado e aceite E1"]
  DUR["P · supervisor persistente, retries e recovery"]
  WIKI["I · Behmerli: conhecimento, contexto e procedimentos"]
  LOOK["I parcial · índice, busca, manual e catálogo do acervo"]
  ID["I · Identity: direção e UI canônica"]
  V["I parcial · venture: produto e seus dados"]
  USE["NV · resultado aceito, utilizado e medido"]
  FB["I · feedback preservado; eficácia comportamental NV"]
  ECHO["I · Echo: captura autenticada"]
  R2["I no código · R2/Drive/acervo; restauração remota NV"]

  H --> ATLAS --> CORE
  H --> HOST --> EXEC
  CORE -->|"claim/checkpoint I; done só confere forma"| EXEC
  WIKI --> LOOK -->|"cobertura e tempo sem baseline concluído"| EXEC
  ID -->|"snapshot Atlas igual; Education divergente"| V
  EXEC -->|"integração e aceite por caso"| V
  V --> USE --> FB --> WIKI
  USE --> CORE
  EXEC -.-> RUN -.-> DUR
  H --> ECHO --> CORE
  ECHO -->|"upload + SQL sem atomicidade conjunta"| R2
  WIKI -->|"original local versionado em amostra; outros ponteiros NV"| R2
```

[FATO] Prism fornece processamento; Creator é consumidor e mantém dados próprios. Core não deve absorver schema privado de venture. Atlas recebe invariantes pelo domínio compartilhado; o cliente/hook continua sendo parte da fronteira de autorização assistida. [INFERÊNCIA] O mapa administrativo de projetos não basta para reconstruir a entrega: marca, oferta, processamento, persistência e UI podem estar em casas diferentes.

## 4. Matriz de revalidação — segundo cérebro

E1–E17 são referências de evidência definidas na seção 9; não são tasks ou decisões.

| Achado original | Estado e classe | Evidência atual e método | Contraevidência/limite | Impacto no uso | Consequência para prioridade |
|---|---|---|---|---|---|
| SC1 · Operação estruturada exige etapas técnicas | **Confirmado no template; parcial no uso geral.** Falha do caminho antigo e dívida de usabilidade. | E1: `adapter.list("schema/types")` continua no template; o schema está em `System/schema`. Configuração não aplica template automaticamente. Manual de primeira operação inspecionado. | Ctrl+N→Inbox é simples; o exercício salva anotação sem tipar objeto completo. Não foi operado Obsidian nativo nem observado Pedro. | Criação estruturada pode falhar ou exigir reparo; captura simples continua possível. | Planejar correção reversível da porta existente e medir o uso antes de construir outra interface/gerador. |
| SC2 · Recuperação/navegação parciais | **Confirmado, com omissão corrigida.** Limitação deliberada de índice + risco de descoberta. | E2: índice restringe wiki e seis tipos; teste puro comprova exclusão de Contexts. E3: catálogo do acervo presente e versionado. | Busca por texto, pastas, manual e catálogo já cobrem outras necessidades. O catálogo descreve nomes/contagens; não compreensão, integridade ou conteúdo. | “Não achei” depende da porta utilizada; catálogos e fontes são coisas diferentes. | Fazer baseline entre portas existentes. Catálogo novo ou semântica só se resolver falha real, evitando duplicação. |
| SC3 · Contrato e instrução divergentes | **Parcial.** Instruções antigas confirmadas; conflito de validação não demonstrado. | E1: `projeto`/`pessoal` mantêm folders de wiki e `fonte` menciona `raw/fontes`; template move por `schema.folder`. | E2: resolvedor permite qualquer tipo em Contexts; teste existente passa. `folder` sozinho não obriga toda página desse tipo a morar na wiki. | Operador/template pode escolher destino inadequado; o lint não está necessariamente contradizendo Contexts. | Alinhar consumidor/default e comentário; não redesenhar o schema inteiro com base nesses exemplos. |
| SC4 · Evidência aceita pela forma | **Confirmado por execução.** Limitação deliberada de validação; risco de confiança no resultado. | E4: `assertTaskDone` aceitou ponteiro para arquivo comprovadamente ausente, URL sintática sem verificação e ID sem artefato. `updateTask` chama esse validador. | Outcome com hash real, versão e revisão já pode ser produzido por disciplina. O G7 nunca prometeu verificar conteúdo. Não criamos task falsa nem fechamos registro alheio. | `done` pode ser consumido com confiança excessiva; hash existente também não prova qualidade/aceite. | Alta prioridade quando uma entrega alimenta outra. Usar «Exigir evidência verificável no done: commit que existe» (606d1bb1), separando existência, revisão e aceite. |
| SC5 · Recuperação de originais não demonstrada | **Não verificado remotamente; preservação local confirmada em amostra.** Risco não medido. | E3/E5: original Kallaway existe e é rastreado pelo Git; nota distingue autor, tradução e uso local. | Isso reduz a hipótese de ausência generalizada de preservação. Não prova cópia remota, acesso em outra máquina ou todos os bytes. | Indisponibilidade pode impedir conferência e aplicação; perda efetiva não foi observada. | Ensaio pequeno de recuperação merece prioridade antes de ampliar ingestão dependente de mídia. Não declarar emergência de perda sem evidência. |
| SC6 · Intenção não acompanha todo o estado | **Confirmado.** Divergência de estado/contrato. | E6: experimento `in_progress` com “Pausada”; decisão humana com execução narrada; inventário com `available_at=null`, `due` 03/11 e raia pronta. SQL vivo confirma este último caso. | `due` não é data de início; Core já tem `available_at` e dependências. O problema é preenchimento/reconciliação, não ausência de capacidade. | Fila pode oferecer algo cedo ou devolver decisão já registrada ao humano. | Reconciliar apenas os registros que bloqueiam a jornada escolhida; não reclassificar o portfólio inteiro nesta auditoria. |
| SC7 · Autonomia persistente não comprovada | **Confirmado no escopo, deliberado.** Proposta futura. | E7: owner avisa sem exclusividade; migration exclui fencing/lease. Não localizado `agent_run`/dispatcher/result_digest geral em `mcp/src` e migrations. Decisão/piloto vivos confirmados. | Chats assistidos e passagem de owner existem; nada prova ausência de todo agendador externo. A decisão já prefere piloto assistido e revalida necessidade. | Coordenação assistida atende ao uso atual; reinício/cancelamento/retorno atrasado requerem outro contrato. | Condicional a uma dor observada. Ausência não é motivo para adotar runtime agora. |
| SC8 · Utilidade/aprendizado sem medida concluída | **Confirmado no recorte; inferência causal ainda aberta.** Risco de valor. | E6/E8: experimento pausado; aceite do manual pendente; feedback injetado e testes de parsing existentes. | Há perguntas reais e revisões registradas; não se pode dizer que ninguém aprende ou usa nada. Não houve entrevista/medida humana nesta sessão. | Acervo, lint e contadores não demonstram tempo poupado ou erro evitado. | Prioridade alta de medição sobre uma entrega utilizada; não começar outro experimento amplo. |

## 5. Matriz de revalidação — ecossistema e Core

| Achado original | Estado e classe | Evidência atual e método | Contraevidência/limite | Impacto no uso | Consequência para prioridade |
|---|---|---|---|---|---|
| EC1 · Fundação operacional e avanços | **Confirmado na implementação/amostra; adoção parcial.** Capacidade existente. | E7/E9/E10: dependências, domínio, snapshots e cobertura inspecionados; 21 arquivos Core→Atlas iguais com CRLF/LF normalizado. | Tasks do quadro/detalhe e Observatório têm verificações históricas; F2 e semana de uso seguem abertas. | Evita repetir trabalho já feito; APIs de domínio podem servir a outros consumidores. | Preservar domínio único, transações e contratos; não substituir a fundação inteira. |
| EC2 · Portfólio maior que capacidade simultânea | **Parcial.** Diversidade confirmada, saturação não medida. | E11: 18 projetos e backlog de Creator/Identity; oferta e primeira casa abertas. | Pausados/arquivado e tasks futuras não são WIP real. Education tem aulas/decks reais em commits; Transcriptum tem escopo declarado de produção, sem reexecução aqui. | Frentes concorrentes podem diluir atenção; não temos duração/intervenções para quantificar. | Escolher um resultado no ciclo é boa hipótese de gestão; teto de WIP e escolha comercial dependem do humano e de dados, não da contagem bruta. |
| EC3 · Passagens ainda não comprovadas | **Confirmado como falta de prova integral; não como falha universal.** Risco de integração. | E11/E12: Creator tem persistência/swipe/uso em espera; Prism consumido como pacote; artefatos e entregas locais existem. | Quadro/detalhe do Atlas e original consultável são passagens já fechadas em seus escopos. Education produz material real; não está toda em hipótese. | Capacidade local pode não chegar ao usuário ou não preservar saída. | Pilotar uma passagem da jornada escolhida; não inventariar todas as ventures antes de agir. |
| EC4 · Drift-check contorna fronteiras | **Confirmado, com mitigação omitida.** Acoplamento e efeitos administrativos. | E13: consulta `voice_profiles` com config da venture e sempre chama `openTasksForFailures`; falta de credencial/contagem também retorna falha e INSERT é p1. | `recordUnreachable` marca três checks Supabase como `DORMENTE/ok:true` em erro de rede; nesse cenário não gera task. Credencial ausente, HTTP ruim e contagem ausente continuam no circuito de falha. Script não executado. | Auditoria pode alterar backlog e urgência sem observação suficiente do produto; não por todo erro de rede. | Prioridade alta antes de reutilizar o script como check de auditoria; separar observação, classificação e aplicação, preservando dormência deliberada. |
| EC5 · Brief escopado esconde dependências | **Confirmado em caso e mecanismo.** Limitação deliberada + dívida de descoberta. | E11/E14: filtro por projeto; frentes de marca na Identity e oferta no Creator; feedback registra omissão anterior. | Grafo, docs e perguntas apontadas já permitem recuperar dependência quando conhecida. Escopo pequeno protege contexto/privacidade. | Próxima ação pode omitir uma definição necessária. | Adicionar ponteiros da jornada ao plano; não carregar todo o ecossistema no brief nem transformar afinidade em bloqueio. |
| EC6 · Distribuição precisa provar adoção | **Confirmado, agora com divergência concreta.** Compatibilidade/distribuição. | E9: Atlas Core 21/21 igual; Atlas UI 10/10 igual; Education UI 8 arquivos, dois ausentes e cinco diferentes da Identity. E15: consumidor real das leituras legadas localizado. | Snapshot antigo pode ser deliberado e suficiente; ausência de componentes não usados não prova bug. Sem build/gesto/deploy da Education nesta auditoria. | Fonte atual não garante consumidor atual; SQL legado omite sessões abertas com atividade. | Tratar divergências pelo impacto no consumidor, não sincronizar tudo automaticamente. Priorizar semântica enganosa e componentes necessários à entrega. |
| EC7 · Governança gera custo administrativo | **Parcial.** Custo histórico real; defeito antigo reduzido por correção. | E8: fixtures atuais G1 passam; parser usa claim/resultado confirmado e ordem, não leitura+edição genérica; outcome registra Stop automático em 03/10. | Task da correção ainda aguarda pós-sessão; task sobre chamadas falhas permanece aberta apesar da cobertura em código. Não reproduzido falso positivo atual nem medido tempo humano. | Estado residual e fechamento incompleto podem aparentar falta de implementação e provocar retrabalho. | Encerrar a verificação residual apropriada antes de recodificar o G1; medir intervenções, não só quantidade de gates. |
| EC8 · Telemetria precisa medir utilidade | **Confirmado.** Atividade implementada; valor aberto. | E10/E16: cobertura explícita em código e snapshot vivo; Observatório tem consultas, mas telas/adoção F2 pendentes. | Custo não é inteiramente desconhecido; 132/172 sessões do recorte têm valor. Cobertura parcial pode ser conservadora, não perda efetiva de subagentes em cada sessão. | Custo ajuda comparar operações, mas não mede resultado utilizado ou cobrança real. | Usar valor com cobertura e esforço humano da jornada; não derivar ROI, eficiência de venture ou custo completo dos totais. |
| EC9 · Autonomia deve seguir confiabilidade | **Sustentado como recomendação, não lei causal comprovada.** Escolha deliberada. | E7/E17: direção decidida; E1 ainda condicionada a evidência e necessidade. Echo já é automação determinística delimitada. | Uma rotina pequena pode ter benefício sem runtime permanente. Não há benchmark que escolha fornecedor ou demonstre necessidade de operação noturna. | Mais execução pode ampliar erro; também pode reduzir trabalho mecânico num caso fechado. | Planejar piloto delimitado é possível; adotar autonomia persistente precisa de dor e ensaios de falha. |

## 6. Omissões relevantes e cenários adicionais

### A1 · Versão canônica e versão consumida são diferentes perguntas

[FATO] A UI do Atlas coincide com os dez arquivos da Identity na comparação local. A Education usa sua cópia em `ventures/infinitum-education/app/packages/ui`, não no diretório `packages/ui` da raiz da venture. Essa cópia tem oito arquivos: faltam `src/molecules.tsx` e `src/organisms.tsx`; diferem `scripts/build-tokens.mjs`, `src/atoms.tsx`, `src/index.ts`, `src/styles/base.css` e `src/styles/tokens.css`. Os imports observados usam átomos, BeamTracker e estilos; não demonstram dependência dos dois arquivos ausentes.

[INFERÊNCIA] Há atraso ou adaptação de snapshot, mas **não foi comprovada incompatibilidade funcional**. Um sync cego pode apagar adaptação ou exigir ajuste do consumidor. [RECOMENDAÇÃO] Para a mudança útil à jornada, comparar exports/tokens usados e registrar a revisão esperada, seguido de check do consumidor. [ABERTO] Deploy e impacto visual atual não verificados.

[FATO] Os quatro links Windows amostrados para `infinitum-watch` e `diagnostico-profundo`, em Claude/Codex, resolvem às fontes declaradas pelo manifesto. Isso refuta divergência generalizada entre fonte e cliente nesta amostra. Não certifica todas as skills, Mac, pacote Python efetivamente carregado ou processos já iniciados.

### A2 · Uma tela existente não mostra a mesma definição de sessão que o domínio

[FATO] `Atlas/lib/core.ts` conta sessões pelas encerradas nas últimas 24h e lista/ordena por `ended_at`; `/sessoes` e `/projetos` consomem essas funções. O domínio usa `COALESCE(checkpoint_at, ended_at)` e estado explícito. A consulta viva encontrou três sessões recentes do Core com checkpoint e `ended_at=null`, incluindo esta auditoria. Elas são excluídas do caminho legado por construção.

**Classificação:** divergência de cobertura comprovada. [ABERTO] A apresentação de apenas sessões encerradas poderia ser um filtro deliberado, mas precisa ser declarada; o rótulo observado “sessões nas últimas 24 h” não explicita esse recorte. Não foi medida a diferença numérica completa nem aberto o navegador. [RECOMENDAÇÃO] Escolher semântica da tela e conferir um caso aberto/encerrado antes de refatoração ampla. Isso é menor que construir um novo cockpit.

### A3 · Frase registrada e actor humano não são autenticação independente

[FATO] `acceptDecision` exige frase não vazia para agente e resolve o único actor humano. O G9 do hook confere que a frase ocorre em mensagem do usuário; não vincula criptograficamente frase, decisão, versão ou efeito. O trigger confere `decided_by` humano, não quem efetivamente solicitou a operação. O domínio aceita contexto/actor recebido de seu chamador.

[FATO] Há contrapesos reais: Atlas exige cookie derivado de segredo, flags de cookie e proxy; o adaptador carrega actor humano da conta; MCP/hook negam ausência de frase/transcript nos respectivos contratos. Na conexão viva amostrada, a role é `infinitum_core_app`, sem superuser/BYPASSRLS; RLS ativo/forçado foi observado nas 12 tabelas com `account_id`. Alterar a conta para UUID não existente, só dentro da transação de leitura, fez projetos visíveis passarem de 18 para zero.

**Classificação:** fronteira de confiança comprovada no desenho, risco de abuso **não medido**, sem exploração ou decisão falsa executada. RLS protege linhas segundo a conta selecionada; o cliente com credencial escolhe essa conta. Não constitui, sozinho, autenticação do usuário ou autorização por efeito. [RECOMENDAÇÃO] Manter o modo de clientes confiáveis para o uso assistido atual; antes de MCP remoto, multiusuário ou executor autônomo, testar vinculação e recusa por efeito em ambiente isolado. Não usar `human_quote` como credencial de uma API exposta.

### A4 · Preservação no Echo cruza dois sistemas sem atomicidade conjunta

[FATO] Echo faz upload no R2 antes do INSERT no Core. Cada arquivo recebe UUID; não há chave de idempotência nesse handler. Em erro da transação SQL, tenta deletar o objeto, e erro dessa limpeza é silenciado. Quando não há linha no RETURNING, responde erro sem a mesma limpeza.

Execução isolada do handler atual, com DB/R2 simulados e nenhum efeito remoto:

| Cenário simulado | Uploads | Transações | Deletes | Resposta |
|---|---:|---:|---:|---|
| SQL devolve nenhuma linha | 1 | 1 | 0 | HTTP 500 |
| SQL lança após upload | 1 | 1 | 1 | HTTP 502 |

[INFERÊNCIA] Se uma resposta SQL falhar depois de um commit efetivo, deletar o objeto pode deixar uma captura apontando para bytes ausentes. Retry pode criar outra captura/objeto; nenhum mecanismo de deduplicação por tentativa foi encontrado nesse caminho. Essa é uma consequência possível da janela, não prova de que ocorreu em produção. O primeiro ensaio ficou em HTTP 400 porque a fixture omitia `File`; foi corrigida apenas a simulação, e a tabela acima contém os resultados válidos.

**Classificação:** tratamento de erro e ausência de idempotência comprovados por inspeção/simulação; incidência, orphan count e perda efetiva **não verificados**. [RECOMENDAÇÃO] Antes de expandir captura automática de mídia, ensaiar resposta perdida após commit e conferir a reconciliação de ponteiro/objeto em ambiente isolado. Não requer adotar runtime; é confiabilidade de uma fronteira já existente.

### A5 · “Parcial” pode ser sinal conservador; não é quantidade de custo perdido

[FATO] Na consulta móvel de sete dias por `COALESCE(checkpoint_at, ended_at)`, havia 172 sessões, 132 com `cost_usd`, zero com cobertura `complete`, 56 `partial` e 101 sem bloco `facts.cost`; os 15 restantes têm bloco mas não são `complete`/`partial`. É um snapshot durante sessões vivas, não fechamento contábil. `hook.ts` declara a fonte de subagentes ausente em todo flush com transcript; não verifica primeiro se houve subagente. «Marcar subagente ausente só quando a sessão usou subagente» (231986b9) já descreve o residual.

[INFERÊNCIA] A ausência de sessões completas neste recorte não prova que todos os seus custos estejam subcontados. Mostra falta de certificação de cobertura e metadata conservadora. [RECOMENDAÇÃO] Para comparar um piloto, usar a mesma unidade de medição, declarar cobertura e contar tempo/retrabalho; não multiplicar custo da sessão por cada task tocada. [ABERTO] Fatura, custo total por resultado e retorno comercial não medidos.

### A6 · Feedback chega ao agente; aprendizagem ainda exige resultado observado

[FATO] O hook injeta regras e lista cadernos; esta sessão recebeu preferências e leu o caderno aplicável. A nota Kallaway distingue original, tradução e seção local, e adverte sobre alegações do autor sem fonte. São contraexemplos à ideia de proveniência ou feedback inteiramente ausentes.

[ABERTO] Não auditamos contradições/obsolescência de todo o conhecimento, taxa de erros após feedback, fidelidade integral de tradução nem recuperação em perguntas novas. [RECOMENDAÇÃO] Medir um erro recorrente em um caso já corrigido e um caso novo, junto à aplicação da jornada; a existência de arquivo ou contador de feedback não demonstra mudança de comportamento.

## 7. Prioridades reais: causa, impacto e dependência

Não há score numérico: falta baseline para aparentar precisão. A ordem distingue o que orienta a estratégia do que precisa virar implementação depois de escolhido o escopo.

| Ordem | Problema a priorizar | Causa versus sintoma | Impacto, recorrência e confiança | Custo de atraso e dependência |
|---|---|---|---|---|
| 1 | Escolher uma entrega recorrente e medir a passagem até uso | Causa possível: ausência de resultado/aceite observado por jornada. Sintomas: acervo cresce, componentes existem, estratégia continua aberta. | Impacto transversal; casos de manual, wiki, Creator e cockpit pendentes; confiança alta nos limites, média na predominância causal. | Sem isso, cada otimização escolhe seu próprio alvo. Depende de destinatário e aceite humano, não de runtime novo. |
| 2 | Calibrar a confiança em `done` e no artefato consumido | Causa comprovada: G7 valida formato. Sintoma: estado final pode ser tomado como prova. | Afeta cada conclusão e encadeamento; cenário falso executado sem banco. Não medimos frequência de entregas incorretas. | Atraso encarece revisão/retrabalho quando outra etapa consome o resultado. Task existente pronta; separar existência, versão, revisão e aceite. |
| 3 | Verificar preservação/recovery da mídia selecionada | Causa: bytes e metadados atravessam stores separados; recuperação integral sem ensaio. Sintoma possível: original inacessível/ponteiro vazio. | Consequência potencial alta; janela Echo demonstrada, incidentes e frequência desconhecidos. | Antes de aumentar captura automática de mídia. Um caso representativo e falha simulada são menores que um projeto de backup geral. |
| 4 | Remover um atrito comprovado da jornada | Causa: template antigo, escopo não declarado de consulta, estado incompleto ou semântica legada. Sintoma: erro, “não achei”, fila/atividade enganosa. | Mecanismos confirmados; recorrência humana ainda não cronometrada. | Correções baratas podem entrar no ciclo desde que tenham consumidor. Não precisamos de catálogo global ou redesenho para começar. |
| 5 | Limitar efeitos e compatibilidade de verificadores/consumidores | Causa: drift-check mistura observação e apply; cópias sem revisão de UI declarada. Sintomas: p1 automática, atraso ou adaptação não explicada. | Efeitos/deriva confirmados; urgência funcional da Education não demonstrada. | Antes de rodar check como auditoria ou sincronizar consumidor. Priorizar o que afeta a entrega escolhida. |
| Condicional | Autorização forte, tentativa durável e concorrência automática | Causa: contrato atual confia no host/cliente e é assistido. Sintoma futuro: efeito sem autorização adequada, duplicidade/retorno atrasado. | Importante na nova fronteira; nenhum abuso ou executor persistente certificado aqui. | Bloqueia exposição/autonomia ampliada, não consulta ou planejamento assistido. Provar necessidade primeiro. |

[RECOMENDAÇÃO] Não priorizar neste momento a troca do Core, fusão de repos, banco vetorial, catálogo novo universal ou runtime escolhido por popularidade. Não há comparação que demonstre ganho sobre as portas e componentes atuais. Também não reimplementar G1 a partir do feedback antigo: primeiro concluir seu residual de verificação.

## 8. Temos informação suficiente para quais escolhas?

“Suficiente” é relativo à escolha e ao custo de errar. **Melhoria reversível:** contrato/cenário conhecidos e escopo pequeno. **Piloto:** hipótese, entrada, saída, destinatário, limites e medida definidos. **Mudança estrutural:** alternativa comparada ao baseline com adoção, falha, autorização e custo relevantes verificados.

| Escolha estratégica possível | O que já sabemos | Lacuna relevante | Pode mudar a escolha? | Menor verificação necessária | Suficiente para planejar? |
|---|---|---|---|---|---|
| Jornada prioritária | Manual tem exercício concreto; Education tem entrega recorrente; Creator tem oferta/persistência/primeira casa abertas. | Destinatário, urgência e resultado que o humano quer no próximo ciclo. Tipo: decisão humana + observação. | Sim: pode mudar casa e sequência. | Nomear uma entrega já necessária, uma pessoa usuária e seu critério de aceite; usar a operação do manual para localizar atrito do segundo cérebro. | **Piloto: sim.** Escolha comercial definitiva: não. |
| Redução de atrito | Template e divergências de semântica/destino estão localizados; captura Inbox funciona no contrato. | Qual falha ocorre no caminho realmente usado e quantas intervenções custa. Tipo: uso. | Muda ordem e necessidade de outra UI, não a invalidade do caminho antigo. | Uma tentativa humana do exercício, anotando erro e tempo, sem modificar ferramenta durante a observação. | **Reversível: sim.** Redesenho amplo: não. |
| Recuperação/consulta | Índice, busca, pastas e catálogo existem; cobertura é distinta. | Acerto/tempo e falsos negativos em pergunta concreta. Tipo: medida. | Sim: pode dispensar catálogo adicional/semântica. | Uma pergunta por domínio fora/dentro da wiki com fonte esperada; ampliar para dez só para comparar recuperação. | **Baseline/piloto: sim.** Escolha de motor: não. |
| Confiança da evidência | Falso ponteiro aceito; tarefa de verificação já existe; atualização de detalhe usa versão. | Contrato para artefato indisponível, versão revisada e aceite editorial/humano. Tipo: decisão de contrato. | Muda regra e consumidor; não elimina necessidade de declarar verificação. | Conferir artefato real de uma entrega em seu repo e separar existência, teste, revisão e aceite. | **Melhoria/piloto: sim.** Aceite automático geral: não. |
| Preservação/recovery | Original versionado em amostra; risco Echo cruzando R2/SQL localizado. | Recuperação fora do checkout, resposta perdida e histórico real de falhas. Tipo: técnica + acesso remoto. | Sim: muda urgência e solução de retry/armazenamento. | Um item com texto/mídia recuperado em pasta isolada e uma simulação de resposta perdida após commit; sem apagar/uploadar produção. | **Planejar ensaio: sim.** Certificar recovery: não. |
| Integração/distribuição | Atlas snapshots iguais; Education diferente; dependências de marca/oferta vivem em projetos distintos. | Versão usada/deploy e compatibilidade dos componentes necessários. Tipo: técnica + acesso. | Sim: pode pedir sync, preservar fork ou nenhuma mudança. | Comparar exports/tokens usados por uma tela e sua revisão efetiva, seguido de check/gesto desse consumidor. | **Plano delimitado: sim.** Sync geral/mudança de arquitetura: não. |
| Governança e fila | Campos de disponibilidade já existem; G1 corrigido em código/testes, verificação residual aberta. | Pausas ainda pertinentes, autorização original e intervenção realmente desnecessária. Tipo: origem + uso. | Sim: evita refazer correção ou retomar escopo antigo. | Relê origem de uma pausa e confere pós-sessão da correção G1; não editar alheios nesta auditoria. | **Triagem/piloto: sim.** Nova política/teto: depende do humano. |
| Próximo grau de autonomia | Decisão vigente prefere E1 assistido; execução durável geral não localizada; Echo já automatiza captura. | Qual espera ou tarefa repetitiva justifica dispatch/persistência. Tipo: uso + técnica. | Sim: pode dispensar runtime ou mudar seu perfil. | Uma operação interna delimitada com resultado versionado, uma falha, cancelamento e retomada previstos; primeiro comprovar a necessidade. | **Piloto assistido: sim, com gatilhos revalidados.** Runtime persistente: não. |
| Autorização remota/multiusuário | Host/hook e segredo único compõem a confiança; RLS amostrado funciona. | Vínculo identidade→efeito→artefato e credenciais da fronteira nova. Tipo: técnica + decisão. | Sim, estruturalmente. | Uma matriz de atores/efeitos e teste isolado de frase inventada/reutilizada, actor errado e efeito fora do escopo, sem decisão real. | **Modelar a fronteira: sim.** Expor/adotar: não. |
| Custo/valor e prioridade entre ventures | Atividade/custo parcial disponíveis; oferta ainda pede validação; materiais reais existem. | Receita/margem, demanda, tempo de entrega, manutenção e resultado utilizado. Tipo: econômica + observação. | Sim: pode inverter a preferência entre casas. | Comparar um ciclo real de duas candidatas pelos mesmos dados observáveis; sem inventar ROI ou atribuir toda sessão a cada task. | **Desenhar coleta: sim.** Ordenar por rentabilidade: não. |

### Lacunas que realmente podem mudar a estratégia

1. **Necessidade e aceite da jornada.** Fecha-se com uma entrega/destinatário real e uma operação observada. Sem isso, podemos definir princípios e ensaios, mas não o investimento principal do ciclo.
2. **Recovery e idempotência na fronteira usada.** Fecha-se com um item restaurado e falha isolada. Pode elevar preservação acima de navegação quando houver mídia relevante.
3. **Versão efetiva do consumidor escolhido.** Fecha-se com revisão, exports usados e um check do consumidor. Pode dispensar sync ou revelar bloqueio de integração; Mac/deploy continuam fora da amostra local.
4. **Necessidade de persistência e autorização da nova execução.** Fecha-se com um fluxo que precisa continuar após falha/espera e seus efeitos autorizados. Sem esse fluxo não há problema concreto para comparar runtimes.
5. **Economia da entrega, se a decisão for comercial.** Fecha-se com demanda, esforço, receita/margem observados no ciclo. Não é requisito para corrigir o template ou medir recuperação.

[RECOMENDAÇÃO] Podemos elaborar agora a estratégia **por frentes**, preservando essas condições como gates de decisão. Não precisamos pesquisar mais fornecedores para planejar as melhorias reversíveis. Conhecer documentação de como fazer não substitui prova de que funciona aqui; nenhuma técnica externa foi selecionada ou adotada nesta auditoria.

## 9. Evidências e limites verificáveis

Os caminhos em texto são relativos à raiz `C:/Users/kadil/Documents/Projects/Infinitum`. `Atlas/` abrevia `systems/infinitum-atlas/`; `Prism/`, `systems/infinitum-prism/`; `Creator/`, `ventures/infinitum-creator/`. Links relativos deste relatório apontam para o repo Core. As referências ao vault apontam para `Behmerli/` nessa raiz.

| Ref | Ponteiro e escopo |
|---|---|
| E1 | `Behmerli/System/Templates/🧩 Nova página.md:6` (listagem), `:44–46` (move por schema); `.obsidian/plugins/templater-obsidian/data.json:10`; `.obsidian/app.json:2–3,8–11`; `System/schema/types/projeto.yaml:3`, `pessoal.yaml:4`, `fonte.yaml:48`. Demais caminhos desta linha são relativos ao Behmerli. Inspeção de arquivos, sem gesto nativo. |
| E2 | [wiki-index.ts](../../../../infinitum-core/mcp/src/harness/wiki-index.ts), linhas 11, 23, 50–77; [vault-layout.ts](../../../../infinitum-core/mcp/src/harness/vault-layout.ts), linhas 83–115; [testes do índice](../../../../infinitum-core/mcp/test/wiki-index.unit.test.ts), linhas 17–39; [testes do layout](../../../../infinitum-core/mcp/test/vault-layout.unit.test.ts), linhas 17–24; `harness.config.json:147–155`. Testes puros executados. |
| E3 | [acervo-index.ts](../../../../infinitum-core/mcp/src/harness/acervo-index.ts), linhas 1–5; [script do catálogo](../../../../infinitum-core/mcp/scripts/acervo-index.ts), linhas 36–76; `Behmerli/System/acervo/index.md:3–9`, rastreado por Git. Totais de bytes pertencem ao catálogo consultado, não inventário físico atualizado por esta auditoria. Script escreve/apaga páginas geradas e não foi executado. |
| E4 | [validate.ts](../../../../infinitum-core/mcp/src/harness/validate.ts), linhas 9–16,111–131; [tasks.ts](../../../../infinitum-core/mcp/src/harness/tasks.ts), linha 237; [teste DoD](../../../../infinitum-core/mcp/test/harness.unit.test.ts), linhas 37–49. Probes de `assertTaskDone` em memória: arquivo inexistente→aceito, URL não consultada→aceita, ID sem artefato→aceito. |
| E5 | `Behmerli/System/manual/primeira-operacao.md:11–57`; `wiki/frameworks/copywriting/Short-Form Storytelling (Kallaway)/Short-Form Storytelling (Kallaway).md:14,122–123`; original na mesma pasta confirmado por `git ls-files --error-unmatch`. Confirma preservação/rastreio local, sem comparação integral tradução↔original nem restore remoto. |
| E6 | MCP `read_task` vivo de «Rodar o experimento de 14 dias da wiki no repertório de IA e conteúdo» (4b8c899e), «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem (Karpathy,…» (006d6f9f), «Repetir o inventário de processos repetidos e skills» (41fa63de) e «Escrever o guia do vault novo para o Pedro» (c675aaf2). SQL READ ONLY confirma `41fa63de` pronta, disponibilidade nula e prazo 03/11. Não alterados. |
| E7 | [owner.ts](../../../../infinitum-core/mcp/src/harness/owner.ts), linhas 1–18,147–150,285–348; [migration 008](../../../../infinitum-core/migrations/008_task_owner_session.sql), linhas 17–25; busca delimitada `mcp/src`+migrations por `agent_run`, dispatcher, result_digest, lease/fencing. `read_decision` vivo: «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d); task «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), ainda aberta/condicionada. |
| E8 | [transcript.ts](../../../../infinitum-core/mcp/src/hook/transcript.ts), linhas 163 e 543–585; [hook.unit.test.ts](../../../../infinitum-core/mcp/test/hook.unit.test.ts), testes G1 por resultado e ordem, G9 e preferências; [preferences.ts](../../../../infinitum-core/mcp/src/hook/preferences.ts), linhas 77–111. Outcome vivo de «G1 tasks: cobrar progresso só com vínculo explícito de trabalho» (f8e284af): commit `99cddf1`, fixtures/replay e Stop automático históricos; pós-sessão pendente. «G1 tasks: ignorar chamada do Core que falhou» (ad4afed3) continua aberta. |
| E9 | `Atlas/scripts/sync-core.mjs:13–54`, `packages/core-domain/SOURCE.json`; comparação 21 arquivos com CRLF/LF normalizados: sem diferenças, fonte `91a01d781c5a9689ae8d9f236cbe6f379265eb28`, `dirty:false`. `scripts/sync-ui.mjs:1–13`; comparação de nomes/bytes Identity UI→Atlas 10/10 iguais e →Education app 8/10, cinco diferentes. Scripts de sync não executados. Manifesto/realpath dos quatro links Windows amostrados conferidos. |
| E10 | [store.ts](../../../../infinitum-core/mcp/src/hook/store.ts), linhas 110–128; [session-cost.ts](../../../../infinitum-core/mcp/src/harness/session-cost.ts), linhas 6–22; [observatory.ts](../../../../infinitum-core/mcp/src/harness/observatory.ts), linhas 255–260. Domínio registra cobertura; consumidor Atlas tem commit `cac5146`. Outcome de «Criar as leituras do Observatório no domínio do Core» (e3757921) relata comparação viva e testes anteriores, não repetidos aqui. |
| E11 | MCP `list_projects`, `list_tasks` de Core, Creator, Identity, Atlas e Education, sem truncamento nas listas utilizadas. «[CRE-010] Definir proposta de valor final e pricing do Creator» (5da51626), «Confirmar o Creator/swipe como primeira casa sobre a fundação» (a6e03ed2), «Separar a marca em herança e próprio: Infinitum, Creator e Pedro Priori» (496d5911), «Aplicar Marca como mundo à narrativa: inimigo, personagem, teses e temporada» (1d930f67). |
| E12 | `Prism/README.md:3–10`, `Creator/pyproject.toml:11–13`; consumidor previsto/imports, sem certificar pacote carregado. Outcomes de «Criar o quadro de tasks com filtros no Atlas» (4704ebe5) e «Criar a página da task no Atlas» (6ede9c6b) relatam testes reais/375px; último sem deploy. Education commits `e69a4a4`/`c007b1d` registram blocos de Aula 4; não comprovam recebimento/resultado do aluno. |
| E13 | [drift-check.ts](../../../../infinitum-core/mcp/scripts/drift-check.ts), linhas 53–65,124–157 e 388–445. `DORMANT_SUPABASE` marca Creator/Vault como OK dormente em erro de rede; credencial ausente/HTTP ruim/contagem ausente usam falha. Updates/INSERT p1 seguem no final. Inspeção, sem execução. |
| E14 | [brief.ts](../../../../infinitum-core/mcp/src/harness/brief.ts), linhas 153–166,197–204; `Behmerli/Contexts/pedro-priori/feedback/core-tasks.md`, item `fb-core-tasks-006`; dependências de marca/oferta em E11. |
| E15 | `Atlas/lib/core.ts:22–23,32–36,48–50,79–83`; `Atlas/app/projetos/page.tsx:5,12,41,63`; `Atlas/app/sessoes/page.tsx:4,10`; [session-sql.ts](../../../../infinitum-core/mcp/src/harness/session-sql.ts), linhas 5–20. Três sessões recentes com checkpoint e fim nulo confirmadas em SQL READ ONLY. [task-detail.ts](../../../../infinitum-core/mcp/src/harness/task-detail.ts), linhas 75–83, protege edição por versão sob lock; não generalizar ausência de controle de concorrência. |
| E16 | SQL READ ONLY via `db.withTransaction`, com `SET TRANSACTION READ ONLY`, em 13/10: role app sem BYPASSRLS/superuser; catálogo RLS das 12 tabelas com account_id; probe 18→0 projetos com UUID alheio não existente. [db.ts](../../../../infinitum-core/mcp/src/db.ts), linhas 83–121; `migrations/001_core_schema.sql:195–228`. Telemetria de sete dias descrita em A5. Teste não certifica policies de todas as operações/tabelas nem segurança multitenant ponta a ponta. |
| E17 | [Echo index.js](../../../../infinitum-core/echo/src/index.js), linhas 34–46 (auth),61–89 (SQL/cleanup),118–128 (upload),197–202 (UUID); [capture.js](../../../../infinitum-core/echo/capture.js), linhas 38–52 (envio). Simulação em memória do handler com neon/R2 stubs, sem rede ou storage. `Atlas/proxy.ts:6–22`, `lib/core-write.ts:34–75`, `app/actions.ts:34–38`; [decisions.ts](../../../../infinitum-core/mcp/src/harness/decisions.ts), linhas 1–6,36–56; [gates.ts](../../../../infinitum-core/mcp/src/hook/gates.ts), linhas 167–195. Inspeção de fronteira, sem teste de invasão/aceite real. |

### Verificação da própria auditoria

[FATO] `npm run typecheck` e `npm run lint` passaram. A seleção de testes sem banco — `harness.unit`, `wiki-index.unit`, `vault-layout.unit`, `acervo-index.unit`, `hook.unit` — teve **94 aprovados, zero falhas e zero skips**. A primeira execução teve 93 aprovados e uma falha de ACL ao criar o Git temporário da fixture; a mesma seleção, fora do sandbox, passou. A falha inicial é de ambiente e não foi contada como defeito do produto. Probes extras DoD/Echo não gravaram dados reais.

[ABERTO] Não foi executado `npm test` completo nesta auditoria: inclui testes com banco/transações e o pedido é de checks sem efeitos. O resultado verde anterior de 228 testes é histórico, não uma certificação atual de toda a suíte. Não houve novo build/e2e, deploy, teste nativo Obsidian, acesso remoto a R2/Drive, inventário de agendadores ou inspeção de Mac. Essas lacunas restringem as conclusões operacionais, não o aceite do relatório documental.

[FATO] O trabalho desta sessão escreve apenas este relatório e o estado de sua própria task/checkpoints. Arquivos e staging preexistentes foram preservados; nenhum script de sync, drift-check, indexação, migration, instalação, publicação ou reclassificação foi executado. Diff/links/estrutura do relatório são conferidos antes do commit seletivo.

## 10. Rastreio e próximo passo

| Consequência da auditoria | Destino já existente ou sem ação |
|---|---|
| Entrega do relatório | «Auditar os diagnósticos do segundo cérebro e do ecossistema» (441f4ee7). |
| Operação sem LLM e exercício humano | «Escrever o guia do vault novo para o Pedro» (c675aaf2), mantém aceite humano pendente. |
| Prova de artefato | «Exigir evidência verificável no done: commit que existe» (606d1bb1), existente; esta auditoria não assume nem implementa. |
| Reconciliar experimento e origem | «Rodar o experimento de 14 dias da wiki no repertório de IA e conteúdo» (4b8c899e) e «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem (Karpathy,…» (006d6f9f), existentes; sem mudança de responsável/autorização. |
| Check/apply e verificação de cópias | «Estender drift-check: cross-check core.* entre si, repos não commitados, severidade» (88265b90), existente; a divergência da Education informa a revalidação do gatilho, sem iniciar a task. |
| Verificação residual do G1 | «G1 tasks: cobrar progresso só com vínculo explícito de trabalho» (f8e284af), conferir pós-sessão; «G1 tasks: ignorar chamada do Core que falhou» (ad4afed3), reconciliar escopo já coberto antes de implementar. |
| Cobertura conservadora | «Marcar subagente ausente só quando a sessão usou subagente» (231986b9), existente. |
| Cockpit e adoção | «F2 Atlas: tasks, raia Precisa do Pedro, Observatório e fila de anotação» (ad6216d5), existente. |
| Primeira casa | «Confirmar o Creator/swipe como primeira casa sobre a fundação» (a6e03ed2), continua escolha humana; não foi decidida nesta auditoria. |
| Próximo grau de execução | «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), existente, condicionado à necessidade e aos gatilhos. |
| Template/schema, semântica legada das sessões, baselines e medidas de jornada | **sem ação: motivo** — recomendações para a estratégia; implementação não autorizada e escopo final depende da jornada escolhida. |
| Ensaio de recovery, compensação/idempotência Echo e autorização da fronteira nova | **sem ação: motivo** — verificações propostas que podem exigir ambiente isolado/acesso; não se criou backlog de implementação nem se tocou produção. |
| Limite de frentes, sincronização geral ou escolha por rentabilidade | **sem ação: motivo** — falta decisão humana/baseline econômico; contagens e diferenças de bytes não bastam para impor política. |

**Um próximo passo pequeno:** executar uma vez o exercício `Behmerli/System/manual/primeira-operacao.md` — encontrar a referência, conferir o original e salvar a anotação — registrando tempo e o primeiro impedimento. É o menor teste já preparado que pode alterar a ordem entre recuperação, preservação e atrito. Depois disso, a estratégia pode escolher um gargalo desse percurso ou uma entrega recorrente com destinatário real; não precisamos abrir outra pesquisa ampla para começar.
