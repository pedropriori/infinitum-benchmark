# Hardware, eficiência e custo

## Recomendação para sua máquina e orçamento

**Manter o Ryzen 7 5700X3D e a RX 6750 XT; começar com inferência nas interfaces/serviços oficiais já contratados, usando o PC para ferramentas.** Não há justificativa demonstrada para comprar GPU agora. Os 16 GB de RAM pedem limites de concorrência e atenção ao consumo de navegador, editor e ambientes.

Sua configuração e restrição financeira foram informadas nesta conversa. O desempenho real não foi medido. As sugestões de capacidade abaixo são hipóteses de dimensionamento, não benchmarks da sua máquina.

## Dois computadores conceituais

```mermaid
flowchart LR
  A[Seu PC: coordenação e ferramentas] -->|contexto e pedidos| B[Serviço de inferência]
  B -->|resposta e chamadas| A
  A --> C[Arquivos, navegador, código e dados]
  A --> D[Estado e artefatos persistentes]
  E[Servidor de modelo local opcional] -. alternativa .-> A
```

Se o modelo roda em um serviço remoto, a GPU local não realiza aquela inferência. A máquina local ainda precisa de RAM, CPU, disco e disponibilidade para as ferramentas que executa. Um laptop ou desktop suspenso não oferece continuidade de um worker local.

## Onde costuma estar o gargalo

| Carga | Recursos relevantes | O que observar |
|---|---|---|
| Clientes de agentes via API | Rede, limites do serviço e memória dos clientes | Latência, fila e erros de limite |
| Browser automation | RAM, CPU e isolamento de perfis | Número de abas/processos e falhas |
| Build e testes | CPU, RAM e disco | Duração e pico por tarefa |
| Captura/OCR/transcrição | CPU/GPU conforme o motor, RAM e armazenamento | Tempo, tamanho de mídia e custo |
| Banco e busca | RAM, disco, índices e conexões | Latência, locks e filas |
| Inferência local | VRAM/RAM, largura de banda e kernels | Tempo até primeiro token e geração sob concorrência |

Rodar dez agentes que aguardam rede é diferente de rodar dez navegadores ou dez builds. O número de agentes não é unidade suficiente para comprar hardware.

## RX 6750 XT: o que foi verificado

