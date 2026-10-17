# Diagnóstico do segundo cérebro e da operação do Infinitum

Pesquisa de «Diagnosticar pontos críticos do segundo cérebro e da operação do Infinitum» (51e217d9). Consulta local e ao Core em 12/10/2026. Escopo: Behmerli, ferramentas de memória do Core e coordenação do trabalho; não é auditoria integral das ventures, de segurança ou de infraestrutura remota.

**Conclusão:** a arquitetura separa responsabilidades, mas o funcionamento cotidiano ainda depende de interpretar contratos, executar etapas técnicas e reconciliar registros. O principal gargalo é transformar essa organização em recuperação confiável e uso recorrente, com menos esforço humano e menos mediação de LLM. Aumentar a automação antes de medir isso pode multiplicar trabalho e erros.

[FATO] Há validação, resolvedor de destinos, schemas, índice, histórico e ownership por conversa implementados. [INFERÊNCIA] A engenharia da organização avançou mais que a comprovação de facilidade de uso, ganho de recuperação e operação autônoma. Essa inferência se apoia nos casos abaixo; não prova falta de valor do sistema inteiro.

## Como ler as prioridades

“Crítico” significa que uma falha pode comprometer confiança ou preservação. “Alto” significa que atrapalha o uso frequente ou a coordenação. Um risco não auditado não é uma falha comprovada. As metas sugeridas são propostas de teste, não política aprovada.

| Ponto | Evidência disponível | Consequência | Prioridade |
|---|---|---|---|
| Evidência de entrega aceita pela forma | Código confirmado | Conclusão pode aparentar comprovação sem artefato verificável | Crítico, comprovado no contrato |
| Recuperação de originais | Sem ensaio remoto/restauração nesta pesquisa | Possível perda ou indisponibilidade não quantificada | Crítico, risco aberto |
| Operação estruturada exige etapas técnicas | Template e configuração confirmados | Pessoa ou agente precisa reconstruir o procedimento | Alto |
| Recuperação e navegação parciais | Escopo do índice confirmado | Informação existe, mas pode ficar fora do caminho de consulta | Alto |
| Contratos com instruções divergentes | Schemas e template confirmados | Agente resolve conflito por interpretação | Alto |
| Estado do trabalho não acompanha toda a intenção | Exemplos no Core confirmado | Fila oferece sinais ambíguos sobre executar, esperar ou pedir ajuda | Alto |
| Autonomia persistente não comprovada | Reserva implementada; piloto ainda aberto | Sessões assistidas não comprovam retomada e execução contínua | Condicional ao uso desejado |
| Valor e aprendizado sem medida concluída | Experimento de uso pausado | Crescimento da base não demonstra ganho operacional | Alto |

## 1. O sistema ainda expõe sua mecânica na operação comum

[FATO] O Obsidian cria notas novas em `Inbox`; isso permite captura simples. Porém a criação de um objeto estruturado envolve escolha de tipo/destino, ID, metadados, relações e validação. `Behmerli/.obsidian/plugins/templater-obsidian/data.json:10` tem `trigger_on_file_creation: false`. `Behmerli/System/Templates/🧩 Nova página.md:6` ainda busca `schema/types`, enquanto os schemas estão em `System/schema/types`. Portanto esse template não corresponde ao layout atual. Isso não prova que todos os outros comandos de captura falham.

[INFERÊNCIA] O procedimento normal pede conhecimento de mantenedor. Uma LLM acaba servindo como intérprete entre o desejo simples (“salvar uma referência”) e detalhes de ID, YAML, pasta, lint e git. Isso cria dependência desnecessária para tarefas previsíveis.

[RECOMENDAÇÃO] Uma operação determinística de criação, usando o resolvedor existente, deve gerar os campos mecânicos, validar, mostrar o destino e emitir erro com correção. Separar a captura rápida do aprofundamento: salvar primeiro, enriquecer quando houver finalidade. O humano escolhe significado; o programa aplica o contrato.

