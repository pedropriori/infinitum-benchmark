# Memória e agentes: estimativa de custo para começar pessoal e crescer

Estimativa preparada em 12/10/2026, na task «Estimar custo de memória e agentes e preparar consulta ao Claude» (eead5be4). Preços públicos conferidos nesta data; volumes, horas e reservas são hipóteses de planejamento, não medição ou orçamento contratado. Contexto anterior: [spec de segundo cérebro e equipes](research-memory-pilot-spec-2026-10-11.md). Segunda opinião: [prompt para Claude](claude-memory-agents-review-prompt-2026-10-12.md).

## Conclusão

[RECOMENDAÇÃO] Para uso pessoal inicial, reservar US$ 20–50/mês para uma primeira operação textual pequena, com roteamento de modelos e memória gerenciada se o piloto demonstrar ganho. A simulação abaixo dá US$ 15,89–35,89/mês; a reserva cobre alguma variação, não garante um teto técnico. Se todas as mesmas chamadas usarem Opus 5.5, dá US$ 77,45–97,45/mês. Produtos futuros exigirão outro dimensionamento, isolamento por cliente e suporte; seu custo não está coberto pelo cenário pessoal.

[ABERTO] Não conhecemos tokens reais por tarefa, acervo a ingerir, taxa de retrabalho, seleção de modelos capaz de passar na régua editorial, operação 24/7 necessária ou custo corrente do ecossistema. Esta pesquisa não acessou faturas, segredos ou contas. Nenhum componente foi instalado e nenhum piloto foi executado.

## O que se está precificando

```text
fontes preservadas → índice/memória → contexto → agentes → entrega → avaliação
                           ↑           ↑          ↑          ↑
                     ingestão/busca   tokens    tools     revisão/melhoria

Core: estado, dependências, decisões e evidência atravessam a execução
infra + manutenção sustentam as camadas; memória isolada não entrega o sistema
```

[FATO — requisito] Pedro quer guardar/recuperar dados, segundo cérebro, melhoria com uso e curadoria, autonomia para automatizar processos, harness robusta, vários projetos/áreas, especialistas cooperando e agente pessoal. Começa com uso pessoal, com intenção de produtos quando valer a pena. A cadeia de produção inclui oferta → avaliação → público → briefing de oferta/funil/copy → revisão → copywriters → direção de cena → edição. O primeiro orçamento cobre principalmente texto/research e pequenas automações; geração audiovisual é uma linha adicional.

## Preços publicados

