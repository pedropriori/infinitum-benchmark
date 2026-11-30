# mem0: biblioteca e serviço que extrai fatos curtos de conversas com um LLM e os guarda num banco vetorial para busca posterior

Repo `https://github.com/mem0ai/mem0` · commit lido `cae3d8cda894` (2026-11-27) · Apache-2.0 · Python (pacote `mem0ai` 2.2.1) e TypeScript, banco vetorial (Qdrant por padrão) e SQLite para histórico · lido em 2026-11-30.

## Veredito
Saída: **só absorver ideias**. O fluxo ADD/UPDATE/DELETE/NONE que o Eixo 2 do `executive-report.md` descreveu não existe mais no código aberto: desde a v2.0.0 (2026-04-14) a extração só adiciona, e a reconciliação (Supersede, Merge, Decay) foi para a versão hospedada paga. O que sobra no código aberto é um extrator que guarda tudo («when in doubt, extract») num banco vetorial, sem score de confiança, sem contradição e sem arquivo legível. Isso é o oposto da peça B, que quer poucos itens em markdown, revisáveis no git, com score calculado por script.

## O que faz na prática
[FATO] O código aberto recebe mensagens, chama um LLM uma vez para extrair fatos novos, gera embeddings, descarta duplicados exatos por hash MD5 e grava no banco vetorial, com uma linha de histórico por fato (`sources/mem0/mem0/memory/main.py:918-1098`). [FATO] A busca junta três sinais: similaridade vetorial, BM25 (busca por palavra) e reforço por entidade em comum (`sources/mem0/mem0/utils/scoring.py:60-140`). [FATO] Para Claude Code e Codex existem plugins com hooks que capturam a sessão e mandam para o mem0 a cada cinco trocas, mas exigem chave da Mem0 Platform (`sources/mem0/integrations/claude-code-plugin/README.md:13`, `:52`, `:124`; `sources/mem0/integrations/codex-plugin/`).

## Arquitetura
```
 conversa (mensagens) ──► Memory.add()
                             │
     ┌───────────────────────┼──────────────────────────────┐
     │ 1. embed da conversa ─► busca top-10 memórias        │  modelo de embedding (OpenAI por padrão)
     │ 2. 1 chamada LLM (ADDITIVE_EXTRACTION_PROMPT)        │  LLM (OpenAI por padrão)
     │ 3. embed em lote dos fatos novos                     │
     │ 4. hash MD5: pula duplicado exato                    │
     │ 5. insere no banco vetorial  ───────────────► Qdrant / pgvector / ... (coleção principal)
     │ 6. grava "ADD" no histórico  ───────────────► SQLite ~/.mem0/history.db (tabela history)
     │ 7. spaCy extrai entidades ───────────────────► coleção {nome}_entities (vetorial)
     │ 8. guarda as mensagens cruas ───────────────► SQLite (tabela messages)
     └──────────────────────────────────────────────────────┘
 search(query) ─► vetorial + BM25 + entidade ─► soma normalizada ─► top_k (sem LLM)
 Mem0 Platform (pago): + Dream (Supersede, Merge, Synthesis), Decay, grafo, feedback
```
[FATO] Padrões: banco `qdrant`, LLM `openai`, embedding `openai` (`sources/mem0/mem0/vector_stores/configs.py:9`, `sources/mem0/mem0/llms/configs.py:7`, `sources/mem0/mem0/embeddings/configs.py:9`). [FATO] Histórico em `~/.mem0/history.db` (`sources/mem0/mem0/configs/base.py:13`, `:42-45`). [FATO] Telemetria ligada por padrão, desliga com `MEM0_TELEMETRY=false` (`sources/mem0/mem0/memory/telemetry.py:14`).

## Como funciona

### Captura: quando grava, quem decide o que gravar, de onde vem o texto
[FATO] Grava quando a aplicação chama `add()`. Quem decide o que vira memória é um LLM com o `ADDITIVE_EXTRACTION_PROMPT`, que diz que a única operação é ADD (`sources/mem0/mem0/configs/prompts.py:468-472`). [FATO] O prompt manda extrair das mensagens do usuário e do assistente, e diz «When in doubt, extract» (`sources/mem0/mem0/configs/prompts.py:474`, `:578`). [FATO] O texto vem das mensagens novas, das últimas 10 mensagens da sessão e das 10 memórias mais parecidas já guardadas (`sources/mem0/mem0/memory/main.py:921-955`). [FATO] Com `infer=False` cada mensagem vira memória sem LLM (`sources/mem0/mem0/memory/main.py:882-916`). [FATO] No plugin do Claude Code, hooks gravam localmente e um worker manda o lote depois de cinco trocas, no PreCompact e no SessionEnd (`sources/mem0/integrations/claude-code-plugin/README.md:50-52`).

