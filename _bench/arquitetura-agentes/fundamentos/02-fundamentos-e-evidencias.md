# Fundamentos: o que torna agentes úteis e confiáveis

## Conclusão desta camada

O componente central é um **sistema de trabalho verificável**: objetivo, acesso a ferramentas, estado durável, evidências e critérios de aceite. Um modelo mais capaz melhora a execução; um conjunto maior de agentes não substitui esses contratos.

Esta é a síntese do estudo. As evidências e suas limitações estão separadas abaixo.

## Modelo mental

```mermaid
flowchart LR
  O[Objetivo e autorização] --> H[Harness: ciclo de trabalho]
  C[Contexto relevante] --> H
  H --> M[Modelo]
  M --> T[Ferramentas e ambiente]
  T --> E[Evidências observáveis]
  E --> H
  H --> V[Verificação e aceite]
  H <--> S[Estado persistente]
```

Um funcionário precisa de tarefa, acesso, documentação, registro do que fez e alguém ou algum processo que aceite a entrega. A analogia ajuda a desenhar a operação, mas não estabelece equivalência entre a responsabilidade humana e a capacidade de um agente.

## Evidência 1 — Fluxos previsíveis e autonomia são escolhas diferentes

A Anthropic distingue sequências definidas por código de agentes que escolhem dinamicamente seus próximos passos. A documentação recomenda acrescentar complexidade quando ela melhora resultados mensuráveis. **Implicação:** tarefas com procedimento estável podem usar workflows; investigação aberta pode usar um agente dentro de limites. [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) — F01.

## Evidência 2 — Paralelismo depende da estrutura do trabalho

O paper *Towards a Science of Scaling Agent Systems*, revisão v3 de 08/04/2026, descreve 260 configurações, seis benchmarks e cinco arquiteturas. O desempenho relativo varia de ganho de 80,8% em raciocínio financeiro divisível a perda de 70% em planejamento sequencial. Seu modelo preditivo tem R² moderado; os números não são uma lei universal. [Paper v3](https://arxiv.org/abs/2512.08296v3) — F02.

**Interpretação:** separar pesquisas independentes tende a ser mais favorável do que dividir uma cadeia em que cada ação precisa do resultado anterior. É necessário medir também a síntese e a integração.

## Evidência 3 — Os ganhos de pesquisa têm custo

No sistema de pesquisa da Anthropic, a empresa relata melhoria de 90,2% sobre seu baseline de um agente em avaliação interna, usando Opus 4 e subagentes Sonnet 4. Relata ainda consumo de aproximadamente 15 vezes o de chats comuns em sua experiência. Não se trata de uma comparação com orçamento igual nem de previsão de gasto para outros sistemas. [Relato de engenharia](https://www.anthropic.com/engineering/multi-agent-research-system) — F03.

**Interpretação:** a unidade econômica relevante é entrega aceita. Tokens compram tentativas e cobertura, não garantia de acerto.

## Evidência 4 — Compactação não basta para retomar trabalho

A Anthropic descreve falhas de agentes que tentam resolver tudo em uma sessão ou declaram a tarefa pronta antes da verificação completa. Sua solução registra progresso, requisitos e histórico de código, trabalhando incrementalmente entre sessões. É um relato aplicado, não teste universal de todas as arquiteturas. [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) — F04.

**Interpretação:** o próximo agente precisa reconstruir o estado pelo ambiente e por registros explícitos; um resumo de conversa é somente uma das entradas.

## Evidência 5 — Seleção de contexto vale mais que acumulação indiscriminada

A engenharia de contexto da Anthropic enfatiza seleção de informação relevante, referências leves e carregamento conforme a necessidade. Contexto disponível e contexto efetivamente usado não são equivalentes. [Effective context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) — F05.

**Interpretação:** uma página de orientação com links pode ser mais útil que dezenas de milhares de tokens de regras e conversas misturadas. O tamanho ideal deve ser avaliado na tarefa.

## Evidência 6 — Separar execução, sessão e ambiente já é prática dos construtores

A OpenAI documenta três superfícies distintas: Agents API gerenciada, Agents SDK na aplicação e Responses API em nível de resposta. A arquitetura da API separa harness, ambiente e aplicação. Isso oferece opções de integração; não elimina a necessidade de controlar o estado do negócio. [Agents](https://developers.openai.com/api/docs/guides/agents), [Architecture](https://developers.openai.com/api/docs/guides/agents-api/architecture) — F06 e F07.

A Anthropic também descreve separação entre sessão persistente, harness e sandbox em seu sistema gerenciado. [Scaling Managed Agents](https://www.anthropic.com/engineering/managed-agents) — F08.

## Evidência 7 — O exemplo de Karpathy é um experimento delimitado

No `autoresearch`, Karpathy restringe a edição a um arquivo de treinamento, usa tentativas com orçamento fixo e uma métrica de validação. As instruções ficam em `program.md`. O repositório é uma referência de ciclo experimental verificável, não prova de uma empresa autônoma de propósito geral. [Repositório do autor](https://github.com/karpathy/autoresearch) — F09.

**Interpretação:** a parte transferível é limitar escopo, definir o que conta como melhora e registrar tentativas. Em negócios, uma métrica isolada exige restrições adicionais para não otimizar o indicador destruindo o objetivo.

## Hipóteses a testar no piloto

| Hipótese | Como pode estar errada | Teste |
|---|---|---|
| Dois pesquisadores economizam tempo | A síntese custa mais que a busca economizada | Mesmo briefing, cobertura e orçamento |
| Memória melhora continuidade | Recupera decisão antiga e induz erro | Conflito temporal e decisão substituída |
| Um modelo barato reduz custo | Aumenta correções e revisão | Custo total por entrega aceita |
| Arquivos são suficientes | Concorrência causa perda de atualização | Dois workers disputando a mesma tarefa |
| Runtime durável resolve retomada | Repete um efeito externo já realizado | Queda após o efeito e antes do registro |

## Consequência arquitetural

Começar com um executor competente, memória rastreável e critérios de aceite. Acrescentar workers independentes, roteamento de modelos e execução durável conforme as falhas e o volume justificarem. O desenho completo deve prever essas extensões sem exigir todas no primeiro dia.
