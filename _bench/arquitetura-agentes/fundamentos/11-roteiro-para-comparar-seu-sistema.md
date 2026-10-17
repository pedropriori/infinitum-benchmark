# Comparação futura com o seu sistema

## Estado desta entrega

**O Infinitum não foi auditado nesta pesquisa.** Nenhum repositório, banco ou configuração atual do ecossistema foi usado como baseline de implementação. Esta matriz traduz a arquitetura independente em perguntas verificáveis para uma comparação posterior.

Marcar “não verificado” é melhor que presumir que um recurso existe porque aparece em documentação ou foi discutido em outra conversa.

## Matriz de suficiência

| Dimensão | Evidência que deve existir | Estado nesta pesquisa |
|---|---|---|
| Autoridade de tarefas | Um único responsável por estado, dependências e revisão | Não verificado |
| Aprovação | Ator, ação, escopo e revisão exatos | Não verificado |
| Decisões | Vigência, histórico e conteúdo aprovado localizáveis | Não verificado |
| Executor substituível | Troca de harness sem perder task e artefatos | Não verificado |
| Roteamento de modelos | Capacidade, acesso, fallback e avaliação por papel | Não verificado |
| Contexto | Pacote relevante, fontes e verificação de atualidade | Não verificado |
| Memória | Proveniência, correção, exclusão, tempo e abstenção | Não verificado |
| Arquivos | Canonicalidade, staging, temporários e publicação | Não verificado |
| Paralelismo | Divisão por dependência e conflitos controlados | Não verificado |
| Ownership | Reserva atômica e rejeição de worker antigo | Não verificado |
| Recuperação | Restart e retomada com tentativas identificadas | Não verificado |
| Efeitos externos | Idempotência, consulta do destino e reconciliação | Não verificado |
| Cancelamento | Trabalho principal e filhos realmente param | Não verificado |
| Aceite | Resultado funcional/editorial verificado | Não verificado |
| Telemetria | Uso e custo com cobertura explícita | Não verificado |
| Backup | Restauração de estado, fontes e artefatos | Não verificado |
| Segurança | Ferramentas aplicam escopo e não só descrevem hints | Não verificado |
| Economia | Entregas aceitas e minutos humanos medidos | Não verificado |

## Escala de maturidade útil

| Nível | Significado |
|---|---|
| 0 — Ausente | Não há mecanismo identificado |
| 1 — Descrito | Documento, intenção ou interface existe |
| 2 — Implementado | Código ou configuração do mecanismo existe |
| 3 — Demonstrado | Um cenário executado produziu evidência |
| 4 — Exercitado sob falha | Retomada, concorrência e degradação foram testadas |
| 5 — Operado | Uso recorrente, métricas e tratamento de incidentes |

Não somar todos os números para produzir uma nota mágica. Algumas lacunas bloqueiam um tipo de operação, mesmo se o restante estiver bem desenvolvido. Publicação automática sem reconciliação exige tratamento diferente de uma pasta mal nomeada.

## Como conduzir a comparação

1. Escolher o workflow concreto que representa a próxima capacidade desejada.
2. Seguir uma tarefa do pedido à entrega aceita, apontando os componentes reais.
3. Identificar onde mora a autoridade de cada campo e versão.
4. Fazer o cenário passar por troca de sessão, modelo e falha controlada.
5. Registrar suficiente, insuficiente, redundante e não verificado, com evidências.
6. Priorizar apenas a menor lacuna que bloqueia o workflow, preservando o que já funciona.

## Perguntas que revelam problemas estruturais

- Se todos os modelos forem substituídos amanhã, o que continua existindo e utilizável?
- Se o agente desaparecer agora, outro consegue descobrir o que aconteceu sem confiar no relato dele?
- Se houver duas representações de uma decisão, qual campo manda e como elas se reconciliam?
- Se a resposta de uma publicação se perder, o sistema sabe se deve repetir?
- Se a memória sugerir uma decisão antiga, qual consulta prevalece?
- Se um worker perder a reserva e continuar vivo, quem rejeita suas gravações?
- Se um revisor aceitar um arquivo, como sabemos que era aquela versão?
- Se a tarefa demorar mais que a cota da assinatura, como o estado fica preservado?
- Qual entrega ficou mais rápida ou melhor por causa de cada componente adicional?

## Resultado esperado da comparação posterior

Um mapa com quatro classes: componentes a preservar, contratos a completar, redundâncias a eliminar e experimentos necessários. Cada mudança deve apontar para uma falha ou ganho observável. Esta pesquisa não autoriza migração, instalação, alteração de backlog ou compra.
