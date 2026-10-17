# Diagnóstico do ecossistema e do Core

13/10/2026 · «Diagnosticar gargalos do ecossistema e do Core» (a96f73c0). Complementa [o diagnóstico do segundo cérebro](diagnostico-segundo-cerebro-2026-10-12.md).

**Conclusão:** o ecossistema tem responsabilidades definidas e uma fundação operacional implementada. Seu risco principal é consumir capacidade na coordenação, expansão e manutenção das próprias partes sem demonstrar ganho proporcional em jornadas completas. O Core precisa aumentar confiança e reduzir intervenção; as ventures precisam provar resultados para seus usuários; a composição entre ambos precisa ser testada como uma experiência única.

[INFERÊNCIA] O gargalo dominante está nas passagens entre as partes: demanda → prioridade → execução → integração → uso → resultado. Essa leitura tem apoio nos casos abaixo. Não é uma auditoria completa de produção, rentabilidade ou de todos os bancos das ventures.

## 1. O que manter e o que já avançou

[FATO] O Core implementa domínio compartilhado, dependências de tasks, histórias/ondas, reserva por conversa, fila humana, decisões, triagem e telemetria. `mcp/src/harness/writes.ts` exporta funções para consumidores externos ao MCP, sem acoplar essa porta a driver/env. O Atlas usa essa porta para escritas e leituras relevantes; não procede repetir como atual o diagnóstico antigo de todas as escritas duplicadas.

[FATO] Na conferência local, os 21 arquivos enumerados em `systems/infinitum-atlas/packages/core-domain/SOURCE.json` coincidem com os correspondentes do checkout atual do Core, normalizando apenas CRLF/LF. O manifesto registra origem, revisão e `dirty: false`. Isso prova paridade dessa amostra local, não deploy ou adoção em todas as máquinas.

[FATO] `mcp/src/hook/store.ts:105–128` diferencia custo completo, parcial e desconhecido, com modelos sem preço e fontes ausentes. A ausência de cobertura explícita, apontada em análises anteriores, teve avanço e não deve ser apresentada como inteiramente sem solução.

[RECOMENDAÇÃO] Preservar essas escolhas: domínio único para invariantes, conteúdo nas casas canônicas, runtimes substituíveis, autoridade humana para decisões irreversíveis e arquitetura que cresce por necessidade demonstrada. Separação de responsabilidades continua útil; não há evidência aqui que justifique fundir repos ou substituir o Core inteiro.

## 2. O portfólio tem mais possibilidades do que uma pessoa consegue conduzir como frentes simultâneas

[FATO] A consulta de projetos retorna 18 registros, incluindo projetos exploratórios, pessoais, produtivos, pausados e arquivado. Na consulta anterior à criação desta task, havia 61 tasks ativas no Core; o Creator tinha 32 e a Identity sete. Esses números incluem espera e trabalho futuro: não significam que todas estejam sendo executadas ao mesmo tempo.

[FATO] Há frentes de proposta comercial, captura/swipe, geração, marca, UI, pesquisa, rotina pessoal e infraestrutura. «[CRE-010] Definir proposta de valor final e pricing do Creator» (5da51626) permanece aberta e pede validação com pessoas. «Confirmar o Creator/swipe como primeira casa sobre a fundação» (a6e03ed2) continua humana. Não foi obtida medida financeira atual para escolher um projeto por rentabilidade.

[INFERÊNCIA] Sem um limite explícito de frentes que recebem execução, cada nova peça útil compete com a entrega da peça anterior. A visão de ecossistema pode produzir uma dívida de atenção: mais caminhos para lembrar, revisar, sincronizar e decidir.

[RECOMENDAÇÃO] Preservar as ideias, mas escolher uma jornada principal de entrega por ciclo curto. Manter a manutenção essencial e a rotina pessoal com escopo limitado; expansão só entra quando destrava essa jornada. O limite é sobre investimento e execução simultânea, não sobre apagar backlog ou abandonar a visão.

**Critério:** uma entrega visível chega ao usuário no ciclo; capacidade nova de infraestrutura tem consumidor identificado e impedimento observado. Quantidade de tasks fechadas não substitui esse resultado.

## 3. A arquitetura descreve casas; falta comprovar mais passagens entre elas

[FATO] Prism se define como processamento consumido pela venture, sem banco próprio; Creator possui tasks para persistir captura, autópsias, blueprints e uso/resultados. Há dependências M:N e ondas calculadas no Core. Isso mostra componentes e planejamento, mas não comprova todo fluxo operando em produção.