**Verificação proposta:** Pedro consegue salvar, reencontrar e corrigir três tipos usados de verdade, sem consultar a spec e sem pedir que a LLM resolva a estrutura. Testar também entrada inválida e destino desconhecido.

O manual produzido em «Escrever o guia do vault novo para o Pedro» (c675aaf2) é referência e ferramenta de recuperação. Sua extensão e os checks técnicos não comprovam baixa fricção. O aceite continua dependente do exercício humano; escrever mais documentação não resolve sozinho um caminho difícil de usar.

## 2. Guardar conhecimento está mais desenvolvido que reencontrá-lo

[FATO] `mcp/src/harness/wiki-index.ts:11` tem seis tipos na navegação por tipo: framework, conceito, tema, pessoa, ferramenta e prompt. A seleção de entradas, na linha 23, restringe o índice à zona wiki. Outros tipos da wiki podem aparecer por assunto quando possuem tags; não possuem a mesma navegação por tipo. Contexts, Daily, reports e Archive ficam fora desse índice. Busca de texto e outras portas continuam possíveis; informação fora do índice não é informação apagada.

[INFERÊNCIA] Quem sabe onde procurar tem vantagem grande sobre quem só sabe o problema que deseja resolver. Sem uma porta de consulta que explicite cobertura, a resposta “não achei” pode significar “não consultamos aquela parte”.

[RECOMENDAÇÃO] Criar um catálogo derivado por ID, título, tipo, contexto, resumo, origem e caminho, com cobertura declarada e vistas apropriadas a cada domínio. Começar com metadados e busca lexical sobre uma amostra fixa. Recuperação comum não implica fundir autoridades: Core continua dono do estado, Behmerli do conhecimento, ventures dos dados de produto.

**Verificação proposta:** dez perguntas reais, com respostas e fontes esperadas definidas antes do teste, incluindo wiki, contexto pessoal/projeto e originais. Medir acerto, tempo, falsos “não existe” e conferência da origem. Só investigar busca semântica se ela melhorar casos que o baseline falhou.

Essa separação entre encontrar o documento certo e avaliar a resposta produzida é coerente com a [documentação de avaliação de RAG da Microsoft](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators?view=foundry-classic). A recomendação aproveita o método; não propõe adotar Azure nem usar juiz LLM para toda avaliação.

## 3. Há divergência entre contrato e instrução

[FATO] `Behmerli/System/schema/types/projeto.yaml:3` indica `wiki/projetos`; `pessoal.yaml:4` indica `wiki/pessoal`. O contrato atual de destinos utiliza Contexts para esses casos. O comentário de `fonte.yaml:48` menciona camadas em `raw/fontes/<item>`, enquanto o layout atual mantém evidência junto ao item. O template de criação também mantém o caminho antigo. São exemplos de referências históricas que sobreviveram à mudança de layout.

[INFERÊNCIA] Duas instruções plausíveis obrigam o operador a descobrir qual tem autoridade. Um agente pode produzir algo formalmente razoável e estruturalmente errado. A solução no manual foi explicar a precedência; isso ajuda a leitura, mas deixa dívida no mecanismo.

[RECOMENDAÇÃO] Caminhos e campos derivados devem vir do layout/schema; templates, índice e documentação devem ser verificados contra eles. O teste precisa exercitar a criação real de objetos, não apenas comparar texto. Corrigir os exemplos divergentes em escopo próprio, sem mudanças automáticas na constituição.

**Verificação proposta:** para os tipos contemplados, todas as portas produzem o mesmo destino e um objeto válido. Uma mudança de layout causa falha explícita no check de template/documentação quando algum consumidor fica incompatível.

## 4. A prova de conclusão ainda pode ser apenas uma referência com formato válido

