# Verificação do navegador da pesquisa

17/10/2026 · «Criar navegador visual da pesquisa de arquitetura de agentes» (09376d82).

## Resultado

Site estático com mapa de oito responsabilidades, comparação por capacidade, leitura de autonomia/qualidade e biblioteca integral. HTML portátil gerado em `dist/pesquisa-agentes.html`; fontes de implementação versionadas nesta pasta. A pesquisa original continua na pasta pai.

## Conteúdo e integridade

`node check.mjs` confere cobertura de todos os Markdown/JSON/textos de origem, igualdade do texto bruto e SHA-256, unicidade dos IDs de seções, destinos e âncoras entre documentos e entradas editoriais que levam a fontes. O conjunto contém 52 documentos/registros: 47 Markdown e 5 registros de apoio, com 20 tabelas extraídas da comparação final. Nenhuma âncora interna inválida encontrada.

As referências a código, ZIPs ou arquivos fora do conjunto são identificadas como externas ao leitor e mostram o caminho original. Isso não verifica a existência atual desses destinos; os limites históricos do guia continuam válidos.

## Comportamento observado

| Capacidade | Evidência de execução |
|---|---|
| Mapa | Seleção de Core, Coordenação e Agente executor altera o painel com função, direção, lacuna, ensaio e fonte. |
| Comparação | Seletor lista capacidades; seleção de memória abre a tabela correspondente e leva à seção 4.3 no leitor. |
| Busca integral | Hindsight retornou 14 documentos. Termo ausente exibiu estado vazio e ação de limpar. |
| Marcadores | Documento marcado reapareceu no filtro de documentos marcados. |
| Leitor | Documento completo, sumário e seção por URL; Mermaid renderizou SVG do diagrama da comparação. |
| Tema | Troca para materialização confirmou modo `matter`, mantendo leitor em 375 px sem overflow de página. |
| Mobile | Inspeção em 375×812. Mapa preservado; seleção rola e move foco para o detalhe. Comparação tem rolagem local, instrução visível e primeira coluna fixa. |
| Foco | Após seleção móvel: `activeElement.id = layer-detail`; após rota: `activeElement.id = content`; âncora de seção recebe foco. |
| HTML portátil | Validado em HTTP local, contendo corpus, biblioteca Mermaid e app incorporados. Estrutura e sintaxe dos três scripts verificadas automaticamente. |

Capturas locais de QA: `qa/desktop.png`, `qa/mobile.png`, `qa/mobile-comparacao.png` e `qa/mobile-leitor.png` (cache ignorado no Git). Rodada desktop e mobile inspecionada visualmente; capturas do mapa/comparação foram refeitas depois das correções.

## Revisão independente

O revisor examinou screenshots desktop/mobile e fonte da interface, sem herdar a conversa. Encontrou três problemas materiais: descoberta da rolagem e contexto da linha na comparação móvel, foco de navegação e pills acima de títulos. Os três foram corrigidos; o verdict pass classificou todos como `resolved`, com disposition `ship` no escopo dessas correções. Isso não equivale a novo aceite amplo do produto nem ao aceite de Pedro.

## Seis lentes da Identity

- **UI:** mapa e detalhe, comparação por seleção e biblioteca agrupada, sem despejar todo o acervo.
- **Acessibilidade:** landmarks, labels, foco visível, foco após navegação, redução de movimento e rolagem local tocável/por teclado.
- **Mobile:** 375 px observado; primeira coluna fixa e instrução de rolagem na comparação.
- **Copy:** português, texto editorial distinguindo recomendação e corte temporal de capacidade operacional.
- **Originalidade:** experiência estruturada em responsabilidades e escolha por capacidade, com comparação extraída do acervo.
- **Tokens:** CSS da Identity copiado sem alterações no build; escala e cores principais por variáveis. Valores geométricos de composição estão no CSS da superfície.

O detector mecânico foi executado uma vez. Avisos de paleta de papel e Geist Mono correspondem à identidade herdada; o aviso de padding do dialog não considerou a variável de tokens, embora o CSS declare `padding: var(--space-8)`.

## Limites da verificação

Não houve nova auditoria do sistema Infinitum nem pesquisa externa de ferramentas, modelos ou preços. Não há integração operacional com o Core ou persistência compartilhada de leitura. Busca por palavras é textual, com normalização de acentos, sem semântica. O navegador automatizado não permite URL `file://`; a entrega portátil foi exercitada por HTTP local, e não por abertura direta de arquivo. Fontes tipográficas dependem de rede e usam fallback se indisponíveis. Não houve publicação externa.