[INFERÊNCIA] Uma capability implementada pode permanecer fora da experiência real porque faltam persistência, integração na UI, credenciais, operação humana ou aceite da etapa seguinte. “Existe no domínio” e “o usuário consegue concluir” são evidências distintas.

[RECOMENDAÇÃO] Para cada jornada escolhida, definir poucas passagens com entrada, saída, dono, versão, critério de aceite e tratamento de falha. Usar os componentes disponíveis para executar um caso completo, antes de generalizar o fluxo.

Exemplo de jornada proposta, sem autorização de implementação ou publicação:

```mermaid
flowchart LR
  A[Demanda real] --> B[Core: trabalho e autorização]
  B --> C[Executor e ferramentas]
  K[Behmerli: conhecimento e procedimento] --> C
  I[Identity: direção e componentes] --> C
  C --> D[Venture: resultado preservado]
  D --> E[Revisão e uso real]
  E --> F[Resultado e correção rastreáveis]
  F --> B
  F --> K
  B --> G[Atlas: ver e agir]
  G --> B
```

O diagrama mostra composição desejada, não afirma que todas as setas tenham execução automática hoje. Publicação e outras ações externas continuam sob autorização humana.

## 4. O Core tem autoridade clara, mas alguns caminhos contornam a própria fronteira

[FATO] `mcp/scripts/drift-check.ts:123–157` lê a configuração do Creator e consulta diretamente `voice_profiles` no endpoint REST da venture. O mesmo script cria/atualiza tasks no Core, em `openTasksForFailures`, linha 388, invocada ao final. Os novos registros de falha recebem prioridade 1 no INSERT. Inspecionei o código; não executei esse script nem consultei o banco do Creator.

[INFERÊNCIA] Um verificador da fundação passa a conhecer detalhes internos de um produto e pode confundir “estado não observado”, “dependência indisponível” e “falha que exige correção urgente”. Isso aumenta acoplamento e pode gerar manutenção da plataforma a partir de uma expectativa do produto que deixou de valer.

[RECOMENDAÇÃO] A venture publica seu relatório de saúde com versão, horário e resultado observado; o Core interpreta esse contrato. Separar relatório de diagnóstico da aplicação de correções e criação de backlog. Severidade e efeito precisam ser explícitos. A dívida já está reconhecida em «Estender drift-check: cross-check core.* entre si, repos não commitados, severidade» (88265b90).

**Critério:** nenhum check da fundação depende do schema privado de uma venture; uma auditoria pode ser executada sem criar/editar tasks; ausência de acesso não é tratada como comprovação de defeito do produto.

É legítimo que o repo Core abrigue ferramentas de fundação e memória. O problema comprovado aqui é uma fronteira de responsabilidade contornada, não o tamanho da pasta por si só.

## 5. Escopo por projeto protege contexto, mas pode esconder dependências do produto

[FATO] O brief consulta tasks pelo projeto da sessão (`mcp/src/harness/brief.ts`, filtro de `f.project_id`). Há grafo de dependências e histórias. Entretanto frentes de um mesmo produto vivem em projetos diferentes: «Separar a marca em herança e próprio: Infinitum, Creator e Pedro Priori» (496d5911) e «Aplicar Marca como mundo à narrativa: inimigo, personagem, teses e temporada» (1d930f67) estão na Identity, enquanto oferta e implementação ficam no Creator. O caderno `feedback/core-tasks.md`, item fb-core-tasks-006, registra uma omissão real dessas frentes em resposta anterior.

[INFERÊNCIA] O mapa administrativo dos repos/projetos não coincide integralmente com o mapa causal da entrega. O operador pode apresentar código ou rename como próximo passo e deixar de fora a definição que o orienta.

[RECOMENDAÇÃO] Manter o brief pequeno e escopado, acrescentando ponteiros explícitos às dependências externas pertinentes da jornada, com motivo e estado. Relação “afeta este resultado” pode ser mais ampla que bloqueio de execução; não transformar toda afinidade em dependência rígida. Evitar carregar dados de outros projetos indiscriminadamente.

**Critério:** ao responder “onde paramos” de um produto, encontrar as frentes necessárias nos outros projetos sem ler todo o ecossistema. Uma marca ainda proposta não deve aparecer como especificação já aceita.

