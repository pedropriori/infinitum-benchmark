# DESIGN.md — o que funciona, o modelo do Infinitum e a revisão do da Identity (2026-10-20)

Pergunta do Pedro, depois de aprovar o novo `AGENTS.md` da Identity (986d719): como criar bons arquivos DESIGN.md, e já melhorar o da Identity. Task «Pesquisar como escrever um bom DESIGN.md e propor a melhoria do da Identity» (98b54f24). Nesta pasta: este README (síntese, guia e diagnóstico), o [catálogo das referências](referencias.md) e os [exemplos reais anotados](exemplos/README.md), com as cópias em [exemplos/originais/](exemplos/originais/).

## 1. Resumo

[FATO] DESIGN.md é um formato aberto do Google Labs (abril de 2026, ainda alpha): prosa em markdown, em oito seções de ordem fixa, mais tokens opcionais em YAML. A filosofia do próprio formato diz que a prosa é o que importa e o token é contexto: "adjetivos descrevem uma região; uma referência específica descreve um ponto". O único teste medido que achei é da Atlassian: num protótipo do zero o arquivo deixou a saída com a cara da marca, mas num código de produção com biblioteca de componentes ele cobriu ~30% do sistema, gastou ~92% mais tokens que o MCP deles e levou o agente a recriar componentes em vez de importá-los.

[RECOMENDAÇÃO] O DESIGN.md do Infinitum fica como está no papel (contrato de intenção, ≤ 6 KB, lido inteiro antes de qualquer tela), mas muda no jeito: segue a ordem de seções do Google em português, cita tokens pelo nome e nunca pelo valor (o `tokens.json` é a fonte única), aponta para `@infinitum/ui` com "nunca recrie o que existe", e guarda só o que é nosso; ofício genérico (foco, alvo de toque, estados) fica nas 6 lentes e no specimen, e as correções do Pedro ficam no caderno de interface, com um ponteiro.

[FATO] O DESIGN.md atual tem 7.850 bytes (o teto é 6 KB) e quatro coisas erradas: abre com "Polímata. Transforma confusão em clareza.", que a essência revista e o [fb-branding-007] já trocaram pela travessia da ideia para a matéria; manda usar os nomes do Core como estão, contra o [fb-interface-012] (a tela traduz); diz que os estágios têm cor por modo, e o `tokens.json` tem um valor só por estágio; e aponta a "regra 6 da constituição", que hoje é a R-19. A proposta (seção 6) tem 6.133 bytes, corrige os quatro e está aplicada sem commit em `systems/infinitum-identity/DESIGN.md`, esperando o ok do Pedro.

## 2. Onde o DESIGN.md se encaixa

```
  o que o agente lê antes de uma tela                    onde mora o detalhe
  ─────────────────────────────────────────────          ───────────────────────────────────────
  AGENTS.md da Identity ──► comandos, onde mexer          tokens/tokens.json   valores (DTCG), fonte única
  DESIGN.md ──────────────► intenção, papéis, proibições  ui/src (@infinitum/ui)  componentes prontos
  00-essencia.md ─────────► marca inteira (sob demanda)   specimen/            cada componente em cada estado
  caderno interface.md ───► correções do Pedro            6 lentes             ofício genérico (a11y, mobile)
                                    │
                                    └─ cita tokens pelo NOME (`accent`, `radius.md`), nunca pelo valor
```

[INFERÊNCIA] A divisão é a mesma da pesquisa de AGENTS.md: o arquivo vale pelo que o agente não acharia sozinho. Valor, o agente acha no `tokens.json`; componente, na `ui/`. O que só o DESIGN.md dá é a intenção: para que serve cada cor, quando o ouro aparece, o que a marca recusa e por quê.

## 3. O que a evidência diz

