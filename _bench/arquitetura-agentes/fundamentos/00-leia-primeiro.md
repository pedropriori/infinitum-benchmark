# Arquitetura de uma operação de agentes de IA

**Conclusão:** recomendo um núcleo pequeno para objetivos, autorização e aceite, conectado a executores substituíveis, com conhecimento versionado e artefatos rastreáveis. Paralelismo, memória especializada e hardware entram conforme ganhos e gargalos medidos.

**Para o seu momento:** aproveitar as interfaces oficiais já disponíveis e o PC atual. Demonstrar um workflow útil de ponta a ponta antes de contratar uma pilha de serviços ou comprar GPU.

Pesquisa documental concluída em **17/10/2026**, com **78 referências selecionadas**, mapa de fontes localizadas, notas de leitura e arquitetura independente. Aprofundamento metodológico nas evidências centrais; não houve benchmark ou instalação de sistemas. Autor da síntese: Codex, a pedido de Pedro.

## Comece por aqui

| Sua pergunta | Documento |
|---|---|
| Qual desenho de sistema eu recomendo? | [08 — Arquitetura de referência](08-arquitetura-de-referencia.md) |
| Decisão fica em Markdown ou banco? Onde ficam os arquivos? | [04 — Decisões, arquivos e armazenamento](04-decisoes-arquivos-e-armazenamento.md) |
| O que cabe na sua máquina e como expandir sem gastar agora? | [07 — Hardware, eficiência e custos](07-hardware-eficiencia-e-custos.md) |
| O que escolher e o que adiar? | [12 — Matriz de escolha](12-matriz-de-escolha.md) |

## Todas as camadas

| Camada | Conteúdo | Estado |
|---|---|---|
| [01 — Método e escopo](01-metodo-e-escopo.md) | Perguntas, evidências e limites | Concluída |
| [02 — Fundamentos](02-fundamentos-e-evidencias.md) | Mecanismos, estudos e contraevidência | Concluída |
| [03 — Memória e contexto](03-memoria-e-contexto.md) | Tipos, recuperação, temporalidade e candidatos | Concluída |
| [04 — Decisões e arquivos](04-decisoes-arquivos-e-armazenamento.md) | Markdown/banco, árvore de pastas e consistência | Concluída |
| [05 — Execução](05-execucao-e-multiplos-agentes.md) | Delegação, concorrência, recuperação e runtimes | Concluída |
| [06 — Modelos e acesso](06-modelos-acesso-e-portabilidade.md) | Troca de modelo/executor, assinatura/API e fallback | Concluída |
| [07 — Hardware e custo](07-hardware-eficiencia-e-custos.md) | Seu PC, inferência, backends e economia | Concluída |
| [08 — Arquitetura](08-arquitetura-de-referencia.md) | Diagrama, responsabilidades, contratos e implantação | Concluída |
| [09 — Suas áreas](09-workflows-para-suas-areas.md) | Pesquisa, newsletter, código, copy, anúncios e métricas | Concluída |
| [10 — Avaliação](10-avaliacao-e-plano-de-evolucao.md) | Indicadores, casos de teste e piloto | Concluída |
| [11 — Comparação futura](11-roteiro-para-comparar-seu-sistema.md) | Matriz para confrontar a referência com o Infinitum | Pronta; sistema não auditado |
| [12 — Escolhas](12-matriz-de-escolha.md) | Baseline, candidatos e gatilhos de adoção | Concluída |
| [13 — Registro](13-registro-da-pesquisa.md) | Etapas, revisões e pendências | Concluída |

## Fontes e leitura crítica

- [Fundamentos e construtores](fontes/01-fundamentos.md).
- [Memória e dados](fontes/02-memoria-e-dados.md).
- [Execução, acesso e portabilidade](fontes/03-execucao-e-portabilidade.md).
- [Hardware, avaliação e relatos](fontes/04-hardware-e-avaliacao.md).
- [Leitura crítica dos trabalhos centrais](fontes/05-leitura-critica.md).
- [Complemento de busca documental](fontes/06-busca-documental.md).
- [Catálogo estruturado das fontes selecionadas](fontes/catalogo.json).
- [Referências localizadas nas buscas](fontes/fontes-localizadas.json), incluindo materiais não selecionados. Estar nessa lista não significa ter sido validado ou usado como evidência.

Os documentos contêm sínteses próprias, interpretação e limites. A preservação inclui referências e notas; não cópias integrais indiscriminadas de conteúdo de terceiros.

## Três decisões centrais

| Questão | Recomendação |
|---|---|
| Markdown ou banco? | Documentos para explicação e conhecimento; estado transacional para vigência, autorização e concorrência; uma autoridade por campo |
| Um agente ou vários? | Workflow e dependências definem a divisão; comparar com um agente forte antes de aumentar o grupo |
| Nuvem ou hardware próprio? | Usar recursos oficiais disponíveis agora; modelo local e compra dependem de qualidade e economia medidas |

## Independência e limites

O desenho externo foi construído sem inspecionar a implementação atual do Infinitum. Uma busca leve de histórico identificou pesquisas anteriores apenas para manter a comparação separada; elas não fundamentam afirmações sobre o estado atual do sistema.

Não existe levantamento literalmente completo de todas as ferramentas. A cobertura organiza famílias e representantes relevantes. Documentação comprova o que é anunciado, papers medem recortes e relatos mostram experiências. Nenhum desses níveis equivale à validação da sua operação.

Não foi escolhido um melhor modelo universal, contratada infraestrutura, instalado framework ou alterado o ecossistema. A referência e a matriz permitem decidir o que verificar primeiro.

## Próximo passo

**Abra o documento 08 e revise o diagrama principal.** Ele é a referência independente que depois será confrontada com o seu sistema.
