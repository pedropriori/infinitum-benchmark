# Plataformas integradas: verificação focal

Verificado em 17/10/2026. Escopo: n8n, Dify, Hermes Agent e OpenClaw como componentes para vários domínios do Infinitum — engenharia, pesquisa/conhecimento, criação, ensino e operação. Nenhuma instalação, benchmark ou alteração de repositório foi feita.

## Conclusão para a comparação principal

**Não são quatro alternativas equivalentes a um mesmo sistema.** n8n concentra integrações e workflows; Dify concentra desenvolvimento e operação de aplicações de IA; Hermes concentra o agente pessoal com memória e skills; OpenClaw concentra acesso por canais/dispositivos e execução por um Gateway. Cada um pode reduzir código de integração, mas também introduz estado e operação próprios.

**Recomendação arquitetural (inferência):** manter autoridade de tarefas, decisões, autorização e aceite no Core; documentos canônicos no Behmerli; execução substituível por contrato. Entre estes candidatos, n8n é a adição mais justificável quando há várias integrações repetitivas; Dify quando o produto concreto exige muitas aplicações/workflows de IA editáveis por uma equipe; Hermes quando continuidade pessoal e aprendizagem procedural forem o gargalo comprovado; OpenClaw quando canais e dispositivos forem o requisito prioritário. Não incorporar os quatro de saída.

Esta conclusão parte da responsabilidade esperada do Core fornecida no contexto do trabalho. Não afirma que o Core já possua dispatcher, execução durável ou isolamento implementados; tais capacidades precisam da verificação local feita pela comparação principal.

## Matriz de responsabilidade e condições de vitória

| Opção | Responsabilidade útil | Trade-off para o Infinitum | Quando venceria montar tudo modularmente |
|---|---|---|---|
| n8n | Automatizar integrações, gatilhos, transformação de dados e sequências entre sistemas | Canvas acelera integração, mas lógica cresce ligada a nodes, credenciais e esquema de execução n8n; ainda é preciso contrato externo de resultado e idempotência | Muitas conexões SaaS já prontas, procedimentos recorrentes claros e necessidade real de edição visual; equipe ganha mais tempo em integrações do que gasta operando a plataforma |
| Dify | Construir/publicar aplicações de IA com workflows, prompts e ligação a conhecimento | Menos engenharia de produto inicial, porém outro backend, armazenamento e console; licença condiciona multi-tenant e frontend | Uma família de aplicativos de IA é a entrega principal, uma equipe não técnica precisa alterar fluxos e as capacidades do produto evitam construir Studio, API e operação equivalentes |
| Hermes Agent | Executor pessoal com contexto entre sessões, skills, ferramentas, subagentes e agendamento | Pode oferecer continuidade rapidamente, mas memória/skills automáticas criam outra trilha de conhecimento e política | O custo principal é repetir orientação e procedimentos em sessões; testes demonstram que skills reaproveitadas melhoram resultados em múltiplos domínios sem violar a autoridade canônica |
| OpenClaw | Gateway para agente acessível por mensagens e dispositivos | Reduz trabalho de canais, sessões e dispositivos; acrescenta um control plane operacional que precisa ser delimitado em relação ao Core | Telegram/WhatsApp/Slack/voz/dispositivos são requisito central e imediato; construir essas superfícies custaria mais do que adaptar o Gateway ao contrato do Core |

As condições acima são **inferências de adequação**, não resultados de testes nem prova de confiabilidade.

## Licença: uso interno não é o mesmo caso que oferecer plataforma

### n8n