### Duplicados: como junta, atualiza ou marca contradição
[FATO] O código aberto só bloqueia duplicado exato: hash MD5 do texto contra as 10 memórias recuperadas e contra o lote atual (`sources/mem0/mem0/memory/main.py:1008-1026`). Duplicado parecido mas não idêntico entra como memória nova. [FATO] As memórias existentes ganham ids inteiros («0», «1»…) no prompt para o LLM não inventar UUID (`sources/mem0/mem0/memory/main.py:935-940`). Essa é a ideia «anti-hallucination» citada no `executive-report.md` (Eixo 2), e continua valendo. [FATO] O prompt pede `linked_memory_ids` para ligar fato novo a fato antigo (`sources/mem0/mem0/configs/prompts.py:513`), mas o código aberto não grava esse campo: o payload só leva `data`, `text_lemmatized`, `hash`, datas e `attributed_to` (`sources/mem0/mem0/memory/main.py:1031-1041`). [FATO] A documentação oficial confirma: «Single-pass ADD-only (one LLM call, no UPDATE/DELETE)» e «When information changes, the new fact is stored alongside the old one» (`sources/mem0/docs/migration/oss-v2-to-v3.mdx:16`, `:309`). [FATO] O prompt antigo com ADD/UPDATE/DELETE/NONE ainda está no arquivo, mas nenhum código o chama (`sources/mem0/mem0/configs/prompts.py:176-185`, `:406`; `grep get_update_memory_messages` só acha a definição). [FATO] Contradição só existe na Platform: o Dream marca o fato antigo como `superseded`, liga ao novo, não apaga, e `latest_only=true` filtra (`sources/mem0/docs/platform/features/dream.mdx:26`, `:60`).

### Confiança e esquecimento: score, peso, decaimento, invalidação, histórico, apagar
[FATO] Não há score de confiança por memória no código aberto. O único número é a relevância da busca. [FATO] Decay (reforço por uso, piso 0,3× e teto 1,5× no ranking) é recurso da Platform, e o código aberto rejeita o parâmetro (`sources/mem0/docs/platform/features/memory-decay.mdx:10`, `:26-36`; `sources/mem0/docs/platform/platform-vs-oss.mdx:71`). [FATO] Existe `expiration_date` por memória: depois da data a memória some da busca, mas continua no banco (`sources/mem0/mem0/memory/main.py:442-449`, `:1684`). [FATO] Histórico por memória: tabela `history` com `old_memory`, `new_memory`, `event` (ADD, UPDATE, DELETE), datas, `is_deleted`, `actor_id` e `role` (`sources/mem0/mem0/memory/storage.py:68-79`). UPDATE e DELETE entram no histórico só quando a aplicação chama `update()` ou `delete()` à mão (`sources/mem0/mem0/memory/main.py:2096`, `:2127-2139`). [FATO] `delete()` apaga o vetor de verdade e deixa só a linha de histórico (`sources/mem0/mem0/memory/main.py:2127`). [FATO] Feedback POSITIVE/NEGATIVE/VERY_NEGATIVE por memória existe só na Platform (`sources/mem0/docs/platform/platform-vs-oss.mdx:83`).

### Recuperação: como a memória volta para o agente
[FATO] `search()` não chama LLM: soma similaridade, BM25 e reforço de entidade, divide pelo máximo possível e corta abaixo de `threshold=0.1` na parte semântica (`sources/mem0/mem0/utils/scoring.py:60-140`). [FATO] No plugin do Claude Code, a primeira mensagem da sessão (com 20 caracteres ou mais) dispara uma busca e injeta até cinco memórias, e o agente pode chamar `search_memories` depois (`sources/mem0/integrations/claude-code-plugin/README.md:58-60`).