[FATO] `mcp/src/harness/validate.ts:9` declara validação de formato, não conteúdo. `EVIDENCE_PATTERNS` aceita hash/ID, caminho ou URL. `hasEvidence`, linha 111, testa regex; `assertTaskDone`, linha 116, exige outcome e ponteiro reconhecível. Esse contrato não confirma que o commit existe, que o arquivo está versionado ou que o conteúdo atende ao aceite.

O backlog reconhece essa lacuna em «Exigir evidência verificável no done: commit que existe» (606d1bb1), ainda aberta. O incidente do Atlas consta no why dessa task; esta pesquisa não reconstituiu o incidente.

[INFERÊNCIA] Um sinal de “done” pode ganhar mais confiança do que sua evidência sustenta. Quanto mais agentes e encadeamentos, maior o custo de consumir um resultado sem comprovação.

[RECOMENDAÇÃO] Conferir existência e versão do artefato no escopo declarado; quando o repo não estiver disponível, registrar “não verificado”. Distinguir entrega técnica, verificação, revisão editorial e aceite. Um hash real prova uma versão; não prova que a página ensina bem ou que o produto resolve o problema.

**Verificação proposta:** commit inexistente, arquivo ausente/não versionado e conteúdo divergente têm tratamento explícito; resultado e revisão ficam ligados à mesma versão. A task existente é a porta apropriada para o primeiro ajuste.

[FATO] A suíte executada na etapa anterior desta conversa teve 228 testes aprovados e dois skips de symlink. O lint do vault teve zero erros e 11 avisos herdados. Isso sustenta os contratos exercitados e o formato dos arquivos no escopo do lint; não mede compreensão, qualidade editorial, disponibilidade remota ou recuperação após falha. A configuração em `harness.config.json:151–153` valida wiki/reports, usa contexts como alvo de relações e procura evidência em wiki. Ampliar cobertura exige respeitar exceções de Daily e cadernos, não impor o mesmo schema a tudo.

## 5. Preservação tem contrato, mas recuperação não foi demonstrada aqui

[FATO] A arquitetura distingue notas versionadas e bytes em Drive/R2, com ponteiros. Arquivos ignorados pelo git não recebem proteção só porque a nota que os referencia foi commitada. Esta pesquisa não verificou todas as cópias remotas, credenciais de outra máquina, integridade dos bytes ou restauração.

[ABERTO] Não há base nesta auditoria para afirmar que backups não existem ou que houve perda. A questão é a capacidade de recuperação ainda não medida por este diagnóstico.

[RECOMENDAÇÃO] Fazer um ensaio pequeno e isolado de recuperação: selecionar uma fonte com texto e mídia, recuperar a versão da nota e o original em outra pasta/máquina, conferir identidade, hash quando disponível e relações. Depois ampliar por classe de arquivo. Registrar quais dependências impedem a operação e quanto demora. Nenhuma exclusão ou upload é autorizado por esta pesquisa.

**Verificação proposta:** restaurar um conjunto representativo sem depender do autor lembrar os caminhos. O segundo cérebro deve provar que sobrevive à indisponibilidade do checkout atual.

## 6. A intenção do trabalho nem sempre está refletida no estado estruturado

