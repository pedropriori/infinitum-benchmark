# Exemplos reais de DESIGN.md, anotados

Sete arquivos lidos em 2026-10-20: a especificação e a filosofia do formato, um exemplo oficial, dois do catálogo awesome-design-md, o DESIGN.md publicado pela Atlassian e a skill de design da Anthropic. Os de licença permissiva estão guardados sem alteração em [originais/](originais/), para estudo; os de licença não declarada ficam só no link, com trechos curtos citados aqui. Para cada um: o que é, o que copiar e o que evitar. O modelo do Infinitum que saiu disso está na seção 4 do [README](../README.md).

## Mapa

```
  ponteiro curto ◄──────────────────────────────────────────────────────────────► manifesto completo
  Infinitum (proposta)   spec do Google   exemplo Google     awesome-design-md     Atlassian
  6 KB, sem YAML,        8 seções fixas,  9 KB, YAML do     24–41 KB, YAML +      80 KB, YAML +
  aponta tokens.json     YAML opcional    Material 3 + prosa 11 seções extraídas  14 seções, RFC 2119,
  e @infinitum/ui                                            de site por IA        aponta MCP e skill
  ────────────────────────────────────────────────────────────────────────────────────────────────────
  autor tem os tokens no código ──► ponteiro         autor não tem código (Stitch, protótipo) ──► manifesto
```

## Os arquivos

| Fonte | Arquivo | Tamanho | Licença | Commit / data | Cópia |
|---|---|---|---|---|---|
| google-labs-code/design.md | `docs/spec.md` (versão alpha) | 16,6 KB | Apache-2.0 | 6e5da53 | [sim](originais/google-labs-code_design.md__spec.md) |
| google-labs-code/design.md | `PHILOSOPHY.md` | 6,4 KB | Apache-2.0 | 6e5da53 | [sim](originais/google-labs-code_design.md__PHILOSOPHY.md) |
| google-labs-code/design.md | `examples/totality-festival/DESIGN.md` | 9,0 KB | Apache-2.0 | 6e5da53 | [sim](originais/google-labs-code_design.md__exemplo-totality-festival.md) |
| VoltAgent/awesome-design-md | `design-md/linear.app/DESIGN.md` | 24,4 KB | MIT | 3b60532 | [sim](originais/VoltAgent_awesome-design-md__linear.app.md) |
| VoltAgent/awesome-design-md | `design-md/claude/DESIGN.md` | 33,6 KB | MIT | 3b60532 | [sim](originais/VoltAgent_awesome-design-md__claude.md) |
| Atlassian | https://atlassian.design/DESIGN.md | 80,8 KB | não declarada | lido em 2026-10-20 | não |
| anthropics/skills | `skills/frontend-design/SKILL.md` | 9,4 KB | termos próprios (LICENSE.txt) | lido em 2026-10-20 | não |

As licenças: Apache-2.0 e MIT permitem guardar a cópia com a atribuição, que é a tabela acima e o nome do arquivo.

## Anotações

### Especificação do Google (`spec.md`)

O formato tem duas partes: tokens em YAML (no frontmatter ou em blocos `yaml` dentro de cada seção, mesclados numa árvore só) e prosa em markdown. Oito seções em ordem fixa, todas opcionais: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts. Só `name` é obrigatório no YAML e só `primary` é exigido em cor. Referência entre tokens com `{colors.primary}`. Seção desconhecida (Iconografia, Motion) é preservada sem erro; seção duplicada rejeita o arquivo. A CLI `@google/design.md` faz `lint` (11 regras: referência quebrada, contraste AA em pares de componente, ordem das seções, token órfão), `diff` entre versões e `export` para Tailwind e DTCG.

- **Copiar:** a ordem das seções (o leitor acha cada coisa onde espera), a regra de que seção vazia some e o nome do token na prosa em vez do valor.
- **Evitar:** duplicar no YAML os tokens que já moram no `tokens.json`; a própria spec diz que eles se convertem de e para `tokens.json`, então a fonte única continua sendo o nosso arquivo.

### Filosofia do Google (`PHILOSOPHY.md`)

