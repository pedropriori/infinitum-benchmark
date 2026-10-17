# Trocar modelos sem perder o trabalho

## Recomendação

Separar duas interfaces: **modelo**, que recebe contexto e produz mensagens/chamadas; e **executor**, que controla ferramentas, ambiente, sessão e retomada. Usar contratos próprios para tarefas e artefatos, com adaptadores finos para cada provedor.

Um nome de modelo configurável facilita trocar inferência. Não transfere automaticamente estado privado, resultados de ferramentas, comportamento de compactação ou garantias de um harness.

## Quatro formas de substituição

| Troca | O que muda | O que preservar | Dificuldade |
|---|---|---|---|
| Modelo no mesmo provedor | Capacidade, preço e latência | Mensagens compatíveis e referências | Baixa a média |
| Provedor | API, ferramentas e semântica | Histórico normalizado e contratos | Média |
| Harness | Loop, permissões e checkpoints | Tarefa, workspace e artefatos | Alta |
| Serviço gerenciado completo | Sessão, ambiente e armazenamento do fornecedor | Exportação, IDs e fontes canônicas externas | Alta e dependente do fornecedor |

## Opções de integração

| Opção | Vantagem | Trade-off | Uso recomendado |
|---|---|---|---|
| SDK nativo do provedor | Acesso mais direto às capacidades | Mais código de adaptação | Quando o recurso específico importa |
| Abstração na aplicação, como AI SDK | API comum e menor trabalho no cliente | Ainda exige verificar capacidades de cada modelo | Aplicação pequena/média multivendor |
| Gateway como LiteLLM | Rotas, fallbacks e centralização operacional | Mais um serviço e fronteira de falha | Vários consumidores ou necessidade de controle comum |
| Plataforma de nuvem com vários modelos | Contratação e operação concentradas | Catálogo, região e semântica próprios | Quando já há exigência empresarial nessa nuvem |
| Harness oficial como serviço de execução | Reuso de uma execução já desenvolvida | Menor uniformidade entre executores | Código e trabalho com ferramentas |
| Servidor local compatível | Controle do modelo e dos dados locais | Qualidade, hardware e compatibilidade sob sua responsabilidade | Tarefas delimitadas com benefício demonstrado |