| Fonte | Tipo | Achado que muda o que escrevemos |
|---|---|---|
| Google, spec e PHILOSOPHY.md | oficial | 8 seções em ordem fixa; YAML opcional e conversível de `tokens.json`; prosa é o centro; referência específica vence adjetivo; "não fazer" curto e intencional |
| Atlassian, teste em produção (2026-06) | eval de empresa | 80 KB e ainda assim ~30% de cobertura; +92% de tokens contra o MCP; variação 2,7×; agente recria componentes; serve para direção artística e protótipo |
| Silva et al., arXiv 2607.13156 | estudo controlado | design system acessível à IA cortou 46,7–69,4% do tempo; não diz em que formato |
| Anthropic, skill `frontend-design` | oficial (instrução do Claude) | plano antes do código; lista dos padrões de UI gerada por IA (creme `#F4F1EA`, quase-preto tingido, versalete sobre títulos, mono em rótulo, ponto médio) |
| Claude Design, design system | oficial | lê o código React e extrai paleta, tipo, componentes e layout; não usa DESIGN.md; `/design-sync` no Claude Code |
| Vercel, v0 e Web Interface Guidelines | oficial | design system vai por registry de componentes; ofício genérico é uma lista à parte, igual para qualquer marca |
| awesome-design-md (84 marcas) | catálogo | arquivos extraídos por IA, 24–41 KB; o que vale copiar é a proibição específica da marca e a seção de lacunas |
| Pesquisa de AGENTS.md (pasta irmã) | estudos + prática | arquivo de contexto ajuda quando é curto, específico e não derivável; ruído derruba a obediência |

[INFERÊNCIA] As fontes convergem: um DESIGN.md longo tenta ser o design system e perde para o próprio código; um curto que descreve a intenção e aponta para o código ganha. O Infinitum já tem o código (tokens, `ui/`, specimen), então o caminho é o curto.

## 4. Como escrever um bom DESIGN.md (guia)

Ordem das seções, adaptada da spec do Google. Seção vazia some; seção nova só se o sistema precisa (o formato aceita).

```
  DESIGN.md (alvo ≤ 6 KB, lido inteiro antes de qualquer tela)
  ├─ cabeçalho: para quem é, onde moram valores e componentes, essência, versão aprovada
  ├─ 1 Visão geral: um ponto, não uma região (referência concreta) + princípios verificáveis na tela
  ├─ 2 O par / modos: quando cada modo, como inverter
  ├─ 3 Cor: o papel de cada cor e a proporção; cor de estado; o que nunca
  ├─ 4 Tipografia: famílias e papéis; de onde vem o caráter
  ├─ 5 Layout, forma e movimento: ritmo, raio, sombra, durações, efeito assinatura
  ├─ 6 Componentes: use os da biblioteca, nunca recrie; o que um componente novo precisa ter
  ├─ 7 Ícones, imagem e copy: o que só esta marca faz
  ├─ 8 Não fazer (e por quê): poucos itens, cada um com o motivo ou a falha que o originou
  └─ extensões do Infinitum: Fluxo (como a tela nasce) e Tema da marca (marca filha)
```

Critérios para cada linha, em ordem:

1. **Intenção, não valor.** Cite o token pelo nome (`accent`, `radius.md`); valor repetido na prosa envelhece quando o token muda.
2. **Um ponto, não uma região.** "Calmo, sofisticado, premium" gera o genérico; uma referência concreta (um objeto, um lugar, uma tradição) carrega as proibições junto.
3. **Não derivável.** O que o agente acha no `tokens.json`, na `ui/` ou no specimen sai.
4. **Só o que é nosso.** Ofício que vale para qualquer marca (foco visível, alvo de toque, estado na URL) vai para as lentes e o specimen; o DESIGN.md diz só o que diverge do padrão.
5. **Ponteiro para o componente.** "Use o da biblioteca e nunca recrie" no lugar de descrever como montar um botão (o erro que a Atlassian mediu).
6. **Proibição com motivo.** Cada "não" diz a falha que o originou; lista longa é sinal de Visão geral vaga.
7. **Coerente com as correções.** O caderno do Pedro e as decisões vencem o texto antigo; contradição entre eles é o defeito mais caro, porque o agente obedece ao que leu por último.
8. **Sem estado e sem processo longo.** Data de aprovação sim; próximo passo, task ou comando não (comando mora no AGENTS.md).
9. **Medido.** Tamanho ≤ 6 KB e todo nome de token existindo no `tokens.json`; hoje conferido à mão (seção 6), candidato a lint.