**Fato documental:** Community self-host usa Sustainable Use License. O FAQ oficial permite uso gratuito quando só pessoas da organização criam/editam workflows; inclui rodar para clientes, cobrar pelo trabalho e permitir conexão das contas deles, desde que não alterem a lógica. Configuração por clientes externos exige licença comercial mesmo via interface própria, API, MCP ou agente. Hospedar n8n como serviço, white-label e recursos pagos também exigem licença. Fonte atualizada em 06/10/2026: [FAQ oficial](https://support.n8n.io/article/can-i-use-your-license-for-my-use-case).

**Implicação:** automação interna de várias ventures pode caber no uso permitido; um SaaS no qual o cliente monta/configura automações muda o caso. Não generalizar “SaaS proibido” nem “qualquer backend permitido”. O cenário concreto deve ser mapeado às condições do fornecedor antes de productizar.

### Dify

**Fato documental:** Apache 2.0 modificada. Permite uso comercial como backend e plataforma empresarial, mas exige licença comercial para ambiente multi-tenant sem autorização escrita; define tenant como workspace. Restringe remover/modificar marca e copyright no frontend Dify, dispensando essa condição quando o uso não envolve seu frontend. [LICENSE oficial](https://github.com/langgenius/dify/blob/main/LICENSE).

**Implicação:** múltiplos domínios em um workspace não são automaticamente múltiplos tenants. Separar clientes por workspace ou entregar frontend próprio baseado no frontend Dify pode alterar o licenciamento. A licença não fornece autorização genérica para um SaaS multi-tenant.

### Hermes e OpenClaw

**Fato documental:** ambos declaram MIT no repositório oficial: [Hermes](https://github.com/NousResearch/hermes-agent), [OpenClaw](https://github.com/openclaw/openclaw). A licença do código não cria a mesma barreira comercial dos casos acima; continua necessário preservar avisos e respeitar licenças de dependências, plugins, canais, modelos e serviços conectados.

**Limite:** não foi feita auditoria jurídica completa dos componentes transitivos nem dos termos dos provedores. Portanto MIT não significa custo zero ou licença ilimitada para dados/modelos de terceiros.

## Exportabilidade e custo de saída

| Opção | O que a evidência sustenta | Limite que importa |
|---|---|---|
| n8n | A documentação remete a export/import de workflows e credenciais por CLI para migração de banco | Exportar definição ajuda a reinstalar n8n; não converte o workflow em código portátil entre motores. Chaves, credenciais e dados operacionais precisam de backup próprio |
| Dify | DSL YAML exporta configuração, workflows, parâmetros e prompts; não exporta conteúdo de bases de conhecimento, chaves de tools ou logs/analytics | Exportar DSL não é backup completo nem migração para outro runtime. Conexões de conhecimento exportadas não incluem o acervo |
| Hermes | Skills seguem Agent Skills; sessões têm busca FTS5; fonte MIT permite inspeção/adaptação | Não foi comprovado um exportador completo e neutro de estado. Não confundir skills abertas com portabilidade integral de memória, perfil e execução |
| OpenClaw | README declara estado, memória e credenciais locais, com modelos/harnesses como plugins intercambiáveis | Localidade e código aberto reduzem dependência do fornecedor; não provam importação desse estado por outro produto nem compatibilidade sem adaptação |

Fontes: [queue mode/CLI n8n](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md), [exportação Dify](https://docs.dify.ai/en/cloud/use-dify/workspace/app-management), [Hermes](https://github.com/NousResearch/hermes-agent), [OpenClaw](https://github.com/openclaw/openclaw). A distinção entre reinstalação e migração entre motores é inferência arquitetural.

## Windows, WSL e operação

**n8n — fato:** documentação mantém instalação npm e troubleshooting Windows, mas avisa que npm será depreciado a partir de n8n 3.0. Não usar um tutorial antigo de npm global como fundação da recomendação. [Instalação oficial](https://docs.n8n.io/deploy/host-n8n/install-options/install-with-npm.md). **Inferência:** para serviço persistente, avaliar container/servidor Linux e tratar Windows como estação; WSL adiciona um ambiente a operar. Esta verificação não instalou container nem validou o host de Pedro.

**n8n — fato:** queue mode usa main, Redis, banco e workers; banco compartilhado persiste resultados; SQLite distribuído não é suportado. Multi-main e visualização de workers são Enterprise. **Inferência:** uma instância simples evita infraestrutura prematura; fila não entrega sozinha autorização de negócio, deduplicação de efeitos ou aceite. [Queue mode](https://docs.n8n.io/deploy/host-n8n/configure-n8n/scaling/enable-queue-mode.md).

**Dify — fato:** Docker Compose, Windows com WSL2; recomenda código e volumes Linux no filesystem Linux. Mínimo documentado: 2 cores e 4 GiB. O guia atual inicia sete serviços centrais, oito dependências e uma tarefa de permissões. Upgrade exige revisar envs/Compose. **Inferência:** é uma plataforma de operação materialmente maior que um executor fino; o mínimo de hardware não é dimensionamento de produção. [Deploy oficial](https://docs.dify.ai/en/self-host/deploy/quick-start/docker-compose).

**Hermes — fato:** README atual documenta Windows nativo, PowerShell e WSL2; CLI, Gateway e TUI nativos. Possui cron e backends local, Docker, SSH e ambientes remotos. **Inferência:** “WSL obrigatório” está desatualizado; custo real inclui tokens, loops, ferramentas, credenciais, supervisão, backups e validação de skills. O valor promocional de VPS no README não é orçamento do Infinitum. [Repositório oficial](https://github.com/NousResearch/hermes-agent).

**OpenClaw — fato:** Windows Hub é a opção recomendada no Windows; documentação também admite PowerShell e WSL2. WSL2 é descrito como runtime Gateway mais compatível com Linux. O guia distingue iniciar uma tarefa do Windows de verificar saúde do Gateway e detalha boot antes de login. **Inferência:** existe suporte nativo, mas continuidade após reboot, suspensão e logout exige validação específica. [Windows oficial](https://docs.openclaw.ai/platforms/windows).

**OpenClaw — fato:** Gateway concentra sessões/tools/eventos/canais; tools na sessão principal executam no host salvo configuração de sandbox. **Inferência:** adotar Gateway exige decidir explicitamente quem controla credenciais, política e efeitos externos; não basta apontar o agente para o Core e chamar a integração de segura. [Arquitetura resumida no README](https://github.com/openclaw/openclaw).

## Lacunas que realmente mudam a escolha

1. **Editar visualmente é requisito real?** Se só agentes/desenvolvedor alteram fluxos, o benefício de n8n/Dify cai; interfaces visuais não justificam duplicar estado por si mesmas.
2. **O produto é interno ou configurável por clientes?** A resposta muda o custo/licença de n8n/Dify antes de qualquer escala técnica.
3. **Há requisito imediato de canais/dispositivos?** Se sim, OpenClaw torna-se candidato forte; se não, operar seu Gateway pode não resolver o gargalo atual.
4. **Aprendizagem procedural funciona no material real?** Hermes merece comparação de execução em engenharia, pesquisa e criação, com avaliação humana do resultado; existência de memória e skills no README não prova melhoria acumulada.
5. **Qual versão será fixada?** Páginas e branches consultadas evoluem rapidamente. É necessário pin de release e teste de reinício, retomada, permissões e export/restore antes de adoção.
6. **Como termina uma execução e quem autoriza o efeito?** Definir resultado estruturado, evidência, idempotência e revisão fora do runtime evita que a adoção transforme um produto externo em nova autoridade implícita.

## Próximo teste proporcional

Escolher o gargalo dominante a partir da comparação completa e validar **um único componente candidato** atrás do mesmo contrato de tarefa/resultado, com trabalho em pelo menos dois domínios. Os cenários discriminantes são retomada após interrupção, efeito externo simulado, export/restore e qualidade do artefato com origem rastreável. Isso produz decisão de adoção sem iniciar migração do ecossistema.
