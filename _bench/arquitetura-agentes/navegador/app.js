/* Interface derivada. As conclusões e as tabelas vêm do acervo, sem consultas operacionais. */
(() => {
  'use strict';
  const corpus = window.RESEARCH;
  const main = document.querySelector('main');
  const comparison = 'comparacao/comparacao-arquitetura-agentes.md';
  const foundation = 'fundamentos/08-arquitetura-de-referencia.md';
  const audit = 'contexto-infinitum/auditoria-independente-ecossistema-2026-10-13.md';
  const byId = new Map(corpus.docs.map(doc => [doc.id, doc]));
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const inline = value => esc(value).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`(.+?)`/g, '<code>$1</code>');
  const icons = {
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z"/>',
    network: '<rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="16" width="8" height="6" rx="1"/><rect x="14" y="16" width="8" height="6" rx="1"/><path d="M12 8v4H6v4m6-4h6v4"/>',
    columns: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18M3 9h18"/>',
    steps: '<path d="M3 20h6v-6h6V8h6V3M3 4h7m-4 0v7"/>',
    book: '<path d="M12 5v16m0-16C9 2 4 3 2 4v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-2-10 1Z"/>',
    search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    bookmark: '<path d="M6 3h12v19l-6-4-6 4V3Z"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    file: '<path d="M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8m-8 4h8"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icons[name] || icons.file}</svg>`;
  const docLink = (id, title, section = '', className = '') => `<a class="${className}" href="#/doc/${encodeURIComponent(id)}${section ? '?s=' + encodeURIComponent(section) : ''}">${esc(title)}${icon('arrow')}</a>`;
  function storageRead(key, fallback) { try { return JSON.parse(localStorage.getItem('agentes:' + key)) ?? fallback; } catch { return fallback; } }
  function storageWrite(key, value) { try { localStorage.setItem('agentes:' + key, JSON.stringify(value)); } catch { notify('A preferência vale nesta visita; o navegador não permitiu salvá-la.'); } }
  let saved = storageRead('saved', []);
  if (!Array.isArray(saved)) saved = [];
  let currentDoc = null;
  let saveTimer;
  let mermaidPromise;
  let libraryQuery = '';
  let libraryCollection = 'all';
  let libraryLimit = 8;
  const collectionNames = { guia: 'Guia de entrada', comparacao: 'Comparação e evidências', fundamentos: 'Fundamentos e fontes', 'contexto-infinitum': 'Diagnósticos e propostas', historico: 'Histórico e exemplos', 'acervo.json': 'Inventário técnico' };
  const layerData = [
    { id: 'controle', name: 'Core', role: 'Trabalho e governança', group: 'control', short: 'Projetos, tarefas, dependências, decisões e restrições.', meaning: 'É o quadro de trabalho compartilhado. Mantém o significado da tarefa e quem pode decidir o quê, mesmo que o executor ou o modelo mude.', now: 'Aproveitar a base de tarefas, sessões e decisões.', gap: 'O estudo aponta que tentativa, resultado versionado e aceite precisam de contrato verificável. Um status done não demonstra qualidade.', next: 'Definir uma entrega com critério de aceite e ligar o resultado à tarefa.', source: comparison, section: '8-o-que-aproveitar-adaptar-ou-substituir-aqui', tools: 'Core / MCP', status: 'Base a aproveitar' },
    { id: 'conhecimento', name: 'Behmerli + skills', role: 'Conhecimento e método', group: 'context', short: 'Fontes, procedimentos, preferências e exemplos.', meaning: 'Behmerli preserva o conhecimento; uma skill explica como executar um tipo de trabalho. O executor consulta o que é pertinente em vez de receber o acervo inteiro.', now: 'Preservar arquivos versionados e skills existentes.', gap: 'Ter a fonte salva não garante que o agente a encontre, selecione ou aplique corretamente.', next: 'Registrar quais fontes e qual procedimento entraram numa entrega.', source: 'fundamentos/03-memoria-e-contexto.md', tools: 'Behmerli / Git / skills', status: 'Base a aproveitar' },
    { id: 'contexto', name: 'Contexto por etapa', role: 'Seleção de informação', group: 'context', short: 'Pedido, restrições, fontes e revisão pertinentes.', meaning: 'É a bancada de trabalho preparada para uma etapa. Reúne só as entradas necessárias, com origem e revisão, para o agente não depender de todo o histórico do chat.', now: 'Pacote de contexto pequeno, rastreável e leitura sob demanda.', gap: 'Busca documental, memória de experiências e janela de contexto resolvem problemas diferentes.', next: 'Testar se outra sessão consegue continuar só com o pacote e o artefato.', source: comparison, section: '4-contexto-busca-e-memória', tools: 'Busca derivada; Hindsight é candidato condicional', status: 'Conexão a demonstrar' },
    { id: 'coordenacao', name: 'Coordenação', role: 'Ordenar e distribuir', group: 'execution', short: 'Dependências, despacho, concorrência e interrupções.', meaning: 'Escolhe a próxima etapa elegível e acompanha sua execução. Coordenar vários projetos exige enxergar dependências e limitar trabalho simultâneo; criar mais agentes, sozinho, não faz isso.', now: 'Sequência explícita e despacho assistido.', gap: 'Dispatcher, retomada automática e cancelamento global não foram demonstrados nas superfícies examinadas pelo estudo.', next: 'Descrever um fluxo delimitado com entradas, saídas, falhas e ponto de revisão.', source: comparison, section: '3-execução-orquestração-e-recuperação', tools: 'Mastra / LangGraph; DBOS / Temporal para necessidades distintas', status: 'Avanço condicional' },
    { id: 'executor', name: 'Agente executor', role: 'Executar a etapa', group: 'execution', short: 'Modelo + instruções + acesso a ferramentas.', meaning: 'É quem faz o trabalho dentro de uma harness. Um subagente recebe uma parte delimitada e devolve resultado ao responsável pela integração. Especialidade depende de método, contexto e avaliação.', now: 'Executor oficial disponível; comparação equivalente entre Codex e Claude.', gap: 'Mais paralelismo pode aumentar custo e integração. A superioridade por domínio ainda precisa ser medida no seu trabalho.', next: 'Comparar entregas sobre as mesmas entradas, registrando correções e tempo de revisão.', source: comparison, section: '31-harness-de-execução-comparação-direta', tools: 'Codex / Claude; OpenHands se sandbox multivendor for requisito', status: 'Comparar no uso' },
    { id: 'ferramentas', name: 'Tools e ambiente', role: 'Agir sobre o mundo', group: 'execution', short: 'Arquivos, APIs, browser, código e integrações.', meaning: 'Uma tool realiza uma operação concreta. As permissões e a autorização precisam existir na ferramenta e no ambiente; delegar a um subagente não deve ampliar o poder dele.', now: 'Aproveitar ferramentas e pipelines de domínio existentes.', gap: 'Worktree separa arquivos de checkout, mas não credenciais, banco ou efeitos remotos. Repetir uma ação sem confirmação pode duplicar o efeito.', next: 'Isolar a escrita e simular uma ação que perde confirmação antes de automatizá-la.', source: foundation, section: 'ferramentas-e-interoperabilidade', tools: 'MCP / Prism / Mantic / integrações existentes', status: 'Limites a verificar' },
    { id: 'entrega', name: 'Artefato + evidência', role: 'Identificar o resultado', group: 'quality', short: 'Versão, fontes, produtor, checks e limites.', meaning: 'É o que outra pessoa ou agente consegue abrir e avaliar. Um manifesto liga entrada, tentativa e arquivos produzidos à versão exata que foi revisada.', now: 'Documentos em Git/Behmerli e bytes conforme política Drive/R2.', gap: 'Um caminho ou hash ajuda a identificar o artefato; não demonstra que o conteúdo serve.', next: 'Produzir uma entrega com versão identificável, verificações e limitações.', source: comparison, section: '9-caminho-de-implementação', tools: 'Git / manifestos / Drive / R2', status: 'Primeiro ensaio' },
    { id: 'revisao', name: 'Revisão + aceite', role: 'Julgar e encerrar', group: 'quality', short: 'Critérios por domínio, correções e uso real.', meaning: 'Checks objetivos verificam o que é mensurável. Revisão avalia a qualidade daquela versão. O aceite confirma se a entrega cumpre a intenção; outro agente concordar não substitui essa verificação.', now: 'Critérios de resultado, revisão separada e aceite explícito.', gap: 'Qualidade de código, copy, pesquisa e análise exige réguas diferentes. O acervo não demonstra qual combinação vence em todos os casos.', next: 'Registrar correções, esforço humano e se o resultado foi realmente utilizado.', source: comparison, section: '7-qualidade-falhas-concorrência-e-máquina', tools: 'Checks / rubricas / revisão / telemetria com cobertura', status: 'Condição de qualidade' }
  ];
  const heading = (title, description) => `<div class="page-heading"><h1>${title}</h1><p>${description}</p></div>`;
  function notify(text) { const el = document.querySelector('#notice'); el.textContent = text; el.hidden = false; clearTimeout(el.timer); el.timer = setTimeout(() => { el.hidden = true; }, 5000); }
  function wireIcons() { document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); }); }
  function home() {
    const last = storageRead('last', null);
    main.innerHTML = heading('Como coordenar trabalho<br>com autonomia e qualidade.', 'Um mapa para compreender o sistema, comparar as peças e identificar qual avanço merece um teste.') + `
      <section class="opening" aria-label="Direção do estudo"><div><h2>Aproveitar a base.<br>Conectar a execução.<br>Verificar a entrega.</h2><p class="editorial-meta">Síntese da pesquisa de 17/10/2026</p><p>O estudo recomenda manter Core e Behmerli, reutilizar executores e acrescentar coordenação ou memória quando uma necessidade real justificar.</p><a class="primary" href="#/mapa">Explorar o sistema ${icon('arrow')}</a></div><div class="mini-system"><div>Core <span>define o trabalho</span></div><span class="flow-line" aria-hidden="true"></span><div>Contexto + skills <span>preparam a etapa</span></div><span class="flow-line" aria-hidden="true"></span><div>Agente + tools <span>produzem o artefato</span></div><span class="flow-line" aria-hidden="true"></span><div>Revisão + aceite <span>confirmam a entrega</span></div></div></section>
      <section class="start-options" aria-label="Entradas de exploração"><a href="#/escolhas"><span>${icon('columns')}</span><div><h2>O que aproveitar, conectar ou testar?</h2><p>Escolhas por capacidade, alternativas e justificativas da pesquisa.</p></div>${icon('arrow')}</a><a href="#/autonomia"><span>${icon('steps')}</span><div><h2>O que falta para delegar com confiança?</h2><p>Autonomia, concorrência, retomada e critérios de qualidade.</p></div>${icon('arrow')}</a><a href="#/biblioteca"><span>${icon('book')}</span><div><h2>Aprofundar uma dúvida</h2><p>${corpus.docs.length} documentos e registros, busca integral e fontes preservadas.</p></div>${icon('arrow')}</a></section>
      <section class="reading-note"><h2>Como interpretar este mapa</h2><p>É uma leitura da pesquisa existente. As propostas continuam propostas; os relatos de implementação mantêm o corte temporal dos documentos. Esta tela não mede o ambiente atual nem muda o seu sistema.</p>${docLink(comparison, 'Abrir comparação principal')}${docLink(audit, 'Conferir a auditoria de 13/10')}</section>
      ${last && byId.has(last) ? `<section class="resume"><h2>Retomar leitura</h2>${docLink(last, byId.get(last).title)}</section>` : ''}`;
  }
  function layerButton(id) { const layer = layerData.find(item => item.id === id); return `<button class="map-node ${layer.group}" type="button" data-layer="${id}" aria-pressed="false"><strong>${layer.name}</strong><span>${layer.role}</span></button>`; }
  function mapPage() {
    main.innerHTML = heading('Cada peça tem uma responsabilidade.', 'Selecione uma parte para entender o papel, a lacuna apontada pelo estudo e o menor próximo ensaio.') + `
      <div class="map-layout"><section class="architecture" aria-label="Mapa interativo da arquitetura proposta"><div class="map-caption"><span class="badge">Composição proposta</span><span>Camadas, sem exigir um serviço por caixa</span></div>
        <div class="map-human">Pedro define objetivos e decide o irreversível</div><div class="down-arrow" aria-hidden="true">↓</div>
        <div class="map-single">${layerButton('controle')}</div><div class="down-arrow" aria-hidden="true">↓</div>
        <div class="map-pair">${layerButton('conhecimento')}<span aria-hidden="true">→</span>${layerButton('contexto')}</div><div class="down-arrow" aria-hidden="true">↓</div>
        <div class="map-single">${layerButton('coordenacao')}</div><div class="down-arrow" aria-hidden="true">↓</div>
        <div class="map-pair">${layerButton('executor')}<span aria-hidden="true">↔</span>${layerButton('ferramentas')}</div><div class="down-arrow" aria-hidden="true">↓</div>
        <div class="map-pair">${layerButton('entrega')}<span aria-hidden="true">→</span>${layerButton('revisao')}</div>
        <p class="feedback-loop">O resultado revisado volta ao Core; o aprendizado curado informa o próximo trabalho.</p>
      </section><section class="layer-detail" id="layer-detail" tabindex="-1" aria-label="Explicação da camada" aria-live="polite"></section></div>
      <section class="glossary"><h2>Agente, subagente, skill e tool</h2><p>Não são quatro nomes para a mesma coisa. Esta distinção editorial organiza as responsabilidades descritas no estudo.</p><dl><div><dt>Agente</dt><dd>Conduz uma tarefa com modelo, instruções, contexto e ferramentas.</dd></div><div><dt>Subagente</dt><dd>Recebe uma parte delimitada. Devolve evidência ao agente responsável por integrar.</dd></div><div><dt>Skill</dt><dd>Procedimento reutilizável: método, critérios, exemplos e recursos de um tipo de trabalho.</dd></div><div><dt>Tool</dt><dd>Operação disponível: consultar, editar, calcular ou agir numa integração autorizada.</dd></div></dl>${docLink('fundamentos/05-execucao-e-multiplos-agentes.md', 'Aprofundar execução e múltiplos agentes')}</section>
      <section class="reading-note"><h2>Vários projetos compartilham o método, preservando o escopo.</h2><p>O Core registra projetos, tarefas e dependências. Cada execução recebe o contexto e a região de escrita da sua tarefa. O coordenador respeita dependências e capacidade; o revisor avalia o artefato certo. O estudo não demonstra um dispatcher geral já operacional.</p>${docLink(foundation, 'Ver responsabilidades e contratos')}</section>`;
    main.querySelectorAll('[data-layer]').forEach(button => button.addEventListener('click', () => { selectLayer(button.dataset.layer); if (window.matchMedia('(max-width: 680px)').matches) { const detail = document.querySelector('#layer-detail'); detail.focus({ preventScroll: true }); detail.scrollIntoView({ block: 'start' }); } }));
    selectLayer('controle');
  }
  function selectLayer(id) {
    const layer = layerData.find(item => item.id === id);
    main.querySelectorAll('[data-layer]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layer === id)));
    document.querySelector('#layer-detail').innerHTML = `<h2>${layer.name}</h2><p class="editorial-meta">${esc(layer.status)} · direção do estudo</p><p class="layer-lead">${layer.meaning}</p><dl class="layer-notes"><div><dt>Direção do estudo</dt><dd>${layer.now}</dd></div><div><dt>Lacuna ou limite</dt><dd>${layer.gap}</dd></div><div><dt>Menor ensaio proposto</dt><dd>${layer.next}</dd></div></dl><p class="tools-line">${esc(layer.tools)}</p>${docLink(layer.source, 'Ler a evidência e os limites', layer.section)}<a class="text-link" href="#/escolhas">Comparar alternativas ${icon('arrow')}</a>`;
  }
  function choices() {
    main.innerHTML = heading('Escolher por capacidade.', 'Tabelas extraídas da comparação de 17/10. “Agora” representa recomendação do estudo, não ferramenta instalada ou adoção aprovada.') + `
      <div class="comparison-controls"><label for="comparison-select">O que você quer comparar?</label><select id="comparison-select"></select></div><section id="comparison-table"></section>
      <section class="decision-principle"><h2>A régua é a entrega aceita.</h2><p>Qualidade, contexto e retomada, falhas e efeitos, integração, dinheiro e atenção humana, manutenção e saída. Uma média de scores não compensa um requisito bloqueador.</p>${docLink(comparison, 'Ler como a pesquisa priorizou', 'como-priorizei')}</section>
      <div class="two-columns"><section><h2>Se a dor é contexto</h2><p>Identifique se a falha é encontrar documentos, selecionar entradas ou recuperar experiência. O estudo condiciona memória especializada a esse diagnóstico.</p>${docLink(comparison, 'Comparar busca e memória', '4-contexto-busca-e-memória')}</section><section><h2>Se a dor é continuidade</h2><p>Defina a interrupção que precisa sobreviver e o efeito que não pode repetir. Persistência do workflow e estado de negócio têm responsabilidades distintas.</p>${docLink(comparison, 'Comparar mecanismos de retomada', '33-persistência-técnica-dbos-temporal-ou-a-do-framework')}</section></div>`;
    const select = document.querySelector('#comparison-select');
    const options = corpus.tables.map((table, index) => ({ table, index })).filter(({ table }) => !/^2\./.test(table.title));
    select.innerHTML = options.map(({ table, index }) => `<option value="${index}">${esc(table.title.replace(/^\d+(?:\.\d+)?\.?\s*/, ''))}</option>`).join('');
    const render = () => {
      const table = corpus.tables[Number(select.value)];
      document.querySelector('#comparison-table').innerHTML = `<div class="comparison-heading"><h2>${esc(table.title)}</h2>${docLink(comparison, 'Abrir seção na fonte', table.section)}</div><p class="scroll-help">${icon('columns')}Deslize a tabela para comparar as colunas. A capacidade permanece fixa.</p><div class="table-scroll comparison" role="region" tabindex="0" aria-label="Tabela comparativa; role horizontalmente para ver todas as colunas"><table><thead><tr>${table.header.map(cell => `<th scope="col">${inline(cell)}</th>`).join('')}</tr></thead><tbody>${table.rows.map(row => `<tr>${row.map((cell, index) => `<${index ? 'td' : 'th scope="row"'}>${inline(cell)}</${index ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</tbody></table></div><p class="source-caption">Fonte: comparação de arquitetura de agentes · 17/10/2026. Preços, acesso e modelos conservam a data do documento.</p>`;
    };
    select.addEventListener('change', render); render();
  }
  function autonomy() {
    const stages = [
      ['Entrega assistida', 'O cliente atual conduz uma tarefa; o humano acompanha e aceita a saída.', 'Pacote de entrada, artefato identificável, checks e critérios de aceite.', 'Aproveita o ponto de partida descrito no estudo.'],
      ['Delegação delimitada', 'Partes independentes podem ir a subagentes, com responsável pela integração.', 'Região de escrita, contrato de retorno, limites e revisão das contribuições.', 'Próximo ensaio possível; paralelismo não prova autonomia.'],
      ['Fluxo automático limitado', 'Uma rotina elegível inicia, executa e encaminha o resultado para revisão.', 'Despacho, cancelamento, orçamento e ensaio de falha sem efeito duplicado.', 'Proposta condicional a uma rotina que justifique a automação.'],
      ['Execução persistente', 'O trabalho se recupera após interrupção e mantém rastreio da tentativa.', 'Persistência técnica, reconciliação de efeitos, proteção contra retorno antigo e disponibilidade.', 'Não demonstrada como capacidade geral nas superfícies auditadas.']
    ];
    main.innerHTML = heading('Autonomia precisa carregar qualidade.', 'Uma progressão de capacidades proposta nesta interface para ler o estudo. Não é um score de maturidade nem uma medição do seu sistema.') + `
      <section class="autonomy-stages">${stages.map((stage, index) => `<details ${index === 0 ? 'open' : ''}><summary><span class="stage-count">${index + 1}</span><span><strong>${stage[0]}</strong><span>${stage[1]}</span></span>${icon('arrow')}</summary><div class="stage-body"><h3>O que precisa ser demonstrado</h3><p>${stage[2]}</p><p class="muted">${stage[3]}</p></div></details>`).join('')}</section>
      <section class="quality-section"><h2>O que muda conforme a entrega</h2><p>O fluxo pode ser comum; a régua de qualidade depende do domínio.</p><div class="table-scroll" role="region" tabindex="0" aria-label="Qualidade por domínio"><table><thead><tr><th>Entrega</th><th>Verificação objetiva</th><th>Revisão necessária</th></tr></thead><tbody>${corpus.tables.find(table => table.header[1] === 'Verificação objetiva').rows.map(row => `<tr>${row.map(cell => `<td>${inline(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${docLink(comparison, 'Ler qualidade, falhas e concorrência', '7-qualidade-falhas-concorrência-e-máquina')}</section>
      <section class="pilot"><h2>Uma entrega que outra sessão consiga continuar.</h2><p class="editorial-meta">Primeiro ensaio recomendado pelo estudo</p><p>Escolher um trabalho real de um projeto, reunir suas entradas, identificar a versão da saída e registrar verificações e limites. Interromper e passar para outra sessão. Conferir se ela preserva objetivo, restrições e contexto.</p><div class="pilot-flow"><span>Tarefa + critério</span><span aria-hidden="true">→</span><span>Contexto + método</span><span aria-hidden="true">→</span><span>Artefato + versão</span><span aria-hidden="true">→</span><span>Revisão + retomada</span></div>${docLink(comparison, 'Abrir o caminho de implementação', '9-caminho-de-implementação')}${docLink(comparison, 'Ver os testes que podem mudar a escolha', '10-testes-pequenos-que-podem-mudar-a-escolha')}</section>`;
  }
  function library() {
    main.innerHTML = heading('Abra a dúvida que importa agora.', 'Busque em todo o texto, filtre uma coleção ou escolha uma trilha. Os documentos abrem completos no leitor.') + `
      <section class="trails"><h2>Entradas por pergunta</h2><div>${docLink(comparison, 'O que aproveitar do meu sistema?', '8-o-que-aproveitar-adaptar-ou-substituir-aqui')}${docLink('fundamentos/03-memoria-e-contexto.md', 'Memória, busca e contexto são diferentes?')}${docLink('fundamentos/05-execucao-e-multiplos-agentes.md', 'Quando usar agentes e subagentes?')}${docLink(comparison, 'Qual teste reduz a dúvida de escolha?', '10-testes-pequenos-que-podem-mudar-a-escolha')}</div></section>
      <form class="library-controls" role="search" id="search-form"><label class="search-field"><span class="sr-only">Buscar no texto completo</span>${icon('search')}<input id="query" type="search" placeholder="Buscar um conceito, ferramenta ou dúvida" value="${esc(libraryQuery)}" autocomplete="off"></label><label><span class="sr-only">Filtrar coleção</span><select id="collection"><option value="all">Todas as coleções</option>${Object.entries(collectionNames).map(([id, name]) => `<option value="${id}">${name}</option>`).join('')}<option value="saved">Documentos marcados</option></select></label></form><div id="search-results" aria-live="polite"></div>`;
    document.querySelector('#collection').value = libraryCollection;
    document.querySelector('#search-form').addEventListener('submit', event => event.preventDefault());
    let debounce;
    document.querySelector('#query').addEventListener('input', event => { libraryQuery = event.target.value; libraryLimit = 8; clearTimeout(debounce); debounce = setTimeout(renderLibraryResults, 150); });
    document.querySelector('#collection').addEventListener('change', event => { libraryCollection = event.target.value; libraryLimit = 8; renderLibraryResults(); });
    renderLibraryResults();
  }
  function renderLibraryResults() {
    const terms = normalize(libraryQuery).trim().split(/\s+/).filter(Boolean);
    const results = corpus.docs.filter(doc => (libraryCollection === 'all' || (libraryCollection === 'saved' ? saved.includes(doc.id) : libraryCollection === doc.collection)) && terms.every(term => normalize(doc.title + ' ' + doc.text).includes(term)));
    results.sort((a, b) => {
      if (terms.length) return Number(terms.every(term => normalize(b.title).includes(term))) - Number(terms.every(term => normalize(a.title).includes(term)));
      return Number(b.id === comparison) - Number(a.id === comparison);
    });
    const snippet = doc => {
      if (!terms.length) return doc.text.replace(/\s+/g, ' ').slice(0, 180);
      const index = normalize(doc.text).indexOf(terms[0]);
      return (index > 55 ? '… ' : '') + doc.text.slice(Math.max(0, index - 55), Math.max(0, index - 55) + 210).replace(/\s+/g, ' ');
    };
    const row = doc => `<li><a class="doc-row" href="#/doc/${encodeURIComponent(doc.id)}"><span class="doc-symbol">${icon(saved.includes(doc.id) ? 'bookmark' : 'file')}</span><div><h3>${esc(doc.title)}</h3><p>${esc(snippet(doc))}</p><span class="doc-meta">${esc(collectionNames[doc.collection] || doc.collection)} · ${Math.max(1, Math.ceil(doc.words / 210))} min de leitura</span></div>${icon('arrow')}</a></li>`;
    const shown = results.slice(0, libraryLimit);
    const grouped = libraryQuery.trim() || libraryCollection !== 'all';
    let list;
    if (grouped) list = `<ul class="doc-list">${shown.map(row).join('')}</ul>`;
    else list = Object.entries(collectionNames).map(([group, name]) => {
      const members = results.filter(doc => doc.collection === group);
      return members.length ? `<details class="doc-group" ${group === 'comparacao' || group === 'guia' ? 'open' : ''}><summary>${name}<span>${members.length} ${members.length === 1 ? 'documento' : 'documentos'}</span></summary><ul class="doc-list">${members.slice(0, libraryLimit).map(row).join('')}</ul>${members.length > libraryLimit ? `<button type="button" class="quiet group-more" data-group="${group}">Ver a coleção completa</button>` : ''}</details>` : '';
    }).join('');
    document.querySelector('#search-results').innerHTML = `<p class="result-count">${results.length} ${results.length === 1 ? 'documento encontrado' : 'documentos encontrados'}${libraryQuery.trim() ? ` para “${esc(libraryQuery)}”` : ''}</p>${results.length ? list : '<div class="empty"><h2>Nenhum documento encontrado.</h2><p>Tente um termo mais curto ou escolha todas as coleções.</p><button type="button" class="secondary" id="clear-search">Limpar busca e filtros</button></div>'}${grouped && results.length > shown.length ? '<button id="load-more" type="button" class="secondary">Carregar mais documentos</button>' : ''}`;
    document.querySelector('#load-more')?.addEventListener('click', () => { libraryLimit += 8; renderLibraryResults(); });
    document.querySelector('#clear-search')?.addEventListener('click', () => { libraryQuery = ''; libraryCollection = 'all'; library(); document.querySelector('#query').focus(); });
    main.querySelectorAll('[data-group]').forEach(button => button.addEventListener('click', () => { libraryCollection = button.dataset.group; library(); }));
  }
  function reader(id, section) {
    const doc = byId.get(id);
    if (!doc) { main.innerHTML = heading('Documento não encontrado.', 'O endereço não corresponde a um documento deste acervo.') + '<a class="primary" href="#/biblioteca">Voltar à biblioteca</a>'; return; }
    currentDoc = id;
    storageWrite('last', id);
    main.innerHTML = `<div class="reader-top"><a class="text-link" href="#/biblioteca">${icon('book')}Consultar o acervo</a><div><button type="button" id="bookmark" class="secondary" aria-pressed="${saved.includes(id)}">${icon('bookmark')}<span>${saved.includes(id) ? 'Remover marcador' : 'Marcar documento'}</span></button><button type="button" id="download" class="quiet">${icon('download')}Baixar original</button></div></div><div class="reader-meta"><span>${esc(collectionNames[doc.collection] || doc.collection)}</span><span>${Math.max(1, Math.ceil(doc.words / 210))} min de leitura</span><span>Fonte preservada</span></div><div class="reader-layout"><aside class="toc"><details open><summary>Neste documento</summary><nav aria-label="Sumário do documento">${doc.toc.filter(item => item.depth <= 3).map(item => `<a class="depth-${item.depth}" href="#/doc/${encodeURIComponent(id)}?s=${encodeURIComponent(item.id)}">${esc(item.title)}</a>`).join('') || '<p>Registro técnico sem seções.</p>'}</nav></details><details class="provenance"><summary>Origem e integridade</summary><p>Markdown ou registro de origem:</p><code>${esc(doc.id)}</code><p>SHA-256 do texto UTF-8:</p><code>${doc.sha256}</code><p>O site é uma cópia derivada. Dados operacionais não são atualizados por esta tela.</p></details></aside><article class="prose" id="article">${doc.html}<div class="article-end"><p>Fim do documento · ${esc(doc.title)}</p><a href="#/biblioteca">Explorar outra pergunta ${icon('arrow')}</a></div></article></div>`;
    document.querySelector('#bookmark').addEventListener('click', event => {
      const button = event.currentTarget;
      saved = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
      storageWrite('saved', saved);
      button.setAttribute('aria-pressed', String(saved.includes(id)));
      button.querySelector('span').textContent = saved.includes(id) ? 'Remover marcador' : 'Marcar documento';
      notify(saved.includes(id) ? 'Documento marcado neste navegador.' : 'Marcador removido.');
    });
    document.querySelector('#download').addEventListener('click', () => { const url = URL.createObjectURL(new Blob([doc.raw], { type: 'text/plain;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = doc.id.split('/').at(-1); a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); });
    if (section) requestAnimationFrame(() => scrollToSection(section));
    else { const position = storageRead('position:' + id, 0); if (typeof position === 'number' && position > 100) requestAnimationFrame(() => window.scrollTo(0, position)); }
    renderDiagrams();
  }
  function scrollToSection(section) {
    let decoded = section; try { decoded = decodeURIComponent(section); } catch { /* Mantém texto original se o fragmento já veio decodificado. */ }
    const target = document.getElementById(decoded) || Array.from(document.querySelectorAll('.prose [id]')).find(element => normalize(element.id) === normalize(decoded));
    if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); target.scrollIntoView({ block: 'start' }); }
    else notify('A seção citada não foi localizada. O documento completo está aberto.');
  }
  async function renderDiagrams() {
    const diagrams = Array.from(document.querySelectorAll('.mermaid'));
    if (!diagrams.length) return;
    try {
      if (!window.mermaid) {
        mermaidPromise ||= new Promise((resolve, reject) => { const script = document.createElement('script'); script.src = 'mermaid.min.js'; script.onload = resolve; script.onerror = reject; document.head.append(script); });
        await mermaidPromise;
      }
      if (!window.mermaid) throw new Error('Biblioteca de diagramas indisponível');
      window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: document.documentElement.dataset.mode === 'matter' ? 'neutral' : 'dark', fontFamily: 'Switzer, sans-serif', flowchart: { useMaxWidth: true, htmlLabels: false } });
      for (const element of diagrams) {
        if (!element.isConnected) continue;
        try { const result = await window.mermaid.render('diagram-' + crypto.randomUUID().replaceAll('-', ''), element.dataset.source); if (element.isConnected) element.innerHTML = result.svg; }
        catch { element.textContent = 'O código original deste diagrama está disponível abaixo. Use o mapa do sistema para a visão interativa.'; }
      }
    } catch { diagrams.forEach(element => { element.textContent = 'Renderização do diagrama indisponível. Abra o código original abaixo ou explore o mapa interativo do sistema.'; }); }
  }
  function setTheme(mode) {
    document.documentElement.dataset.mode = mode;
    document.querySelector('#theme-label').textContent = mode === 'matter' ? 'Usar fundo escuro' : 'Usar fundo claro';
    storageWrite('theme', mode);
  }
  let previousRoute = '';
  function route() {
    const hash = location.hash.slice(1) || '/inicio';
    const [routePath, query] = hash.split('?');
    const parameters = new URLSearchParams(query || '');
    if (routePath === previousRoute && routePath.startsWith('/doc/') && currentDoc) { if (parameters.get('s')) scrollToSection(parameters.get('s')); return; }
    previousRoute = routePath; currentDoc = null; window.scrollTo(0, 0);
    const name = routePath.split('/')[1] || 'inicio';
    const titles = { inicio: 'Visão geral', mapa: 'Entender o sistema', escolhas: 'Comparar escolhas', autonomia: 'Autonomia e qualidade', biblioteca: 'Consultar o acervo', doc: 'Leitor do acervo' };
    document.querySelector('#breadcrumb').textContent = titles[name] || 'Pesquisa de agentes';
    document.querySelectorAll('[data-nav]').forEach(link => { const active = link.dataset.nav === (name === 'doc' ? 'biblioteca' : name); if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current'); });
    if (name === 'doc') { let id; try { id = decodeURIComponent(routePath.slice(5)); } catch { id = ''; } reader(id, parameters.get('s')); }
    else ({ inicio: home, mapa: mapPage, escolhas: choices, autonomia: autonomy, biblioteca: library }[name] || home)();
    document.title = `${name === 'doc' && currentDoc ? byId.get(currentDoc).title : titles[name] || 'Pesquisa'} · Infinitum`;
    wireIcons();
    main.focus({ preventScroll: true });
  }
  document.addEventListener('click', event => {
    if (event.target.closest('.skip')) { event.preventDefault(); main.focus(); main.scrollIntoView(); return; }
    const reference = event.target.closest('[data-reference]');
    if (reference) { document.querySelector('#reference-path').textContent = reference.dataset.reference; document.querySelector('#reference-dialog').showModal(); }
  });
  document.querySelector('#theme').addEventListener('click', () => { setTheme(document.documentElement.dataset.mode === 'matter' ? 'void' : 'matter'); if (currentDoc) renderDiagrams(); });
  document.addEventListener('keydown', event => { if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { event.preventDefault(); if (location.hash === '#/biblioteca') document.querySelector('#query')?.focus(); else { location.hash = '/biblioteca'; setTimeout(() => document.querySelector('#query')?.focus(), 100); } } });
  window.addEventListener('hashchange', route);
  window.addEventListener('scroll', () => { if (!currentDoc) return; const id = currentDoc; const position = window.scrollY; clearTimeout(saveTimer); saveTimer = setTimeout(() => storageWrite('position:' + id, position), 300); }, { passive: true });
  const initialTheme = storageRead('theme', 'void'); setTheme(initialTheme === 'matter' ? 'matter' : 'void'); route();
})();
