# Prompt — auditoria independente antes da estratégia

Preparado em «Preparar prompt de auditoria independente do ecossistema» (7852330a). Cole o bloco abaixo na nova sessão, ou envie a instrução curta indicada ao final. O pedido é de auditoria e diagnóstico; estratégia detalhada e implementação ficam para uma etapa posterior.

---

Quero uma auditoria independente dos diagnósticos recentes do Infinitum. Verifique se as conclusões estão corretas, se algo relevante ficou de fora e se temos evidência e conhecimento suficientes para depois elaborar estratégias e planos de otimização.

Trate os diagnósticos como hipóteses a serem confrontadas. Procure evidências que sustentem, contradigam ou reduzam a prioridade de cada achado. Não dê por implementado o que só foi especificado, nem por ausente o que você apenas não encontrou numa busca limitada.

## Começo e fontes

Siga o AGENTS.md vigente e as instruções locais. Use o brief do hook se estiver presente; se não estiver, obtenha o contexto do infinitum-core conforme o protocolo. Leia o feedback aplicável. Crie e assuma uma única task de pesquisa para esta auditoria, com checkpoint cedo e durante o trabalho. Os diagnósticos anteriores estão concluídos; não reabra nem assuma suas tasks para fazer a revisão.

Comece pelos documentos:

1. `C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/docs/diagnostico-segundo-cerebro-2026-10-12.md`
2. `C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/docs/diagnostico-ecossistema-core-2026-10-13.md`

Consulte sob demanda:

- `C:/Users/kadil/Documents/Projects/Infinitum/Behmerli/COMO-FUNCIONA.md` e os capítulos de `System/manual/` no mesmo vault.
- `C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/docs/ARQUITETURA-control-plane.md` e as pesquisas/specs apontadas pelos diagnósticos.
- Código, configuração, testes, consumidores e registros vivos do Core. Verifique status, origem e data dos documentos: pesquisa antiga e spec não são prova do estado atual.

O usuário autoriza leitura dos demais projetos/repos quando necessária para auditar o ecossistema, respeitando privacidade e fronteiras. Use ponteiros e amostras pertinentes; não faça ingestão indiscriminada de todo o acervo ou histórico. Não acesse WSL/Aurax. Se Aurax for relevante, use seus registros de escopo já disponíveis e declare o limite.

## 1. Revalidar os achados

Para cada achado dos dois diagnósticos, registre:

| Achado original | Confirmado, parcial, refutado ou não verificado | Evidência atual e escopo | Contraevidência | Impacto no uso | Consequência para a prioridade |
|---|---|---|---|---|---|

Diferencie bug, divergência de contrato, dívida de usabilidade, risco não medido, limitação deliberada e possibilidade futura. Registre qual método encontrou a evidência: inspeção, teste, execução, registro histórico ou relato humano. Prove um cenário quando isso for proporcional; explique o que a evidência não prova.

Uma mudança posterior ao diagnóstico é evolução do sistema, não necessariamente erro da análise original. Registre a diferença temporal. Não altere registros, código ou documentos originais para fazê-los concordar com sua avaliação.

## 2. Procurar omissões

Investigue, de forma proporcional ao risco, as seguintes dimensões:

- Objetivos do ecossistema, destinatários das entregas, prioridades e capacidade real de conduzir frentes simultâneas. Não confunda quantidade de backlog com trabalho simultâneo.
- Fronteiras de autoridade e de dados entre Core, Behmerli, Atlas, Echo, Prism, Identity, executores e ventures. Investigue duplicação de regras, atalhos e acoplamentos.
- Jornadas completas: captura → preservação → consulta → aplicação; demanda → trabalho → execução → revisão → aceite → uso; experiência → correção → procedimento → verificação. Identifique onde a passagem depende de memória informal ou intervenção.
- Contexto entre projetos: dependências, frentes de marca/produto/código, instruções efetivamente recebidas e risco de omitir o que fica em outra casa.
- Distribuição e compatibilidade entre repos, máquinas e clientes; origem das cópias, versões, consumidores e diferença entre código existente, integração local e versão em uso.
- Confiabilidade: evidência, concorrência, cancelamento, tentativas, efeitos duplicados, indisponibilidade de dependências, retomada e recuperação. Distingua requisitos do uso assistido dos requisitos de execução persistente.
- Acesso e autorização: quem pode executar cada efeito, escopo de credenciais, dados sensíveis e separação de contas, quando pertinente. Inspecione mecanismos sem expor segredos; não considere um texto de aprovação equivalente a autenticação em qualquer fronteira.
- Experiência humana e de agentes: descoberta, operação sem LLM para tarefas previsíveis, erros, observabilidade, interrupções e custo administrativo.
- Qualidade do conhecimento: fidelidade/proveniência, contradições, obsolescência, cobertura de recuperação, utilidade e feedback que realmente muda comportamento.
- Custo e valor: cobertura de telemetria, tempo humano, manutenção, retrabalho, adoção e resultado utilizado. Para escolhas comerciais, identifique quais dados econômicos seriam necessários; não invente receita, margem ou ROI.

