# Navegador visual da pesquisa de agentes

Uma interface derivada do acervo, para compreender responsabilidades e comparar o que aproveitar, conectar ou testar no Infinitum. O [guia da pesquisa](../README.md) continua sendo a entrada editorial em Markdown.

## Abrir

O arquivo gerado `dist/pesquisa-agentes.html` contém a interface, todo o corpus e o renderizador de diagramas. Abra-o em um navegador. Ele funciona sem servidor; fontes tipográficas online usam fallback quando indisponíveis. O leitor não consulta o Core nem atualiza o diagnóstico do ambiente.

Para servir a pasta localmente:

```powershell
npm run preview
# http://127.0.0.1:4391
```

## Gerar a partir das fontes

```powershell
npm install
npm run build
npm run check
```

O gerador lê Markdown, JSON e texto da pasta pai, excluindo este navegador, arquivos ocultos e ZIPs. `dist/` é cache derivado e fica fora do Git. Para usar uma instalação de Marked já disponível, passe o caminho absoluto de `marked.esm.js` para `node build.mjs <caminho>`.

## Navegação

- **Começar:** síntese do estudo e entradas principais.
- **Entender o sistema:** oito responsabilidades clicáveis, com lacunas, próximo ensaio e fonte.
- **Comparar escolhas:** tabelas extraídas da comparação final, com acesso direto à seção original.
- **Autonomia e qualidade:** progressão editorial de capacidades e critérios por tipo de entrega.
- **Consultar o acervo:** busca textual, filtro por coleção, agrupamento recolhível e leitor integral.

O sumário e os links entre documentos usam a URL. O histórico do navegador funciona. Marcadores, tema e posição de leitura são preferências locais. Downloads devolvem o texto original do documento. Referências a arquivos fora do conjunto abrem o caminho original em um aviso, sem fingir que o código/arquivo está hospedado.

## Limites

Esta interface reorganiza a pesquisa existente de 01–17/10/2026. Não refaz pesquisa externa, não demonstra adoção dos candidatos e não implanta agentes. O inventário técnico pode conter caminhos históricos preservados; as referências fora do pacote precisam do checkout ou da ferramenta indicada na origem.

## Bibliotecas

- Marked 17.0.5 como dependência de geração.
- Mermaid 11.12.0 em `vendor/`, distribuído sob MIT; origem: `https://cdn.jsdelivr.net/npm/mermaid@11.12.0/dist/mermaid.min.js`. Licença preservada em `vendor/mermaid.LICENSE`.
- Tokens derivados da fonte oficial Identity, copiados a cada geração.

Requisitos e verificação: [SPEC.md](SPEC.md). Direção visual herdada: [DESIGN.md](DESIGN.md).