[FATO] Hindsight self-hosted não tem cobrança de licença do fornecedor; Cloud cobra por uso sem mensalidade fixa ou preço por assento. Isso não torna infraestrutura ou processamento self-hosted gratuitos. [Preços do fornecedor](https://vectorize.io/pricing).

| Hindsight Cloud | Unidade | US$ |
|---|---|---:|
| Retain | 1 milhão de tokens de entrada | 10,00 |
| Recall | 1 milhão de tokens devolvidos | 0,75 |
| Reflect | chamada | 0,05 |
| Retrieve Model | 1 milhão de tokens devolvidos | 0,25 |
| Refresh Model | chamada | 0,05 |
| Iris | 1 milhão de tokens extraídos | 7,50 |
| Storage | 1 milhão de tokens armazenados/mês, mais antigos que 30 dias | 0,25 |

[FATO] As unidades e a vigência desde 06/07/2026 estão na [documentação de billing](https://docs.hindsight.vectorize.io/billing/). Refresh automático de páginas após consolidação também gera cobrança; um banco com várias páginas pode multiplicar chamadas. Extração padrão não adiciona taxa de Iris, mas retain continua cobrado. Não se somam ao Cloud as chamadas internas do motor como se fossem uma segunda fatura de LLM; o agente consumidor continua tendo custo próprio.

Exemplos aritméticos: ingestão de 1M tokens = US$ 10; 10M = US$ 100; 100M = US$ 1.000. É custo de entrada/reentrada, distinto da mensalidade de armazenamento. Reingerir tudo repetidamente multiplica esse gasto. Uma extração Iris de 1M tokens acrescenta US$ 7,50 antes do retain. Retrieve Model e Iris ficam fora dos cenários abaixo.

| Modelo de referência | Entrada por 1M tokens | Saída por 1M tokens |
|---|---:|---:|
| Claude Haiku 5.5, prompt até 100k | US$ 0,10 | US$ 0,50 |
| Claude Sonnet 5.5 | US$ 2,00 | US$ 10,00 |
| Claude Opus 5.5 | US$ 4,00 | US$ 20,00 |

[FATO] Preços standard, sem batch, cache ou modo rápido. Haiku tem faixa mais cara acima de 100k tokens; essa faixa não está usada no cálculo. [Preços oficiais Claude](https://platform.claude.com/docs/en/about-claude/pricing). Compatibilidade desses modelos com cada componente e qualidade no nosso domínio não foram ensaiadas. São referências de custo, não seleção final.

[FATO] Uma VM DigitalOcean Basic regular com 4 GiB/2 vCPU custa US$ 24/mês; 8 GiB/4 vCPU custa US$ 48/mês. [Tabela oficial](https://www.digitalocean.com/pricing/droplets). Hindsight requer PostgreSQL e processamento de modelos; a documentação recomenda PostgreSQL externo em produção e descreve recursos e limitações de CPU/reranking. [Instalação](https://hindsight.vectorize.io/developer/installation). A VM é referência de preço, não capacidade validada nem alta disponibilidade.

[FATO] R2 Standard custa US$ 0,015/GB-mês, mais operações, antes de franquias. 100 GB representam US$ 1,50 de armazenamento bruto; 1 TB decimal, US$ 15. [Preços R2](https://developers.cloudflare.com/r2/pricing/). Arquivos preservados, índice vetorial e storage Cloud são coisas diferentes e podem coexistir.

## Simulação mensal reproduzível

[HIPÓTESE] Mix de tokens: 80% Haiku 5.5, 15% Sonnet 5.5, 5% Opus 5.5, tanto para entrada quanto saída. Taxa média de entrada = 0,8×0,10 + 0,15×2 + 0,05×4 = US$ 0,58/M; saída = 0,8×0,50 + 0,15×10 + 0,05×20 = US$ 2,90/M. É uma hipótese econômica agressiva: só se mantém se os modelos baratos atingirem a qualidade necessária. Tokens de saída significam todos os tokens faturados, incluindo raciocínio quando aplicável; não só a resposta visível.

| Premissa por mês | Pessoal inicial | Pessoal + 20 fluxos | Operação + 100 fluxos |
|---|---:|---:|---:|
| Chamadas dos agentes, incluindo revisão/retry | 600 | 2.600 | 15.000 |
| Tokens de entrada por chamada, média | 15.000 | 20.000 | 30.000 |
| Tokens de saída faturados por chamada, média | 3.000 | 4.000 | 6.000 |
| Retain, milhões de tokens | 0,1 | 1 | 10 |
| Recall, milhões de tokens devolvidos | 3,6 | 10 | 80 |
| Reflect, chamadas | 20 | 200 | 2.000 |
| Refresh Model, chamadas | 10 | 50 | 500 |
| Storage faturável médio, milhões de tokens | 1 | 5 | 50 |
| Infra adicional de execução, hipótese US$ | 0–10 | 10–40 | 50–200 |
| Reserva tools/logs/arquivos/backup, hipótese US$ | 0–10 | 10–60 | 50–300 |

A primeira coluna representa cerca de 20 chamadas por dia, não 20 entregas; um trabalho com vários especialistas consome várias chamadas. O recall pessoal equivale, por exemplo, a 900 consultas com 4k tokens devolvidos. Na segunda coluna, 1.800 chamadas pessoais/rotineiras + 20 fluxos×40 chamadas = 2.600. Na terceira, 5.000 chamadas rotineiras + 100 fluxos×100 chamadas = 15.000. Números ilustrativos; o fluxo criativo completo pode superar isso.

```text
Cloud = 10×retain_M + 0,75×recall_M + 0,05×reflect_calls
        + 0,05×refresh_calls + 0,25×storage_M
Agentes = entrada_total_M×0,58 + saída_total_M×2,90
Desembolso = Cloud + agentes + infra de execução + extras
Custo total = desembolso + horas de manutenção×valor/hora + implantação amortizada
```

| Resultado mensal | Pessoal inicial | Pessoal + 20 fluxos | Operação + 100 fluxos |
|---|---:|---:|---:|
| Memória Cloud | US$ 5,45 | US$ 31,25 | US$ 297,50 |
| Agentes, mix hipotético | US$ 10,44 | US$ 60,32 | US$ 522,00 |
| Infra de execução | US$ 0–10 | US$ 10–40 | US$ 50–200 |
| Extras | US$ 0–10 | US$ 10–60 | US$ 50–300 |
| Desembolso calculado | US$ 15,89–35,89 | US$ 111,57–191,57 | US$ 919,50–1.319,50 |
| Reserva arredondada sugerida | US$ 20–50 | US$ 150–300 | US$ 1.000–2.000 |
| Somente agentes, se tudo fosse Opus | US$ 72 | US$ 416 | US$ 3.600 |

No pessoal, memória = 0,1×10 + 3,6×0,75 + 20×0,05 + 10×0,05 + 1×0,25 = US$ 5,45. Agentes = 9M×0,58 + 1,8M×2,90 = US$ 10,44. Se tudo fosse Opus, total pessoal = US$ 77,45–97,45. Mais esforço de raciocínio, contexto maior ou mais tentativas mudam a quantidade faturada, portanto podem superar esse valor. A reserva não é previsão estatística.

[ABERTO] Excluídos: contas existentes de Core/Neon, assinaturas pessoais de ChatGPT/Claude, implantação, manutenção humana, impostos/IOF/spread, atendimento a clientes, SLAs, novas ferramentas pagas, mídia/ads, geração de vídeo/imagens/voz e acervo inicial acima das entradas mensais previstas. Franquias, créditos promocionais e descontos não foram abatidos. Para disponibilidade pessoal 24/7, haverá worker disponível; o piso zero pressupõe execução assistida no computador existente, com indisponibilidade quando ele estiver desligado.

[HIPÓTESE] Para leitura em reais, usar câmbio de orçamento de R$ 5,50/US$, que não é cotação atual verificada: reserva pessoal R$ 110–275; cenário de 20 fluxos R$ 825–1.650; 100 fluxos R$ 5.500–11.000, antes de tributos/spread. Não são o custo total com horas.

## Pronto versus próprio: desembolso e trabalho

[HIPÓTESE] Faixas seguintes são julgamento de planejamento para uma primeira integração de memória, feitas sem decomposição técnica detalhada. Não são SLA, proposta de fornecedor ou estimativa do segundo cérebro inteiro. Mantêm integração mínima, fonte, escopo e consulta; operação de produtos amplia os requisitos. Incidentes podem ultrapassar a faixa mensal.

| Alternativa | Caixa mensal pessoal da camada de memória | Implantação inicial | Manutenção mensal |
|---|---|---|---|
| Cloud | US$ 5,45 no cenário explícito | 8–24 h | 1–3 h |
| Hindsight local assistido | US$ 1–15 de processamento, hipótese; sem aluguel novo | 8–24 h | 2–6 h |
| Hindsight em VM | US$ 30–70, hipótese: VM US$ 24–48 + processamento/backup | 16–40 h | 2–6 h |
| Recuperação própria simples | US$ 0–15 se aproveitar máquina/serviço; US$ 15–50 dedicado, hipótese | 24–60 h | 2–8 h |
| Motor próprio avançado | Não estimado com confiabilidade | 120–300+ h para primeiro protótipo; não paridade comprovada | 8–24+ h |

A solução simples significa preservar documentos e metadados, buscar lexicalmente e/ou por embeddings, filtrar escopo e devolver fontes. Ela não oferece por definição todas as extrações, relações temporais e consolidações do Hindsight. Comparar essa solução com o motor pronto pela entrega necessária, e não por contagem de features. Usar software pronto transfere parte da manutenção do motor; permanecem nossa integração, avaliação editorial, orçamento e permissões.

[HIPÓTESE] Valor de hora ilustrativo de R$ 150, sem afirmar que seja a renda ou tarifa de Pedro: 1–3 h/mês = R$ 150–450; 2–6 h = R$ 300–900. Implantação de 8–24 h equivale a R$ 1.200–3.600 de trabalho. Esses valores podem ser custo de oportunidade se Pedro fizer, ou pagamento se contratar. Horas de IA não substituem automaticamente as horas humanas de revisão/operação. Na configuração pessoal Cloud, caixa reservado + manutenção de memória equivalem a R$ 260–725/mês, antes de implantação e outras camadas.

Para o conjunto agente pessoal + um fluxo de produção, reservar exploratoriamente 40–120 h adicionais de integração/avaliação e 4–12 h/mês de operação total, com baixa confiança e aproveitando a fundação existente. Essa operação total inclui memória: não somar as duas faixas de horas como se fossem independentes. O custo do sistema robusto inteiro permanece aberto até especificar conectores, consumidores, retomada, falhas e métricas. Não converter essas horas em promessa de calendário; produtos multiusuário precisam de orçamento próprio.

## Recomendação e critério econômico

[RECOMENDAÇÃO] Começar com fluxo útil no host atual e testar recuperação em corpus fixo. Se o ganho de Hindsight aparecer, Cloud pode minimizar operação inicial; self-hosted permanece alternativa quando controle, requisitos de dados, latência, volume ou custo total justificarem. Cloud não é instalação/adopção autorizada nesta pesquisa e não foi auditado para todos os dados pessoais. Avaliar dados sintéticos/curados e provar exportação/reconstrução antes de expandir.

O custo do sistema deve ser avaliado por entrega aceita: chamadas + recuperação + tools + revisões + falhas. Para produtos, incluir suporte, infra compartilhada e margem. Para uso pessoal, incluir tempo de supervisão e manutenção. Exemplo hipotético: 6 h poupadas/mês a R$ 150/h valem R$ 900; descontar também as horas gastas cuidando do sistema. Sem redução de esforço líquido ou ganho de qualidade útil, uma memória barata ainda não justifica a integração.

## Verificação e rastreio

[FATO] Cálculos dos três cenários executados em JavaScript, com resultados na conversa da task; preços conferidos nas páginas oficiais ligadas no texto. Documentos conferidos quanto a links locais, fórmulas, blocos Markdown e preservação dos oito requisitos. Nenhum teste de runtime, benchmark de recuperação ou medição de manutenção foi realizado. Não há alteração de software que exija suíte do MCP.

| Consequência | Rastreio |
|---|---|
| Estimativa e prompt de segunda opinião | «Estimar custo de memória e agentes e preparar consulta ao Claude» (eead5be4) |
| Executar piloto ou contratar serviço | sem ação: depende de provedor/teto/autorização e da escolha após avaliação; spec anterior permanece proposta documental |
| Desenvolver sistema completo/produtos | sem ação: direção e crescimento preservados; escopo operacional ainda não contratado nem validado |
| Enviar contexto ao Claude | sem ação: prompt entregue para Pedro enviar; nenhum envio externo realizado |