Mostre também o que funciona e deve ser preservado. Busque contraexemplos: jornadas já fechadas, capacidades já adotadas ou escolhas simples que tornam uma proposta maior desnecessária. Reavaliar uma recomendação é parte da auditoria.

## 3. Verificar se sabemos o suficiente para decidir

“Informação suficiente” significa conseguir comparar alternativas para uma escolha concreta, com incerteza proporcional ao custo de errar. Não significa conhecer todo o ecossistema.

Monte esta matriz:

| Escolha estratégica possível | O que já sabemos | Lacuna relevante | A lacuna pode mudar a escolha? | Menor verificação necessária | Suficiente para planejar? |
|---|---|---|---|---|---|

Inclua pelo menos: jornada prioritária, redução de atrito, confiabilidade/evidência, integração/distribuição e próximo grau de autonomia. Separe o que depende de pesquisa técnica, de observação de uso, de métrica, de decisão humana e de acesso indisponível. Diferencie conhecimento de como fazer de evidência de que funciona aqui.

Se uma recomendação depender de técnica ou ferramenta ainda não dominada, pesquise fontes primárias atuais e compare com o baseline real. Não acumule catálogo de ferramentas. Uma alternativa só merece aprofundamento se puder melhorar uma decisão ou resolver uma lacuna identificada.

Agrupe a informação em três níveis: suficiente para uma melhoria reversível; suficiente para planejar um piloto; suficiente para decidir mudança estrutural. Não use a mesma exigência para corrigir um template e adotar um runtime.

## 4. Entregar um veredito utilizável

Salve o relatório em Markdown em `docs/` do Core, com data, e registre a evidência na task. Inclua:

1. Síntese do que foi confirmado, corrigido e acrescentado.
2. Mapa visual das responsabilidades e das passagens críticas, indicando implementado, proposto e não verificado.
3. Matriz de revalidação e evidências com arquivo/linha, referência ou teste.
4. Problemas priorizados por impacto, recorrência, confiança da evidência, custo de atraso e dependências. Explique causas e sintomas separadamente; não atribua números arbitrários para aparentar precisão.
5. Matriz de suficiência e lista curta das lacunas que realmente bloqueiam uma escolha.
6. Veredito: podemos elaborar a estratégia agora; podemos planejar apenas algumas frentes; ou precisamos primeiro de verificações específicas. Justifique por frente.
7. Um próximo passo pequeno que produza progresso ou informação útil.
8. Rastreio para tasks existentes; registre `sem ação: motivo` para recomendações ainda não aceitas, evitando duplicar backlog.

Use [FATO], [INFERÊNCIA], [RECOMENDAÇÃO] e [ABERTO]. Toda task/decisão citada aparece com nome e ID. Na resposta, comece pela conclusão e aponte o relatório.

## Limites e parada

Este pedido autoriza a auditoria e seu relatório, não implementação, migration, instalação, publicação, agendamento, custo recorrente, mudança de decisão ou reclassificação do portfólio. Use checks sem efeitos e proporcionais; antes de executar um script, confira se ele altera estado. Não rode o drift-check como se fosse apenas leitura.

Quando um teste exigir ação fora do escopo, descreva o teste e deixe o ponto não verificado; continue o restante. Se faltar contexto humano crítico, faça uma única rodada curta de perguntas e prossiga nas partes independentes.

Pare quando os achados estiverem classificados e cada lacuna relevante tiver seu impacto na escolha explicitado. Não busque certeza total, não repita checks já suficientes e não transforme a auditoria numa nova expansão do sistema. Prefiro um diagnóstico que nos permita escolher e executar com segurança a uma pesquisa sem fim.

---

## Instrução curta para enviar à nova sessão

Leia e execute o prompt em `C:/Users/kadil/Documents/Projects/Infinitum/systems/infinitum-core/docs/prompt-auditoria-ecossistema-2026-10-13.md`. Quero a auditoria independente e o veredito de suficiência de informação antes de elaborarmos estratégias e planos de otimização. Entregue o relatório em Markdown; não implemente mudanças.