O AI SDK documenta uma interface comum entre providers. O LiteLLM documenta roteamento entre deployments e grupos, cooldowns e fallbacks. Essas superfícies reduzem integração; não certificam equivalência de resultados. [AI SDK](https://ai-sdk.dev/docs/foundations/providers-and-models), [LiteLLM](https://docs.litellm.ai/docs/routing) — F40–F41.

## Registro de capacidades

Exemplo de contrato próprio, não configuração copiada de fornecedor:

```yaml
profile: reasoning-primary
provider: provider-a
model_id: explicit-version-or-observed-alias
capabilities:
  tool_calls: true
  structured_output: true
  image_input: true
  resumable_provider_state: false
constraints:
  max_context_tokens: measured-or-documented
  data_scope: approved-projects
  allowed_fallback_profiles: [reasoning-secondary]
evaluation_suite: business-work-v1
```

Registrar também timeout, preço consultado e data, região, políticas de dados, tokenizer quando disponível e versão do adaptador. Se um alias é mutável, registrar o identificador observado; não prometer reprodução exata do comportamento.

## Roteamento por papel

O modelo de maior capacidade deve estabelecer o baseline nas etapas difíceis. Modelos menores entram depois para tarefas em que mantêm o nível mínimo de qualidade.

| Trabalho | Seleção inicial | Evidência necessária para baratear |
|---|---|---|
| Extração de campos e classificação | Modelo econômico ou código quando possível | Precisão em casos ambíguos e erros de formato |
| Busca e captura | Ferramentas determinísticas + agente conforme a necessidade | Fontes completas e rastreáveis |
| Estratégia e síntese | Modelo forte | Rubrica e comparação cega |
| Código | Modelo/harness forte em ferramentas | Verificação funcional e revisão |
| Copy e roteiro | Modelo com bom resultado no estilo e no público | Qualidade editorial e teste posterior no mercado |
| Cálculo de métricas | SQL/código para números; modelo para interpretação | Reconciliação com a fonte e distinção de causalidade |
| Revisão | Verificadores mecânicos e julgamento separado | Capacidade de detectar erros reais e discordar |

Não há vencedor universal demonstrado para todos esses trabalhos. Um ranking de benchmark externo é filtro de candidatos, não escolha final da sua operação.

## Protocolo de troca durante uma tarefa

1. Interromper em uma fronteira de etapa com estado conhecido.
2. Persistir o que já foi concluído, os artefatos, fontes e efeitos externos.
3. Exportar mensagens portáveis: instruções autorizadas, fatos, chamadas/resultados necessários e referências.
4. Criar um pacote de retomada com objetivo, restrições, decisões vigentes, verificação feita e pendências.
5. Revalidar ferramentas e permissões no novo executor.
6. Registrar nova tentativa e executar um teste de compatibilidade antes de prosseguir.

Não depender de transferir chain-of-thought privado, tokens de raciocínio criptografados, IDs de sessão proprietários ou KV cache entre modelos. A portabilidade deve depender de estado explícito e artefatos legíveis.

## Fallback não é rollback

Se uma resposta falhou antes de produzir efeito, tentar outro deployment pode ser simples. Se um agente publicou algo e depois perdeu a conexão, trocar modelo e repetir tudo pode duplicar a publicação. A camada de tarefas precisa reconciliar o efeito antes de retomar.

Fallback para modelo menos capaz só é válido se ele ainda atender aos requisitos da etapa. Caso contrário, o estado correto é aguardar, reduzir escopo com decisão explícita ou escalar; não degradar silenciosamente.

## Assinaturas e APIs no seu momento atual

Você informou orçamento concentrado em algumas assinaturas. A recomendação inicial é usar as interfaces oficiais já disponíveis para executar trabalhos assistidos, com entrega em arquivos e estado portátil. Não assumir uso ilimitado nem transformar créditos de uma superfície em saldo de outra.

A documentação do Codex distingue login ChatGPT para acesso por assinatura e chave de API para cobrança por uso. O guia recomenda chave de API para workflows programáticos como CI/CD. [Authentication](https://learn.chatgpt.com/docs/auth) — F54.

A OpenAI também documenta **Sign in with ChatGPT** para requisições elegíveis usando o plano, com registro, escopos, consentimento e restrições de acesso para parceiros/clientes. É uma possibilidade oficial a avaliar; não foi confirmada elegibilidade da sua aplicação ou conta nesta pesquisa. [Quickstart](https://developers.openai.com/siwc/quickstart) — F56.

O Claude Agent SDK exige atenção à forma de autenticação: a documentação não permite que terceiros ofereçam login ou limites de claude.ai em seus produtos sem aprovação prévia. Uma assinatura individual não autoriza genericamente qualquer produto construído com o SDK. [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) — F34.

**Decisão para agora:** estruturar tarefas, arquivos e aceites sem exigir contratação adicional. Quando houver orçamento para automação contínua, selecionar a modalidade oficial de acesso apropriada e estabelecer limite de gasto. Não construir o plano financeiro sobre reaproveitamento informal de tokens de login.

## Testes mínimos de portabilidade

- Modelo B recebe uma tarefa iniciada no A e identifica corretamente o que falta.
- Uma chamada de ferramenta com erro permanece identificada como erro.
- Imagem, citação e saída estruturada mantêm a semântica necessária.
- Uma decisão substituída não reaparece como vigente após o resumo.
- Um retry não refaz efeito externo já confirmado.
- O custo e a cobertura de telemetria da nova tentativa ficam identificados.

## Como evitar aprisionamento sem virar projeto de plataforma

Preservar as fronteiras de tarefa, artefato, memória e efeito desde o começo. Não criar uma API genérica para cada recurso possível dos modelos. Manter um núcleo comum e permitir capacidades específicas declaradas. Portabilidade significa poder substituir com trabalho controlado, não fingir que todos os modelos são idênticos.
