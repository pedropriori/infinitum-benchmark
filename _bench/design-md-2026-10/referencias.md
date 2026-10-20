# Referências — DESIGN.md e contexto de design para agentes

Catálogo de tudo o que a pesquisa leu, por grau de confiança: o que cada fonte é, o que ela diz de fato (com os números) e o que tiramos dela para o Infinitum. A síntese está no [README](README.md); os arquivos reais anotados estão em [exemplos/](exemplos/README.md). A pesquisa irmã sobre AGENTS.md (mesma lógica de arquivo de contexto) está em [../agents-md-2026-10/referencias.md](../agents-md-2026-10/referencias.md).

Legenda de confiança: **A** documentação oficial de quem faz a ferramenta · **B** estudo com método publicado · **C** teste ou eval de empresa · **D** guia ou catálogo de praticante · **E** cobertura secundária.

```
  A oficial ──► o que é o formato e como as ferramentas o consomem
  B/C medido ─► quando um arquivo de design ajuda e quanto custa
  D prática ──► como os bons escrevem (padrão, não prova)
  E cobertura ► só confirma o que A–D já dizem
```

## A. Documentação oficial

### Google Labs — especificação DESIGN.md (alpha)
https://github.com/google-labs-code/design.md/blob/main/docs/spec.md · commit 6e5da53 · lida em 2026-10-20 · cópia em [exemplos/originais/](exemplos/originais/google-labs-code_design.md__spec.md)

- Arquivo de texto com prosa em markdown e tokens em YAML (frontmatter ou blocos `yaml` por seção, mesclados; chave de topo repetida é erro). Os tokens são "os valores normativos", a prosa dá o contexto de uso.
- Oito seções `##`, opcionais, nessa ordem: Overview (ou Brand & Style), Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Do's and Don'ts. Seção desconhecida é preservada; seção duplicada rejeita o arquivo.
- Schema mínimo: `name`; em cor, ao menos `primary`. Referência `{grupo.token}`. Valores de dimensão em px, em ou rem. `omitted` declara seção ausente de propósito.
- CLI `@google/design.md`: `lint` (11 regras, entre elas `broken-ref`, `contrast-ratio` AA em pares de componente, `section-order`, `orphaned-tokens`), `diff` entre versões, `export` para Tailwind v3/v4 e DTCG `tokens.json`, `spec --rules`.
- Status: alpha, o formato ainda muda. O repo tem 28 mil estrelas e licença Apache-2.0.
- Para o Infinitum: a ordem das seções vira o esqueleto do nosso DESIGN.md (em português); o YAML não entra porque o `tokens.json` já é DTCG e é a fonte única.

### Google Labs — PHILOSOPHY.md
https://github.com/google-labs-code/design.md/blob/main/PHILOSOPHY.md · commit 6e5da53 · cópia em [exemplos/originais/](exemplos/originais/google-labs-code_design.md__PHILOSOPHY.md)

- "A qualidade de um design gerado depende menos da precisão dos valores do que da clareza com que a intenção é descrita." A prosa é o centro; o token é contexto, não instrução de render.
- Referência específica vence lista de adjetivos: adjetivos descrevem uma região (e o modelo produz o centro dela, o genérico), uma referência descreve um ponto.
- A referência traz as proibições de graça; uma lista intencional de "não fazer" ajuda, uma lista longa denuncia descrição vaga.
- O formato cresce pelo uso: motion, ícone, elevação e o que mais o sistema precisar entram como seção própria.
- Para o Infinitum: a Visão geral deve descrever um ponto, e a lista de proibições fica curta e com motivo.

### Anthropic — Claude Design: configurar o design system
https://support.claude.com/en/articles/14604397-set-up-your-design-system-in-claude-design · lida em 2026-10-20

- O Claude Design monta o design system da organização a partir de código (lê componentes e estilos React direto), PDFs, decks, prints, arquivos de design, logos e paletas; extrai paleta, tipografia, componentes e padrões de layout.
- O sistema fica salvo como artifact, editável por "Remix", e pode virar o padrão da organização. A revisão recomendada é criar um projeto de teste e ver se a saída tem a cara da marca, incluindo exemplos reais prontos e não só specs.
- No Claude Code, `/design-sync` lê tokens e componentes de um sistema que já existe em React.
- O artigo não menciona DESIGN.md: o Claude Design guarda o sistema no próprio formato ("guia, tokens e componentes").
- Para o Infinitum: o canvas da D-29 lê a Identity pelo código; o DESIGN.md segue sendo o que os agentes de código leem antes de desenhar.

### Anthropic — skill `frontend-design`
https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md · lida em 2026-10-20 · sem cópia (termos próprios)

- Pede plano antes de código (paleta de 4–6 cores nomeadas, tipos e papéis, layout em ASCII, princípios), revisão do plano contra o pedido e autocrítica com print.
- Lista os padrões da UI gerada por IA hoje: fundo creme perto de `#F4F1EA` com serifa de display e acento terracota; preto-quase com acento ácido; layout de jornal com filetes; o kit de cartões iguais com a mesma sombra; versalete espaçado sobre cada título, metadado com ponto médio, quase-preto tingido (`#111`) no lugar de preto, mono para rótulo de dado, seta `→` no fim de link. Esses traços são legítimos quando o pedido os escolhe; o erro é usá-los por padrão.
- Piso de qualidade sem anunciá-lo: responsivo, foco visível, movimento reduzido, contraste.
- Para o Infinitum: checklist da lente de originalidade, e um alerta sobre o nosso papel (ver README, seção 5).