## 5. Diagnóstico do DESIGN.md da Identity

| # | O que está lá | Problema | Fonte | Na proposta |
|---|---|---|---|---|
| 1 | 7.850 bytes | acima do teto de 6 KB do contrato | `wc -c` | 6.133 bytes |
| 2 | "Polímata. Transforma confusão em clareza." | a essência revista em 2026-10-08 põe o centro na travessia da ideia para a matéria; "polímata" e "confusão para clareza" sozinhos soam confusos | [fb-branding-007], `00-essencia.md` | "A Infinitum dá forma ao infinito: leva a ideia até a matéria", da frase já aprovada |
| 3 | perfil Aaker (competência 5, sofisticação 4–5…) e a frase de cultura | adjetivos que descrevem uma região e não decidem nada na tela; já estão na essência | PHILOSOPHY.md | saem; fica "a competência vem da tipografia e da ordem" |
| 4 | hex e números na prosa (`#141210`, `#f4f1ea`, 240px, 40/34/44px, 8/10/14px, 120/200/360ms, 0.22em, 90/180px) | duplicam o `tokens.json`; a «Paleta-mãe…» (ba67fcee), se aceita, deixaria o hex do texto errado | spec do Google, critério 1 | só nomes de token (33 nomes, todos conferidos no `tokens.json`); ficam só a base de 4/8px, o grid e as proporções, que não são tokens |
| 5 | "Estágios alquímicos têm cor por modo", repetido duas vezes | falso: `color.stage` tem um valor por estágio, sem modo | `tokens.json` | sai a afirmação; fica `color.stage` como cor de estado |
| 6 | "Nomes do Core como estão (`get_context`, `claimed`, `nigredo`)" | contradiz a correção de 2026-10-19: a tela traduz o nome técnico | [fb-interface-012] | "rótulo em palavra comum, e o nome técnico do Core a tela traduz" |
| 7 | "regra 6 da constituição" | ponteiro quebrado: a constituição v3 numera R-01…R-26; a regra é a R-19 | `AGENTS.md` da raiz | "(R-19)" |
| 8 | comando do specimen e as portas `?mode=`/`?w=` | duplicam o `AGENTS.md` novo da Identity | `AGENTS.md` da Identity | ponteiro "Comandos do specimen: `AGENTS.md`" |
| 9 | nenhuma seção de componentes | nada diz "use `@infinitum/ui`, não recrie"; estados e contraste não aparecem | Atlassian; Vercel | seção Componentes: biblioteca primeiro, estados exigidos, AA, módulos com limite visível |
| 10 | "grid de cartões grandes com pouco dado" como proibição, sem a outra metade | lido sozinho, empurra para parede de linhas; o Pedro pediu módulos com limite visível e cor com significado | [fb-interface-014] | "módulos com limite visível, cada um com uma função e denso de dado"; a proibição continua |
| 11 | cores a evitar: lime, roxo genérico, azul corporativo | faltam o verde, o azul-lavanda e o ciano de terminal e de UI gerada | [fb-interface-008] | acrescentadas |
| 12 | "superfícies para fora (Mantic, Education) nascem na materialização" | o Mantic quer nascer na noite («Exceção do Mantic ao DESIGN.md…», 79188c3e, proposta) e o Pedro pediu o escuro na Education [fb-branding-027] | decisões e caderno | regra geral sem nomear as casas + seção "Tema da marca": a divergência mora no brandbook da marca e nos tokens; nenhuma das duas é resolvida aqui |
| 13 | "toda tela nasce no Claude Design" (D-29) | o Pedro disse que a ferramenta se escolhe caso a caso [fb-interface-013], mas a D-29 está decidida | decisão × caderno | mantida a D-29 como está; conflito levado ao Pedro (seção 7) |
| 14 | o símbolo ("infinito e wuji são a mesma curva") e o import do Phosphor | o símbolo é marca, não tela, e está na essência; o import é detalhe de código em `icons.tsx` | — | saem |

