# Infinitum Benchmark

Índice curado de ferramentas, marketplaces, produtos e serviços úteis — comparados lado a lado, anotados, e prontos para consultar quando precisar. Inspirado na estrutura do [`oalanicolas/OS`](https://github.com/oalanicolas/OS) (índice de agent harnesses), mas sem escopo fixo: qualquer coisa que valha a pena comparar entra aqui.

Curadoria opinativa. Entradas nascem em `status: unverified` (o que a pessoa que trouxe o link disse) e só viram `verified` depois de uso real ou checagem ao vivo — nunca confie num item marcado `unverified` como se fosse fato (regra 1 do ecossistema: nada de achismo).

## Conteúdo

- [🛒 Marketplaces digitais](#-marketplaces-digitais)
- [💸 Compras / arbitragem](#-compras--arbitragem)
- [🎨 Ferramentas de IA](#-ferramentas-de-ia)
- [🗒️ Comparações](#️-comparações)
- [🛠 Como contribuir](#-como-contribuir)

---

## 🛒 Marketplaces digitais

| Site | O que é | Status | Observação |
|------|---------|--------|------------|
| [ggmax.com.br](https://www.ggmax.com.br/) | Marketplace de contas, jogos, gift cards, gold, itens digitais | unverified | Concorrente direto do gamemarket — ver [comparação](_bench/ggmax-vs-gamemarket/) |
| [gamemarket.com.br](https://gamemarket.com.br/) | Marketplace de produtos, contas, itens, serviços — mesma categoria do ggmax | unverified | Concorrente direto do ggmax — ver [comparação](_bench/ggmax-vs-gamemarket/) |

## 💸 Compras / arbitragem

| Site | O que é | Status | Observação |
|------|---------|--------|------------|
| [academy.sahilrguide.com](https://academy.sahilrguide.com/) | Marketplace indiano — comprar produtos/cursos por preço bem mais baixo | unverified | Verificar legitimidade e forma de pagamento antes de qualquer compra real |

## 🎨 Ferramentas de IA

| Site | O que é | Status | Observação |
|------|---------|--------|------------|
| [dola.com — create-image](https://www.dola.com/chat/create-image) | Geração de imagem via Seedream, possivelmente grátis | unverified — especulação | Confirmar se é de fato grátis e quais os limites antes de recomendar |

---

## 🗒️ Comparações

Comparações N-way ficam em `_bench/<slug>/`, cada uma com um `README.md` dizendo o que foi comparado e por quê. Ver [`_bench/`](_bench/).

## 🛠 Como contribuir

1. Link novo → linha em [`sources.tsv`](sources.tsv) (`name<TAB>url<TAB>category<TAB>status`).
2. Linha correspondente na tabela da categoria certa neste README (criar categoria nova se não existir nenhuma parecida).
3. Se dois ou mais itens competem diretamente, criar `_bench/<slug>/README.md` comparando.
4. Nada aqui é fato até ser checado ao vivo — troque `unverified` por `verified` só depois de confirmar.
