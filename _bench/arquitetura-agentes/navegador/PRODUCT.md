# Navegador da pesquisa de agentes

<!-- impeccable:product-schema 1 -->

## Platform

web

## Usuário e propósito

Pedro quer visualizar, navegar e compreender o acervo consolidado de arquitetura de agentes. A pesquisa está nos Markdown de `../`; o navegador é uma forma derivada de consulta. O pedido veio da retomada da conversa Codex `01a14b04`, sessão Core `8c0c80f2`.

## Experiência

Pedro confirmou como prioridade compreender a arquitetura e comparar escolhas: quer analisar o que fazer no próprio sistema para coordenar vários projetos com agentes, subagentes, skills e tools, entregando autonomia e qualidade. Mapa clicável das responsabilidades, comparação por camada, lacunas de autonomia e qualidade, trilhas temáticas e leitor integral com busca atendem esse objetivo.

## Stack

Proposta de implementação: HTML, CSS e JavaScript estáticos. Geração do corpus a partir dos Markdown; nenhum serviço de banco ou runtime de agentes é necessário. O site deve abrir também como arquivo local.

## Restrições

- Preservar prosa e origem dos documentos; síntese editorial identificada.
- Recomendações datadas não representam decisões, benchmarks ou implantação.
- Busca em texto completo; itens abrem os documentos inteiros.
- Guardar somente preferências de leitura no navegador, sem estado de tasks.
- Identidade herdada de `systems/infinitum-identity/DESIGN.md` e tokens oficiais.

## Evidência disponível

Guia de 17/10/2026, comparação final, base de evidências, 14 capítulos de fundamentos, diagnósticos, auditorias e propostas anteriores. Não há nova pesquisa externa neste trabalho.

## Acessibilidade

Leitura em português, navegação por teclado, foco visível, redução de movimento e layout utilizável em 375 px. O mapa deve ter uma alternativa textual que não dependa de cores ou posicionamento.