## 6. Distribuição ainda depende de provar que cada consumidor recebeu a mudança

[FATO] O Atlas usa snapshot versionado do domínio do Core; seu script `sync-core.mjs` registra SOURCE.json. `sync-ui.mjs` copia a UI da Identity, sem manifesto de revisão/digest produzido por esse script. Não foi feito nesta pesquisa um comparativo integral de UI/skills/máquinas; portanto não afirmo que as cópias estejam divergentes.

[FATO] `lib/core.ts` do Atlas ainda contém leituras SQL para páginas legadas, enquanto outras telas usam o domínio compartilhado. As leituras de contagem/última sessão na parte legada usam `ended_at` em filtros e ordenação. Elas podem precisar de reconciliação com a semântica atual de sessão; esta pesquisa não demonstrou um número incorreto na UI.

[INFERÊNCIA] Uma correção no lugar canônico não garante adoção em todo consumidor. A mistura de portas antigas e novas torna essa comprovação mais importante. Não é motivo suficiente para criar imediatamente um servidor central para tudo.

[RECOMENDAÇÃO] Comprovar, por mudança relevante: fonte alterada → consumidor sincronizado → check do consumidor → interface utilizando → versão em uso. Automatizar verificação de origem e compatibilidade onde a repetição justificar. Paridade de bytes, compatibilidade e comportamento são três verificações distintas.

**Critério:** localizar a revisão efetiva de cada componente num consumidor; detectar atraso incompatível; corrigir uma leitura legada quando houver semântica divergente ou caso real, sem refatoração ampla apenas para uniformizar arquivos.

Esse método segue princípios de APIs pequenas, modularidade, versionamento e mudanças de escopo reduzido descritos no [Google SRE — Simplicity](https://sre.google/sre-book/simplicity/). Não implica adotar uma arquitetura distribuída maior.

## 7. Governança tem valor, mas precisa reduzir a necessidade de governar manualmente

[FATO] As regras exigem ciclo explícito de claim, checkpoint, entrega e evidência. O caderno de feedback registra o custo de gates que cobravam ação sem vínculo suficiente de trabalho. Tasks de correção e medição continuam no Core; esta análise não reproduziu um falso positivo atual.

[INFERÊNCIA] Se o usuário precisa acompanhar repetidamente claims, explicar gates, reclassificar fila e reconciliar estado, a plataforma transfere custo administrativo para quem deveria ajudar. Há um risco de o ecossistema se tornar um produto que demanda que o próprio Pedro trabalhe como operador da infraestrutura.

[RECOMENDAÇÃO] Medir intervenções humanas por entrega aceita, interrupções sem ação necessária e tempo de retomada. Gatilhos mecânicos devem aplicar o contrato automaticamente; exceções devem chegar agrupadas, com evidência, motivo e próxima ação. Não remover gates por impressão: corrigir falsos positivos demonstrados e medir a mudança.

**Critério:** uma rodada de trabalho exige menos intervenções para o mesmo nível de confiança. Uma regra nova declara qual falha evita e quanto atrito adiciona. Taxa de disparo, isolada, não mede sucesso de um gate.

## 8. Telemetria de atividade precisa encontrar utilidade, adoção e resultado

[FATO] Há agregados do Observatório no domínio do Core e cobertura de custo explícita. «F2 Atlas: tasks, raia Precisa do Pedro, Observatório e fila de anotação» (ad6216d5) continua aberta e tem como aceite rotas reais, testes e uma semana de uso. A existência das leituras é progresso, não prova de todo esse aceite.

[INFERÊNCIA] Sessões, tokens, gates e commits explicam esforço e comportamento da ferramenta. Não dizem, sozinhos, se uma decisão ficou melhor, um conteúdo foi utilizado, um serviço foi entregue ou o Pedro ganhou tempo. Agregar essas atividades como “saúde do ecossistema” pode ocultar manutenção improdutiva.

[RECOMENDAÇÃO] Associar cada jornada a poucos indicadores: resultado aceito/utilizado, tempo humano total, retrabalho e erros, tempo até concluir, custo com cobertura e, quando houver operação comercial, valor financeiro efetivamente observado. Não atribuir toda a despesa de uma sessão a cada task tocada e não equiparar custo de tabela à cobrança da assinatura.

O [Google SRE — Service Level Objectives](https://sre.google/sre-book/service-level-objectives/) recomenda selecionar indicadores a partir do que o usuário precisa, incluindo observação na experiência do cliente. A aplicação proposta aqui é medir o caminho completo; não inventar metas numéricas antes do baseline.

## 9. Autonomia deve ser consequência da confiabilidade de uma jornada

[FATO] A direção «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) está decidida. O piloto «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) permanece aberto, condicionado à necessidade e à evidência verificável. O diagnóstico anterior descreve o limite da reserva por conversa e da prova de entrega.