[FATO] «Rodar o experimento de 14 dias da wiki no repertório de IA e conteúdo» (4b8c899e) está `in_progress` e sua próxima ação diz “Pausada”. «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem (Karpathy,…» (006d6f9f) está aberta para humano, enquanto a próxima ação registra decisão tomada em 05/10 e pede executar. É necessário reconciliar a origem antes de concluir que já está autorizada a execução ou mudar o responsável.

[FATO] «Repetir o inventário de processos repetidos e skills» (41fa63de) aparece pronta na listagem consultada, mas a próxima ação diz executar em 03/11. Data em prosa não substitui um campo estruturado de disponibilidade.

[INFERÊNCIA] O Core centraliza os dados, mas a consistência entre esses dados e a intenção narrada ainda precisa de manutenção. Isso pode devolver trabalho ao Pedro que já passou por decisão ou disponibilizar algo antes do gatilho.

[RECOMENDAÇÃO] Um relatório de incoerências entre status, responsável, disponibilidade e dependências, seguido de triagem com origem rastreável. Distinguir sessão viva, task em andamento e executor realmente trabalhando. Não deduzir execução contínua de heartbeat.

**Verificação proposta:** cada item que o brief oferece como executável tem ação, dependências e autorização coerentes; toda pausa relevante aparece no estado estruturado. Não alterei esses registros nesta pesquisa.

## 7. Autonomia tem fundação de coordenação, mas execução durável é uma etapa distinta

[FATO] `mcp/src/harness/owner.ts:1–18` implementa reserva visível por conversa, com aviso a outro escritor e serialização de escritas durante a transação. Não é exclusividade de executor. `migrations/008_task_owner_session.sql:24` deixa fencing e lease de worker para depois. Isso é escolha explícita do contrato atual, não um defeito acidental na reserva.

[FATO] Na busca delimitada a `mcp/src` e `migrations`, não foi localizada uma implementação geral de dispatcher/agent_run/result_digest. Essa busca não audita serviços externos ou todas as máquinas. «Rotinas locais do Desktop: brief, diário, revisão, triagem e lint» (a5f9f9af) continua aberta; essa task não prova a ausência de toda automação local.

A direção vigente «Validar o control plane com piloto assistido de execução e evidência antes de adotar runtime persistente» (7ebfa39d) prevê validar o contrato antes da adoção. «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1) está aberta, com gatilhos e revalidação de necessidade. Aprovação dessa direção não autoriza migration ou instalação.

[INFERÊNCIA] Várias sessões conseguem coordenar trabalho, mas isso ainda não comprova reinício, tentativas, cancelamento e prevenção de efeitos duplicados de uma operação que roda sozinha.

[RECOMENDAÇÃO] Quando houver dor real, testar um fluxo interno pequeno, limitado, com entrada/saída versionadas, resultado verificável, revisão, limite de tentativas e pausa humana. Provar falha/reinício antes de ampliar concorrência. Revalidar o piloto existente e seus pré-requisitos; não adotar runtime pela aparência de autonomia.

## 8. Falta fechar a medida de utilidade e a aprendizagem com experiência

[FATO] O experimento da wiki prevê perguntas e baseline, mas está pausado. O aceite de uso do novo manual ainda está aberto. Não foi obtida nesta pesquisa uma medida atual de tempo poupado, reutilização ou custo por resposta aceita.

[INFERÊNCIA] Um acervo maior, mais schemas e mais documentação podem aumentar custo de manutenção sem aumentar proporcionalmente a capacidade de decidir ou produzir. O risco é aperfeiçoar a organização antes de fechar o uso real.

[RECOMENDAÇÃO] Usar o experimento existente, reconciliado, para medir a cadeia completa. Corrigir um gargalo por rodada; não expandir domínio e infraestrutura ao mesmo tempo. Feedback precisa ser transformado em comportamento testável: caso de falha, correção, novo caso e regressão. Processo repetido vira skill quando houver recorrência demonstrada, não apenas nome ou previsão genérica.

| Medida | Pergunta que responde | Proposta inicial |
|---|---|---|
| Recuperação correta | A fonte necessária foi encontrada? | Dez perguntas com fontes esperadas |
| Tempo humano | Quanto tempo foi gasto encontrando, corrigindo e retomando? | Cronometrar operações reais |
| Proveniência | Foi possível conferir a origem e distinguir síntese de fonte? | Amostra com texto e original |
| Aplicação | Isso melhorou uma decisão ou entregável? | Registrar resultado utilizado |
| Repetição de erro | A correção virou comportamento melhor? | Reexecutar caso e usar caso novo |
| Custo coberto | O ganho compensa processamento e manutenção? | Tokens/custo com cobertura declarada |

