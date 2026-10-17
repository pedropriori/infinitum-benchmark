# Navegador visual do acervo

Task: «Criar navegador visual da pesquisa de arquitetura de agentes» (09376d82).

## Resultado esperado

Uma entrada para compreender a composição proposta, encontrar uma dúvida e ler a evidência sem alternar entre dezenas de arquivos. Não há novas conclusões de pesquisa. Os rótulos distinguem recomendação, fundamento, diagnóstico e histórico.

```text
Mapa das responsabilidades → explicação da camada → comparação → documento completo
                                      ↑                           ↓
                              busca por dúvida ← sumário e fontes
```

## Superfície

Modo Read. Identidade Infinitum existente, fundo vazio e leitura longa em materialização opcional. Rail com quatro destinos: visão geral, mapa, escolhas e biblioteca. No leitor, sumário de seções e origem do Markdown. Busca textual em todo o acervo; agrupamento por coleção e paginação. URLs com hash preservam documento e seção. Histórico do navegador funciona. Marcadores e posição de leitura são locais a cada navegador.

## Fonte e geração

O gerador lê Markdown, JSON e textos de apoio da pasta pai, exceto este navegador e arquivos ZIP. Os arquivos originais continuam na origem. O corpus renderizado e os downloads mantêm caminhos relativos; links fora do pacote são identificados como referência ao checkout, sem simular evidência disponível no site. Markdown bruto pode ser baixado.

## Verificação

Cobertura dos Markdown de origem, ausência de alterações nas fontes, sintaxe JavaScript, abertura de documento por link interno, sumário, busca com e sem resultados, tema, marcadores e retorno de navegação. Inspeção desktop e mobile em rodada conjunta, correção de problemas encontrados e confirmação. O deploy só será reportado se confirmado pela ferramenta; o arquivo local é uma entrega independente.