## Custo
[FATO] Código aberto: Apache-2.0, sem custo de licença (`sources/mem0/LICENSE`). [INFERÊNCIA] Por escrita: 1 chamada de LLM e 2 chamadas de embedding (conversa e fatos), mais spaCy local. Por leitura: 1 embedding, sem LLM. Infra: um banco vetorial (Qdrant local em disco serve) e SQLite. [FATO] Platform (https://mem0.ai/pricing, lido em 2026-11-30): plano Free com 10.000 adds e 1.000 buscas por mês nos primeiros 30 dias, depois 50.000 adds e 10.000 buscas com chave própria de LLM. Grafo e Dream só no plano Custom, preço sob consulta. [FATO] Os plugins de Claude Code e Codex exigem chave da Platform (`sources/mem0/integrations/claude-code-plugin/README.md:13`).

## Quando usar e quando não usar
[RECOMENDAÇÃO] Usar quando há muitos usuários finais, conversas longas e o objetivo é personalizar respostas com fatos sobre a pessoa (nome do cachorro, cidade, gosto), e ninguém precisa revisar cada memória. Não usar quando a memória é um conjunto pequeno de regras de trabalho que um humano lê, aprova e versiona, que é o caso do Infinitum.

## Para o Infinitum
- Ajuda em: [INFERÊNCIA] Três ideias pequenas. (1) Ids inteiros no prompt em vez de UUID, para a skill de poda apontar itens sem errar. (2) Hash do texto normalizado como primeira barreira de duplicado, antes do julgamento do agente. (3) Tabela de histórico com `old`/`new`/`event`, que no Behmerli o git já dá de graça.
- Atrapalha em: [INFERÊNCIA] Extração «na dúvida, extraia» gera volume. Com ~154 correções, isso enche o índice de 150 linhas rápido. Memória em vetor não é legível nem dá diff para o Pedro. A parte que resolveria contradição e esquecimento é paga e fechada.
- Dependência (formato de dados, serviço, banco, modelo, empresa) e como sair dela: [INFERÊNCIA] Banco vetorial, LLM e embedding da OpenAI por padrão (trocáveis), e Mem0 Platform para Dream, Decay e plugins. Sair é exportar `get_all()` para JSON. Como não vamos entrar, não há saída a planejar.
- Confirma ou derruba o desenho da peça B (principalmente o score): [INFERÊNCIA] Confirma em dois pontos e questiona em um. Confirma que contradição não deve apagar: o próprio mem0 passou a acumular e marcar `superseded` em vez de UPDATE/DELETE. Confirma que decaimento por tempo sem uso é um sinal aceito no mercado (Decay da Platform). Questiona o −1 por 30 dias: no mem0 o decaimento só reordena e tem piso (nunca zera), e o reforço vem do uso na busca, não de evidência nova. [ABERTO] A peça B precisa decidir se «usada no chat» conta como evidência para o score, ou se só correção e aprovação contam.

## Como testar aqui
[RECOMENDAÇÃO] Não vale testar para adoção. Se quiser ver a extração, 30 minutos e menos de US$ 0,10: em `C:\Users\kadil\AppData\Local\Temp\...\scratchpad\mem0-test`, criar venv, `pip install mem0ai`, exportar `MEM0_DIR` para dentro da pasta de rascunho e `MEM0_TELEMETRY=false`, configurar Qdrant em disco local (`path` na pasta de rascunho) e LLM barato, passar 20 correções reais do Behmerli como mensagens e contar quantas memórias saem e quantas duplicam. Nada toca `~/.claude` nem `~/.codex`, porque não se instala o plugin.

## O que copiar e o que evitar
[FATO] Licença Apache-2.0 permite copiar com aviso de licença. [RECOMENDAÇÃO] Copiar a ideia, não o código: mapeamento de ids (`sources/mem0/mem0/memory/main.py:935-940`) e o esquema da tabela `history` (`sources/mem0/mem0/memory/storage.py:68-79`) como modelo para um log de score, se o git não bastar. Evitar: «When in doubt, extract» (`sources/mem0/mem0/configs/prompts.py:578`), que contradiz «prefira poucas memórias boas». Evitar também confiar no `executive-report.md` para o mem0: a descrição ADD/UPDATE/DELETE/NONE dele está velha desde a v2.0.0.

## Fontes lidas
| Fonte | Confiança | O que tirei |
|---|---|---|
| `sources/mem0/mem0/memory/main.py` (`_add_to_vector_store`, `update`, `delete`, `_delete_memory`) | A | Pipeline ADD-only, hash, histórico, apagar |
| `sources/mem0/mem0/configs/prompts.py` | A | Prompt aditivo, prompt antigo sem uso |
| `sources/mem0/mem0/memory/storage.py` | A | Esquema da tabela `history` |
| `sources/mem0/mem0/utils/scoring.py` | A | Fusão dos três sinais de busca |
| `sources/mem0/docs/migration/oss-v2-to-v3.mdx`, `docs/changelog/sdk.mdx` | A | Fim do UPDATE/DELETE, data da v2.0.0 |
| `sources/mem0/docs/platform/features/dream.mdx`, `memory-decay.mdx`, `platform-vs-oss.mdx` | A | O que é só pago |
| `sources/mem0/integrations/claude-code-plugin/README.md`, `hooks/hooks.json` | A | Captura por hooks, exige chave Platform |
| https://mem0.ai/pricing (2026-11-30) | A | Planos e limites |
| `systems/infinitum-benchmark/_bench/ai-harness-4-eixos/executive-report.md` (Eixo 2) | C | Leitura anterior, agora desatualizada no fluxo de reconciliação |
| `archive/AUDITORIA-2026-09-10.md` §8.1 | D | Números de benchmark de fornecedor que não se reproduzem |