[FATO] Ponteiros conferidos em 2026-10-20: `tokens/tokens.json`, `brandbook/infinitum/00-essencia.md`, `ui/src/icons.tsx`, `ui/src/atoms.tsx`/`molecules.tsx`/`organisms.tsx`, `ui/src/styles/base.css` (tem `:focus-visible` em ouro e `prefers-reduced-motion`), `specimen/`, `AGENTS.md` e `../../Behmerli/Contexts/pedro-priori/feedback/interface.md` existem.

### Achado de originalidade (não resolvido aqui)

[FATO] A skill `frontend-design` da Anthropic lista como primeiro padrão da UI gerada por IA "um fundo creme perto de `#F4F1EA`"; o papel da casa (`color.matter.bg`) é exatamente `#f4f1ea`. O DESIGN.md do Claude no awesome-design-md descreve tinta `#141413` e superfície escura `#181715`; o vazio da casa é `#141210`, e a Noite da «Paleta-mãe…» (ba67fcee) é `#131414`. O DESIGN.md também usa três traços da mesma lista: versalete espaçado em eyebrow, mono em dado técnico e ponto médio.

[INFERÊNCIA] O padrão de IA é o conjunto (creme com serifa de display e acento terracota); a casa usa só o creme, com Switzer e ouro, e a própria skill diz que esses traços valem quando são escolha. O risco é o par de neutros ler como "Claude" à primeira vista, que é o oposto do critério de unicidade do Pedro [fb-branding-018]. Isso pesa na conferência dos tons do papel que a ba67fcee já deixou para o Pedro.

## 6. A proposta

Aplicada sem commit em [`systems/infinitum-identity/DESIGN.md`](../../../infinitum-identity/DESIGN.md) (`git diff DESIGN.md` na Identity). O que muda, além da tabela da seção 5:

- **Estrutura** na ordem do Google, em português: Visão geral (com os cinco princípios aprovados, sem mudança de sentido), O par, Cor, Tipografia, Layout/forma/movimento, Componentes (nova), Ícones/imagem/copy, Não fazer, Fluxo, Tema da marca (nova).
- **Cabeçalho** diz em uma linha onde mora cada coisa: valor no `tokens.json` (e que no CSS `var(--accent)` segue o modo), componente em `@infinitum/ui` visto no specimen, marca na essência.
- **Nada novo de marca.** Toda frase de identidade vem do DESIGN.md aprovado, da essência ou de uma correção do Pedro; nenhuma frase de marca foi inventada ([fb-branding-006]).
- **Tamanho:** 6.133 bytes, 54 linhas.

Como as decisões pendentes afetam o texto:

- «Paleta-mãe: a Noite #131414 vira o escuro da Infinitum…» (ba67fcee): com a proposta, o aceite não toca o DESIGN.md além de uma palavra: "quase-preto **quente**" deixa de valer se a Noite (de matiz verde-ciano) entrar, e o Pedro escolhe o adjetivo. A paleta-mãe e os temas por marca cabem na seção "Tema da marca" sem crescer o arquivo. No texto atual, o aceite deixaria o hex `#141210` errado no meio do parágrafo.
- «Exceção do Mantic ao DESIGN.md…» (79188c3e): ela prevê uma seção "Exceção do Mantic" no DESIGN.md. [RECOMENDAÇÃO] Com a proposta, os cinco pontos vão para `brandbook/mantic/visual.md` e para o tema de tokens, e o DESIGN.md só aponta; assim o contrato não cresce a cada marca.