[INFERÊNCIA] Coordenação de agentes assistidos não comprova operação persistente. Tampouco uma etapa manual implica precisar imediatamente de um runtime sempre ligado. O próximo grau de autonomia deve resolver uma espera, rotina ou falha concreta.

[RECOMENDAÇÃO] Evoluir na ordem: consulta e proposta → operação interna delimitada → passagem entre etapas → rotina recorrente → recuperação após falha. Cada degrau exige entradas/saídas, autorização por efeito, tentativa limitada e evidência. O executor deve permanecer substituível; o Core guarda o estado e a autoridade necessários para reconstruir o trabalho.

## Prioridade e escolha recomendada

| Ordem | Prioridade | Por quê | Prova necessária |
|---|---|---|---|
| 1 | Escolher e repetir uma jornada útil | Dá consumidor e direção ao restante | Resultado utilizado, tempo humano e principais falhas |
| 2 | Fortalecer evidência e os desvios de fronteira | Evita que resultados frágeis e checks acoplados alimentem outras etapas | Artefato conferido; diagnóstico separado da aplicação |
| 3 | Integrar dependências e adoção da jornada | Evita omissões entre projetos e capacidades sem consumidor | Contexto pertinente, revisão efetiva e teste do caminho |
| 4 | Reduzir intervenção e medir valor | Mostra se a infraestrutura paga seu custo de coordenação | Menos interrupção/retrabalho com confiança preservada |
| 5 | Ampliar autonomia pelo gargalo observado | Impede que mais execução amplifique as falhas anteriores | Falha/reinício/cancelamento e revisão demonstrados |

[RECOMENDAÇÃO] A primeira amostra deve ser um trabalho que já se repete e tem destinatário identificável: preparação de uma entrega da Education, pesquisa aplicada do Creator ou uma consulta pessoal importante. Minha preferência metodológica é uma entrega real já recorrente, pois reduz a incerteza sobre necessidade e aceite. Não foi escolhida nesta pesquisa a venture prioritária nem foram comparadas suas margens; essa escolha continua humana.

## Rastreio

| Consequência | Destino |
|---|---|
| Diagnóstico | «Diagnosticar gargalos do ecossistema e do Core» (a96f73c0) |
| Evidência verificável | «Exigir evidência verificável no done: commit que existe» (606d1bb1), já existente |
| Saúde de venture, check/apply, distribuição e consistência | «Estender drift-check: cross-check core.* entre si, repos não commitados, severidade» (88265b90), preparar escopo quando o gatilho se aplicar |
| Uso do cockpit | «F2 Atlas: tasks, raia Precisa do Pedro, Observatório e fila de anotação» (ad6216d5), já existente |
| Primeiro consumidor Creator/swipe | «Confirmar o Creator/swipe como primeira casa sobre a fundação» (a6e03ed2), escolha humana existente |
| Autonomia assistida | «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), revalidar necessidade e gatilhos |
| Limite de frentes, contexto entre projetos, medidas de jornada e compatibilidade de leituras legadas | sem ação: recomendações para avaliação; esta pesquisa não define política, cria fila de implementação ou autoriza alterações |

## Evidência e limites

- Consultados registros vivos de projetos/tasks/decisão no Core; fonte de domínio compartilhado; scripts e consumidores do Atlas; script drift-check; cálculo de cobertura de custo; brief, histórias, README do Prism e feedback. Documentos anteriores serviram como hipóteses/ponteiros, não prova automática de estado atual.
- Paridade local conferida dos 21 arquivos do snapshot Core→Atlas, sem executar sync, install ou build. Não constitui certificação de comportamento ou deploy.
- Não executados apps, jobs, checks com efeitos, SQL direto, bancos de venture, auditoria de segurança, ensaio de recovery ou nova medição financeira/adoção. Não foi testado um fluxo completo nesta pesquisa.
- Entrega apenas documental. Conferência de evidências e diff check são proporcionais ao arquivo; nenhuma alteração de código que justificasse repetir a suíte de integração.