O princípio de reduzir etapas manuais repetitivas e automatizáveis encontra apoio no [capítulo de toil do Google SRE](https://sre.google/sre-book/eliminating-toil/). A aplicação aqui é reduzir trabalho mecânico de operação; interpretação, escrita e decisão continuam exigindo julgamento. Não se transpõe a meta de alocação de uma equipe SRE para a rotina pessoal do Pedro.

## Ordem recomendada

1. **Medir uma operação completa:** achar uma referência, conferir original, aplicar e salvar uma anotação. Fazer o exercício do manual identifica se a falha está em navegação, captura, preservação ou entendimento.
2. **Fortalecer confiança:** verificação de evidência pela task existente e ensaio pequeno de restauração. São riscos com consequências maiores que um menu ruim.
3. **Remover fricção recorrente:** consertar a porta de criação, consumidores do layout e cobertura de consulta com teste sobre os mesmos casos.
4. **Reconciliar e repetir:** estado do experimento e gatilhos consistentes; medir nova rodada antes de aumentar o escopo.
5. **Expandir autonomia se o fluxo justificar:** piloto assistido e rotina delimitada, com recuperação de falha demonstrada.

```mermaid
flowchart LR
  A[Capturar] --> B[Preservar e validar]
  B --> C[Reencontrar com fonte]
  C --> D[Aplicar em trabalho real]
  D --> E[Medir resultado e esforço]
  E --> F[Corrigir um gargalo]
  F --> A
```

O ganho almejado é fechar essa cadeia com confiança. Nenhuma ferramenta isolada substitui a conferência de uma passagem para a outra.

## Rastreio

| Consequência | Destino |
|---|---|
| Diagnóstico e documento | «Diagnosticar pontos críticos do segundo cérebro e da operação do Infinitum» (51e217d9) |
| Aceite de operação sem LLM | «Escrever o guia do vault novo para o Pedro» (c675aaf2), já aguarda o humano |
| Existência da prova de entrega | «Exigir evidência verificável no done: commit que existe» (606d1bb1), task existente |
| Recuperação/tentativas/revisão de execução | «Pilotar tentativa, resultado e aceite assistidos (E1 + P1)» (fcf6abd1), revalidar necessidade e gatilhos |
| Rotinas recorrentes | «Rotinas locais do Desktop: brief, diário, revisão, triagem e lint» (a5f9f9af), task existente, sem agendamento nesta pesquisa |
| Medida de uso da wiki | «Rodar o experimento de 14 dias da wiki no repertório de IA e conteúdo» (4b8c899e), reconciliar pausa antes de retomar |
| Reconciliar intenção de refazer fontes | «Pedro: refazer as 19 fontes e os 10 frameworks ou só os que valem (Karpathy,…» (006d6f9f), preservar origem e decisão humana |
| Correção de template/schema, catálogo, relatório de inconsistências e ensaio de restauração | sem ação: recomendações apresentadas para avaliação; esta pesquisa não autoriza executar esses escopos nem cria fila de implementação |

## Limites e verificação desta entrega

- Foram consultados código/configuração local, schemas/templates, documentação do manual, registros vivos de tasks e decisão aplicável. Memória de pesquisa anterior serviu como ponteiro; as afirmações de estado usadas no diagnóstico foram reconferidas.
- Não houve restauração remota, auditoria integral de storage, teste em Obsidian nativo, nova medição de ganho de uso ou inventário de agendadores/serviços externos. Esses pontos permanecem abertos.
- Nenhum código, schema, agendamento, decisão, prioridade de task existente ou infraestrutura foi alterado por esta pesquisa. Esta entrega é um documento de diagnóstico.
- Revisão de evidências e `git diff --check` aplicam-se ao documento. Os testes do Core e lint do vault citados acima são da etapa anterior desta conversa; não foram repetidos para esta mudança apenas documental.
