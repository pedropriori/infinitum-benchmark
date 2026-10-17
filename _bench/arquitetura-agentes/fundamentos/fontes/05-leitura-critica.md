# Leitura crítica das evidências centrais

## O que foi aprofundado

Além de documentação e resumos, foram abertos textos completos das fontes centrais e consultadas as seções relevantes de método, resultados e limitações. Não houve leitura exaustiva de todos os apêndices de todos os trabalhos nem reprodução experimental.

| Fonte | Profundidade e observação que muda a interpretação |
|---|---|
| F02 — [Scaling Agent Systems v3](https://arxiv.org/html/2512.08296v3) | Método e limitações: a revisão mudou a amostra; declara equiparação de orçamento. Exploração de coletivos grandes é limitada. Não transportar seus ganhos para centenas de workers. |
| F11 — [LongMemEval v2](https://arxiv.org/html/2410.10813v2) | Construção dos dados e avaliação: evidências simuladas com edição humana; estudo comercial usa ferramentas de agosto/2024. Não é diagnóstico dos produtos de 2026. |
| F13 — [Hindsight, ACL demo, PDF](https://aclanthology.org/2026.acl-demo.27.pdf) | Arquitetura, avaliação e limitações, especialmente p. 8 do PDF: avaliação em inglês, dependência de extração por LLM e opinião/confiança sem validação formal de usuários. Exige teste em português. |
| F25 — [Mem0, texto completo](https://arxiv.org/html/2504.19413v1) | Seção de avaliação: exclui categoria adversarial do LoCoMo. Seus resultados não demonstram sozinhos boa abstenção em perguntas sem resposta. |
| F68 — [MAST v3](https://arxiv.org/html/2503.13657v3) | Taxonomia e intervenções: falhas envolvem desenho e verificação; corrigir instruções melhora casos, mas não resolve todas as falhas. Não reduzir confiabilidade a um prompt melhor. |
| F61 — [Equal Thinking Token Budgets](https://arxiv.org/abs/2604.02460) | Resumo e condições principais consultados; a hipótese de aproveitamento de contexto e o recorte multi-hop limitam qualquer generalização. Não auditado como prova universal. |
| F57–F58 — [METR 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), [2026](https://metr.org/blog/2026-02-24-uplift-update/) | Resultado antigo contrastado com atualização que reconhece forte seleção. Autopercepção e medida de produtividade não são intercambiáveis. |

## Relatos comunitários: como foram usados

[Discussão no Reddit sobre handoffs](https://www.reddit.com/r/AI_Agents/comments/1ulcleg/in_practice_our_multiagent_failures_were_almost/) — F64: serviu para localizar fricções percebidas. A análise técnica e as recomendações são sustentadas pelos contratos de persistência, pelo padrão de outbox e por estudos primários, não pela popularidade do relato.

[Issue de feedback persistente no Hermes](https://github.com/NousResearch/hermes-agent/issues/3506) — F65: ilustra a diferença entre ter armazenamento e usá-lo consistentemente. É uma solicitação de melhoria; seu estado e conteúdo não estabelecem prevalência, causalidade ou defeito atual confirmado.

## Fontes de vieses deste levantamento

- Fornecedores publicam sucessos selecionados e descrevem produtos em evolução.
- Benchmarks favorecem tarefas mensuráveis; copy, direção editorial e estratégia exigem julgamento adicional.
- Sistemas de memória usam leitores, extratores e protocolos diferentes; não foi produzida uma tabela de liderança misturando percentuais.
- Licença de um repositório não cobre automaticamente serviço hospedado, recursos enterprise, dependências ou pesos de um modelo.
- A pesquisa não mede a execução na máquina de Pedro nem o acesso às ofertas comerciais mencionadas.
- O estudo recomenda interfaces estáveis e evolução incremental por julgamento de engenharia. Outras restrições poderiam favorecer um sistema totalmente gerenciado ou local.

## O que permanece em aberto

Qual harness produz melhores entregas no seu corpus, se memória especializada melhora português brasileiro, quanta concorrência sua máquina suporta e qual modalidade comercial oferece capacidade suficiente pelo orçamento disponível. Esses pontos exigem piloto, não mais uma lista de produtos.
