# Pesquisa de agentes — superfície de leitura

## Autoridade

Interface derivada da Identity Infinitum v0. Não cria sistema visual novo. Tokens CSS são copiados, sem edição, de `systems/infinitum-identity/ui/src/styles/tokens.css` durante a geração. Switzer atende interface e leitura; Geist Mono atende código e dados técnicos. A superfície combina Read e Operate: vazio como modo inicial e materialização selecionável em todas as telas, com preferência salva no navegador. Este documento descreve a aplicação local; a autoridade visual permanece em `systems/infinitum-identity/DESIGN.md`.

## Direção

Um mapa de oito responsabilidades com detalhe lateral e acesso à comparação; biblioteca agrupada por coleção e leitor integral com sumário. A prioridade foi confirmada pelo Pedro: compreender relações e comparar o que fazer no sistema para coordenar projetos com autonomia e qualidade. A estrutura precisa tornar agentes, subagentes, skills, tools, estado e aceite conceitos distinguíveis. A progressão de autonomia e os critérios de qualidade são uma leitura editorial do acervo, com acesso às fontes e seus limites.

## Composição

Rail com cinco destinos: Começar, Entender o sistema, Comparar escolhas, Autonomia e qualidade, Consultar o acervo. Cabeçalho curto e conteúdo amplo. Até 960 px, o rail passa ao topo com navegação horizontal rolável. O mapa usa linhas de fluxo com setas e painel de explicação selecionável; até 680 px, o detalhe aparece abaixo do mapa.

Comparações extraídas das tabelas do documento, sem score inventado. As tabelas têm overflow horizontal local; até 680 px, a primeira coluna permanece fixa para identificar a capacidade durante a rolagem, acompanhada de uma instrução de uso. Na biblioteca, busca integral e seletor de coleção; a visão geral usa grupos recolhíveis, e busca ou filtro mostram uma lista com carregamento incremental. Leitor integral com largura confortável, tabelas em overflow local e sumário lateral que passa acima do artigo no mobile.

## Componentes

Navegação por links com destino ativo indicado por `aria-current`, botões de seleção com `aria-pressed`, listas de documentos, tabela de comparação, disclosures nativos e leitor de artigo. Foco e estados ativos usam o acento oficial. A mudança de tela leva o foco ao conteúdo principal; selecionar uma responsabilidade no mobile leva foco e rolagem ao detalhe. Links de seção focam o título correspondente no leitor. Redução de movimento, quebra de palavras longas e controles tocáveis em 375 px.

Títulos lideram os blocos sem pills de abertura. Status da camada, data da síntese e identificação do ensaio aparecem como metadata discreta abaixo do respectivo `h2`. A indicação “Composição proposta” permanece como legenda do mapa, sem preceder um título de seção.

## Limites de design

Esta entrega é código derivado da identidade existente. O sorteio de estruturas do Impeccable ficou degradado por indisponibilidade do serviço; a prioridade do Pedro definiu o mapa e a comparação. Não houve comp de imagem nem canvas Claude Design. A inspeção visual é sobre a interface real.