## 7. Em aberto, para o Pedro

- [ABERTO] Aprovar o diff do DESIGN.md (editar o contrato é "propõe antes", D-31).
- [ABERTO] Referência concreta na Visão geral. A spec do Google mostra que um ponto (um objeto, um lugar) rende mais que adjetivos. Opções que já existem ou que surgiram aqui, para escolher ou descartar: (a) o wuji, vazio e materialização como dois lados da mesma coisa (da essência, sua); (b) o céu noturno em que o ouro parece estrela e não bronze (da essência, variável que ficou aberta); (c) o caderno de laboratório de um alquimista, ordem e anotação com uma luz onde algo se transforma (minha). Nada disso entrou na proposta.
- [ABERTO] D-29 × [fb-interface-013]: a decisão diz que toda tela para fora nasce no Claude Design; a correção diz que a ferramenta se escolhe caso a caso e que não se fixa padrão. Rever a D-29 é decisão sua.
- [ABERTO] O papel `#f4f1ea` e o vazio perto da paleta do Claude (seção 5): vale olhar junto da conferência dos tons do papel da ba67fcee.

## 8. Próximos passos

- Com o ok do Pedro: commit do DESIGN.md na Identity e fechamento da task 98b54f24 com os hashes.
- [RECOMENDAÇÃO] Transformar o critério 9 em mecanismo: um `npm run design-check` na Identity que confira o tamanho (≤ 6 KB) e que todo nome de token citado exista no `tokens.json`. O script da conferência desta pesquisa (seção 6) é o protótipo.
- [RECOMENDAÇÃO] Usar a skill local `skills/design-md/` para estudar referências que o Pedro citar (extrair o DESIGN.md de um site) e para medir desvio de uma página publicada contra o contrato; não como molde do nosso arquivo.

## 9. Método

Leitura da spec, da filosofia e de um exemplo do repositório do Google (baixados pelo `gh`, commit 6e5da53); de dois arquivos do awesome-design-md (Linear e Claude, commit 3b60532) e da lista das 84 marcas; do DESIGN.md publicado pela Atlassian (80 KB) e do post com o teste deles; da skill `frontend-design` da Anthropic; do artigo de suporte do Claude Design; da documentação do v0 e das Web Interface Guidelines da Vercel; do resumo do estudo da Zup no arXiv; e da skill local `skills/design-md/`. Do lado do Infinitum: o DESIGN.md atual e seu histórico no git, o `tokens.json` (conferido por script), a essência, o `AGENTS.md` novo da Identity, os cadernos `interface.md` e `branding.md`, e as decisões D-29 (56dc2a41), cb46f919, ba67fcee e 79188c3e lidas no Core. Busquei estudo que meça o efeito de um DESIGN.md em consistência de UI e não achei nenhum revisado por pares; a única medida é a da Atlassian, que eles mesmos chamam de não rigorosa. Não testei a proposta numa sessão real desenhando uma tela.

## 10. Fontes

Catálogo completo, com o que cada fonte diz e o grau de confiança: [referencias.md](referencias.md). Principais:

- Google Labs, DESIGN.md spec — https://github.com/google-labs-code/design.md/blob/main/docs/spec.md
- Google Labs, PHILOSOPHY.md — https://github.com/google-labs-code/design.md/blob/main/PHILOSOPHY.md
- Atlassian, teste do DESIGN.md — https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice
- Atlassian, DESIGN.md — https://atlassian.design/DESIGN.md
- Silva et al., arXiv 2607.13156 — https://arxiv.org/abs/2607.13156
- Anthropic, skill frontend-design — https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md
- Anthropic, Claude Design: design system — https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design
- Vercel, Web Interface Guidelines — https://github.com/vercel-labs/web-interface-guidelines
- Vercel, v0 design systems — https://v0.app/docs/design-systems-legacy
- VoltAgent, awesome-design-md — https://github.com/VoltAgent/awesome-design-md
