# Método e escopo

## Decisão que a pesquisa deve permitir

Escolher uma arquitetura que maximize **trabalho aceito por unidade de dinheiro e atenção humana**, com recuperação de falhas, conhecimento rastreável e liberdade de trocar componentes.

Data de consulta: 17/10/2026. O levantamento é documental: não inclui contratação de serviços, instalação de frameworks ou benchmark executado nesta máquina.

## Perguntas e critérios

| Eixo | Pergunta | Evidência necessária |
|---|---|---|
| Qualidade | O resultado atende à tarefa real? | Critérios de aceite e avaliação representativa |
| Contexto | O agente recebe o que precisa nesta etapa? | Testes de retomada, contradição e omissão |
| Memória | O sistema lembra o que é válido e esquece o obsoleto? | Proveniência, atualização, exclusão e abstenção |
| Paralelismo | A divisão economiza tempo sem destruir coerência? | Comparação com um agente, orçamento equivalente e tempo de integração |
| Execução | O trabalho sobrevive à queda do processo? | Persistência, retomada, cancelamento e teste de efeitos duplicados |
| Portabilidade | É possível trocar modelo ou executor? | Contratos próprios, testes de compatibilidade e exportação |
| Arquivos | Uma pessoa e uma máquina encontram a versão correta? | Autoridade única por campo, IDs e manifestos |
| Hardware | Onde está o gargalo real? | RAM/VRAM, latência, throughput, consumo e utilização |
| Economia | O ganho compensa inferência, revisão e manutenção? | Custo por entrega aceita e minutos humanos por entrega |

## Estratégia de busca

1. Partir de princípios e resultados dos construtores: OpenAI, Anthropic, Google e projetos de autores como Andrej Karpathy.
2. Procurar contraevidência em papers: quando contexto longo falha, quando memória engana e quando múltiplos agentes pioram o resultado.
3. Mapear famílias de produtos por responsabilidade, evitando comparar banco de memória com executor como se fossem substitutos.
4. Abrir documentação dos candidatos para confirmar contratos e limites; separar recursos anunciados de garantias efetivas.
5. Usar fóruns e issues como fontes de hipóteses e falhas concretas, sem tratar relatos como benchmark representativo.
6. Sintetizar uma arquitetura independente e uma alternativa mínima, com condições explícitas de evolução.

Buscas combinam termos como `agent harness`, `durable execution`, `context engineering`, `agent memory`, `multi-agent scaling`, `model routing`, `KV cache`, `idempotency` e nomes dos projetos. Resultados secundários sem suporte primário não fundamentam recomendações técnicas.

## Regras de interpretação

- Resultado de fornecedor é identificado como tal. Benchmark interno não estabelece liderança universal.
- Não comparar percentuais de sistemas avaliados com modelos, perguntas, métricas ou orçamentos diferentes.
- Ler a revisão atual do paper: um resumo antigo pode descrever amostra ou números que mudaram.
- Contrato compatível com uma API não significa comportamento equivalente, memória transferível ou permissão de uso idêntica.
- Referência arquitetural é uma proposta de engenharia, não uma descoberta experimental única.
- Não prometer ausência de perda de contexto: usar armazenamento verificável e mecanismos de detecção e recuperação.

## Cobertura e exclusões

Cobertura: desenvolvimento, pesquisa, documentos e operação de negócios; uma pessoa ou equipe pequena com possibilidade de crescimento. Inclui execução local, gerenciada e híbrida; memória simples e especializada; armazenamento relacional, arquivos, objetos e índices.

Exclusões: projeto elétrico de datacenter, treinamento de um modelo de fronteira, avaliação completa de todos os frameworks e parecer jurídico sobre termos comerciais. Fine-tuning aparece apenas para distingui-lo de memória e contexto.

## O que fica preservado

Cada fonte substantiva terá identificador, título, autoria institucional, URL, acesso, tipo, achado e limite. As notas são sínteses próprias. Conteúdo integral de terceiros não é redistribuído indiscriminadamente; links e, quando disponíveis, repositórios e versões permitem reencontrar a origem.

O índice permanece como estado atual. O diário registra o que foi concluído e o que ficou aberto, sem transformar hipóteses em fatos.