### Vercel — v0 design systems e Web Interface Guidelines
https://v0.app/docs/design-systems-legacy · https://github.com/vercel-labs/web-interface-guidelines · lidas em 2026-10-20

- O v0 recebe o design system por um registry do shadcn (tokens em CSS, componentes e blocos como `registry-item`), não por um arquivo de prosa; recomenda não mexer demais nos primitivos do shadcn, porque o modelo foi treinado nos padrões deles.
- As Web Interface Guidelines são uma lista viva de decisões de ofício que valem para qualquer marca (teclado em tudo, foco visível, alvo de toque ≥ 44 px no celular, estado na URL, confirmar ação destrutiva, `prefers-reduced-motion`), publicada também como AGENTS.md e comando.
- Para o Infinitum: o ofício genérico fica fora do DESIGN.md (nas 6 lentes e no specimen); o DESIGN.md guarda só o que é nosso.

## B. Estudos

### Silva, Rocha, Davila e Pinto — Design-System-Aware Development with AI (arXiv 2607.13156, SBES Industry 2026)
https://arxiv.org/abs/2607.13156

- Experimento controlado numa grande empresa brasileira (Zup), dois ciclos em 2025, Angular, iOS e Android: manual, só design system, e design system com IA que conhece o sistema.
- Com IA, o tempo de entrega caiu 46,7% a 69,4%, com mais completude e menos variação (o resumo não dá esses números).
- Não diz qual contexto a IA recebeu (doc, MCP, tokens); não testa DESIGN.md.
- Para o Infinitum: confirma que um design system acessível ao agente rende; não diz em que formato.

## C. Testes de empresa

### Atlassian — "What we learned testing portable design context in practice" (2026-06-15)
https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice · Kylor Hall e Andrew Campbell

- Geraram um DESIGN.md de 80 KB (~19,8 mil tokens) do mesmo pipeline que alimenta o MCP e a skill do Atlassian Design System (2,5 MB de guia); para caber, cortaram uso de componentes e tokens pouco usados.
- Protótipo do zero (Figma Make, sem MCP): com o arquivo, a saída ficou "reconhecivelmente Atlassian".
- Tela de login num código de produção com biblioteca de componentes e lint: sem contexto ~5% de cobertura, 4,20 M tokens; MCP ~80%, 3,75 M; skill ~80%, 4,43 M; DESIGN.md ~30%, 7,21 M tokens, 45 turnos. O DESIGN.md gastou ~92% mais tokens que o MCP e variou 2,7 vezes mais entre execuções. Eles mesmos dizem que não é estudo rigoroso.
- Três limites: carrega tudo de uma vez; o tamanho força cortes e o agente vai ler o código para preencher; e, por descrever como montar componentes, o agente passou a recriar os componentes do sistema em vez de importá-los.
- Onde serve: direção artística de alto nível, protótipo rápido em ferramenta sem o código, interoperabilidade entre ferramentas e tema de cliente.
- Para o Infinitum: o achado que mais muda o nosso arquivo. O DESIGN.md fica curto, descreve intenção e aponta para `@infinitum/ui` com "nunca recrie o que existe"; o detalhe mora no código e no specimen.

## D. Catálogos e prática

### VoltAgent — awesome-design-md
https://github.com/VoltAgent/awesome-design-md · commit 3b60532 · MIT · 122 mil estrelas, 84 marcas em 2026-10-20 · duas cópias em [exemplos/originais/](exemplos/originais/)

- Cada pasta tem um DESIGN.md e páginas de preview claro e escuro. Os arquivos são análises extraídas dos sites, não documentos das marcas.
- Formato do Google mais Responsive Behavior, Iteration Guide e Known Gaps; abrem com uma descrição concreta e fecham com o que a extração não viu.
- Tamanho típico 24–41 KB.
- Para o Infinitum: boa vitrine de proibições específicas de marca e de "lacunas conhecidas"; ruim como modelo de tamanho.

### Skill local `skills/design-md/` (Alan Nicolas)
`skills/design-md/SKILL.md` na raiz do Infinitum

- Extrai um DESIGN.md no formato do Google de qualquer URL por análise estática de HTML e CSS e um `claude -p`; gera `tokens.json`, preview, nota de qualidade e, com `--compare`, o desvio entre um site vivo e um DESIGN.md local.
- O prompt dela pede 9 seções numeradas no estilo awesome-design-md, com YAML obrigatório de componentes.
- Para o Infinitum: serve para estudar referências (extrair o DESIGN.md de um site que o Pedro cita) e para conferir desvio entre uma página publicada e o contrato; não serve como molde do nosso arquivo, que não leva YAML.

## E. Cobertura secundária (não usada como prova)

- dsebastien.net, abduzeedo, dev.to (tekmag, HagiCode), superdesign.dev, noqta.tn, emelia.io, ossinsight.io, wavespeed.ai, datacamp, letsdatascience, moda.app: confirmam a data de abertura do formato (Google Labs, 2026-04-21), as nove seções do awesome-design-md e o lançamento do Claude Design (2026-04-17). Vários resultados de busca sobre o Claude Design eram páginas geradas com fatos inventados e foram descartados.