O texto mais útil da pesquisa. A prosa é o centro e o token é contexto, não instrução de render. Uma referência específica ("um handout de pós-graduação dos anos 1970") carrega mais que uma dúzia de valores e uma lista de adjetivos: "adjetivos descrevem uma região; uma referência específica descreve um ponto". A referência certa traz as proibições de graça (um handout não brilha); a lista de "não fazer" deve ser curta e intencional, e lista longa é sinal de descrição vaga. Motion, ícone e elevação ficam livres para cada sistema definir.

- **Copiar:** o teste "isto descreve um ponto ou uma região?" para a Visão geral, e o "não fazer" com o motivo de cada item.
- **Evitar:** abrir o arquivo com adjetivos de personalidade (competência 5, sofisticação 4) que não decidem nada na tela.

### Exemplo oficial: Totality Festival

YAML longo no padrão Material 3 (`surface-container-high`, `on-primary-container`), seguido de prosa curta por seção. Mostra o formato como o Stitch o gera.

- **Copiar:** prosa curta por seção, que diz o papel de cada cor.
- **Evitar:** a escala Material 3 de dezenas de cores de superfície; para um agente, é ruído quando a paleta real tem seis cores com papel.

### awesome-design-md: Linear e Claude

O catálogo (122 mil estrelas e 84 marcas em 2026-10-20) não é feito pelas empresas: cada arquivo é uma análise extraída do site por IA, no formato do Google mais três seções próprias (Responsive Behavior, Iteration Guide, Known Gaps). O do Linear abre com uma descrição concreta ("a superfície escura mais funda da coleção, `#010102`, com um único acento lavanda") e fecha com o que a extração não viu.

- **Copiar:** a seção de lacunas conhecidas (diz ao agente onde o arquivo não vale) e as proibições específicas da marca ("não use lavanda como fundo de seção").
- **Evitar:** o tamanho (24–41 KB carregados inteiros a cada tela) e os valores de pixel na prosa repetidos do YAML.
- **Nota para o Infinitum:** o do Claude descreve fundo creme `#faf9f5`, tinta `#141413` e superfície escura `#181715`, a poucos pontos do nosso par (`#f4f1ea`, `#141210`). Ver a seção 5 do README.

### Atlassian (`atlassian.design/DESIGN.md`)

Um manifesto de 80 KB gerado do mesmo pipeline que alimenta o MCP e a skill do design system deles, com regras em RFC 2119 (MUST, SHOULD) e uma tabela "faça / não faça" de 35 linhas, cada uma um desvio a corrigir na hora. Logo no topo, aponta para o MCP e para a skill quando o agente tem acesso a eles.

- **Copiar:** a tabela de desvios concretos (hex solto sem token, `padding: 13px`, glifo unicode como ícone, cartão dentro de cartão, métrica de herói com gradiente) e o ponteiro para a ferramenta mais rica no topo.
- **Evitar:** o tamanho; o teste da própria Atlassian mostrou que ele custa 92% mais tokens que o MCP num login simples (ver referências).

### Skill de design da Anthropic (`frontend-design`)

Não é um DESIGN.md: é a instrução que o Claude segue quando desenha. Pede um plano antes do código (4–6 cores nomeadas, tipos e papéis, layout em ASCII, princípios), revisão do plano contra o pedido e autocrítica com print. Lista o que a UI gerada por IA repete hoje: fundo creme perto de `#F4F1EA` com serifa de display e acento terracota; quase-preto tingido (`#111`) no lugar de preto; versalete espaçado em cima de cada título; mono para rótulo de dado; metadado separado por ponto médio; cartões iguais com a mesma sombra. Diz também que esses traços são legítimos quando o pedido os escolhe.

- **Copiar:** a lista dos padrões de IA como checklist da lente de originalidade, e o piso de qualidade sem anunciá-lo (responsivo, foco visível, movimento reduzido, contraste).
- **Evitar:** tratar a lista como proibição: ela vale onde o pedido deixa o eixo livre, e no Infinitum a escolha já foi feita pelo Pedro.