A AMD especifica **12 GB de GDDR6** para a placa. Na matriz consultada do **HIP SDK para Windows 7.2**, a RX 6750 XT aparece sem suporte nas colunas listadas. Isso é um limite dessa combinação e versão; não prova impossibilidade de toda inferência de IA na placa. [Especificações AMD](https://www.amd.com/en/products/graphics/desktops/radeon/6000-series/amd-radeon-rx-6750-xt.html), [HIP Windows 7.2](https://rocm.docs.amd.com/projects/install-on-windows/en/docs-7.2/reference/system-requirements.html) — F52–F53.

O llama.cpp oferece backends como Vulkan e suporte a diferentes famílias de hardware. **Hipótese de experimento de baixo custo:** testar um modelo pequeno quantizado por um backend compatível, verificando GPU, estabilidade e qualidade. Esta pesquisa não executou esse teste e não atesta ROCm, Vulkan ou desempenho nesta placa. [llama.cpp](https://github.com/ggml-org/llama.cpp) — F47.

Não recomendo transformar compatibilidade de GPU em projeto paralelo antes de demonstrar uma tarefa em que o modelo local é útil.

## Memória necessária para inferência

Para pesos densos, uma aproximação teórica é:

```text
bytes dos pesos ≈ número de parâmetros × bits por peso / 8
memória total ≈ pesos + KV cache + buffers/ativações + runtime + margem
```

| Modelo ilustrativo | Pesos em 16 bits | Pesos em 4 bits |
|---|---:|---:|
| 8 bilhões de parâmetros | 16 GB | 4 GB |
| 32 bilhões | 64 GB | 16 GB |
| 70 bilhões | 140 GB | 35 GB |

São valores decimais teóricos dos pesos. Quantização real inclui escalas, metadados e, às vezes, partes em precisão maior. **Não são tabelas de “cabe nesta GPU”.** Um modelo MoE pode usar poucos parâmetros por token e ainda precisar armazenar uma quantidade muito maior de pesos totais.

O estimador do Hugging Face ressalta que estimar carregamento do modelo não equivale a estimar toda a inferência. Não usar uma margem percentual fixa como garantia para contextos longos e vários usuários. [Model memory estimator](https://huggingface.co/docs/accelerate/usage_guides/model_size_estimator) — F50.

## Por que contexto e concorrência aumentam memória

Para um transformer convencional com cache de K e V, uma aproximação por sequência é:

```text
KV bytes ≈ 2 × camadas × cabeças_KV × dimensão_por_cabeça × tokens × bytes_por_elemento
```

Multiplicar pelas sequências simultâneas dá uma aproximação sem compartilhamento. GQA, sliding window, arquiteturas com cache diferente, quantização, prefixos compartilhados e detalhes do motor mudam o cálculo. Usar os parâmetros do modelo e medir no backend escolhido.

Uma instância pode compartilhar os pesos entre solicitações, mantendo estados de sequência separados. Não é necessário carregar uma cópia completa do modelo por agente. Mas aumentar as sequências eleva a demanda por KV e pode piorar a latência individual.

## Motores e famílias de hardware

| Opção | Encaixe | Trade-off |
|---|---|---|
| CPU + llama.cpp | Testes, privacidade local e uso esporádico | Pode ter latência insuficiente para loop de ferramentas |
| GPU dedicada com backend compatível | Modelo local com resposta mais rápida | VRAM, drivers, kernels e consumo |
| Apple Silicon + MLX/llama.cpp | Modelo local usando memória unificada | Memória é compartilhada com o sistema; capacidade não garante throughput |
| NVIDIA/CUDA + vLLM ou SGLang | Serving de maior utilização e concorrência | Operação e GPU adequadas à carga |
| AMD/HIP, Vulkan ou outros backends | Aproveitar hardware existente e alternativas | Suporte precisa ser verificado por placa, OS, motor e modelo |
| GPU alugada | Validar modelos maiores sem compra | Custo de hora ociosa, boot, armazenamento e operação |
| API de modelo | Capacidade sem administrar GPU | Dependência do fornecedor, custo variável e limites |
| Híbrido | Tarefas econômicas locais, etapas difíceis remotas | Mais roteamento e avaliações |

O MLX-LM documenta modelos quantizados, cache de prompts e limites de memória no Mac. O SGLang documenta serving, caching e paralelismo. Isso estabelece alternativas técnicas; não um vencedor para qualquer tamanho de carga. [MLX-LM](https://github.com/ml-explore/mlx-lm), [SGLang](https://docs.sglang.io/) — F49 e F51.

## Eficiência de serving

O vLLM documenta preempção quando falta KV cache e o compromisso entre concorrência, memória, recomputação e latência. O llama-server documenta solicitações paralelas e batching. [vLLM tuning](https://docs.vllm.ai/en/latest/configuration/optimization/), [llama-server](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — F46 e F48.

Na prática, medir prefill e decode, throughput agregado, p95 de latência e filas. Duas GPUs não viram automaticamente uma só memória: particionamento, interconexão e sincronização importam. Para uma operação pequena, a complexidade adicional só se justifica com utilização e qualidade suficientes.

## Como começar com 16 GB

Sugestão inicial de teste: um executor principal e até um trabalho leve adicional; browser e build pesado sob limite compartilhado. Não é teto da máquina nem promessa de estabilidade. Ajustar pela memória comprometida, paginação e latência.

Não manter simultaneamente um grande servidor local de modelo, vários browsers, uma pilha de observabilidade e vários ambientes se eles não estiverem sendo usados. Serviços podem ser externos ou ligados sob demanda.

Quando houver orçamento, **32 GB de RAM é uma hipótese de primeiro upgrade**, caso a medição mostre pressão de memória. Conferir placa-mãe, slots, kit, compatibilidade e preço antes de comprar. Nenhuma configuração de módulos foi escolhida nesta pesquisa.

## Economia real

```text
custo por entrega aceita =
  (inferência + ferramentas + infraestrutura + retries + revisão humana + manutenção)
  / número de entregas aceitas
```

Para API, contabilizar entrada não cacheada, entrada cacheada, saída/raciocínio conforme cobrança, ferramentas e outros serviços. A chamada do revisor também custa. Telemetria ausente deve aparecer como “parcial” ou “desconhecida”.

Para assinatura, medir disponibilidade, limites e entregas realizadas. Não converter automaticamente tokens em custo marginal de API nem tratar assinatura como capacidade infinita.

Para inferência própria:

```text
custo mensal local = amortização + energia + armazenamento + manutenção + tempo de operação
ponto de equilíbrio = custo fixo mensal / economia líquida por entrega equivalente
```

O denominador só faz sentido se o modelo local entregar qualidade equivalente suficiente. Energia depende de consumo medido da máquina e tarifa local; TDP não é uma conta de luz pronta.

## Plano de expansão por necessidade

| Estágio | Arquitetura econômica | Gatilho para avançar |
|---|---|---|
| Agora | Interfaces oficiais, arquivos organizados e execução assistida | Falha repetida de continuidade ou volume maior |
| Primeira automação | Worker pequeno, estado persistente e limite de gasto | Trabalho útil regular sem supervisão constante |
| Operação contínua | Host sempre disponível, fila e recuperação | Paradas do PC prejudicam entregas |
| Mais workers | Concorrência limitada por recurso e orçamento | Ganho demonstrado versus integração/revisão |
| Modelos locais maiores | Benchmark e conta econômica antes de comprar | Economia/privacidade justificam operação própria |

**Prioridade atual:** obter um workflow completo aceito usando o que você já tem. Melhorias de hardware devem remover um gargalo observado desse workflow.
