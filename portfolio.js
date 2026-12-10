const downloads = 'https://github.com/Alison-DS/portfolio-dados/releases/download/projetos-v1/';
const powerBi = 'https://app.powerbi.com/view?r=';

const projects = [
  {
    slug: 'observatorio-combustiveis',
    title: 'Observatório de Preços de Combustíveis',
    category: 'Engenharia de dados',
    filters: ['etl'],
    tags: ['Python', 'PostgreSQL', 'ETL'],
    accent: '#cbb3ff', wash: '#3c2862',
    metric: '534.717', metricLabel: 'preços válidos em 2025',
    short: 'Um pipeline de dados públicos para acompanhar a variação semanal nos postos pesquisados pela ANP.',
    intro: 'Comparei a evolução dos preços de gasolina comum, etanol e diesel S10 em 419 municípios brasileiros. O projeto acompanha tanto a mediana municipal quanto a variação nos mesmos postos em semanas consecutivas.',
    method: [
      'Extraí os arquivos semestrais da ANP e a referência de municípios do IBGE.',
      'Padronizei preços, datas e nomes com Python. Validei as observações e registrei conflitos e rejeições.',
      'Carreguei os lotes no PostgreSQL com COPY e usei SQL para calcular as séries semanais e o tamanho das amostras.'
    ],
    findings: [
      'Goiânia, 18 de agosto. A mediana geral do etanol caiu 14,01%. A mediana das variações nos 24 postos comparáveis foi 0,00%.',
      'Belo Horizonte, 24 de novembro. Para o etanol, a alta foi de 9,78% na mediana geral e de 2,28% entre os 38 postos pareados.'
    ],
    zip: 'ObservatorioCombustiveis-ETL.zip',
    panel: 'laboratorio.html'
  },
  {
    slug: 'churn-retencao',
    title: 'Churn e retenção',
    category: 'Modelagem',
    filters: ['modelagem', 'bi'],
    tags: ['Python', 'SQL', 'Power BI'],
    accent: '#c9bbfd', wash: '#3b325f',
    metric: '64.374', metricLabel: 'clientes no teste independente',
    short: 'Uma simulação de fila para priorizar contatos de retenção quando a equipe tem capacidade limitada.',
    intro: 'Comparei dois modelos de classificação para orientar a ordem de contato em um cenário de retenção. O painel permite variar a capacidade de atendimento e conferir quantos casos observados de churn aparecem na fila.',
    method: [
      'Validei as bases de treino e de teste e mantive as duas amostras separadas.',
      'Treinei os modelos em Python, auditei as métricas em SQL e organizei a análise no Power BI.',
      'Simulei diferentes capacidades de contato e comparei a fila com a referência de seleção aleatória.'
    ],
    findings: [
      'Com capacidade para contatar 20% da base, a fila do modelo incluiu 9.042 casos de churn observados. A referência aleatória esperada era de 6.099.',
      'O resultado ajuda a dimensionar um piloto com grupo de controle para medir a retenção incremental.'
    ],
    zip: 'ChurnRetencao-Projeto-Revisado.zip',
    panel: powerBi + 'eyJrIjoiNjNhZGFlZDItMWU4NC00NjQ3LWE5ZDItMjY2NDU4ZjdmOGEwIiwidCI6ImYwOGYyYTNjLWU1MjctNGM4Yi05OThjLTZlNDE3MzY3MWQ3NiJ9&pageName=9a76a297a3754ebfa2f1'
  },
  {
    slug: 'olist-marketplace',
    title: 'Olist Marketplace',
    category: 'Operações e e-commerce',
    filters: ['bi'],
    tags: ['Power BI', 'Python', 'SQL'],
    accent: '#a6d6ff', wash: '#294463',
    metric: '99.092', metricLabel: 'pedidos anonimizados',
    short: 'Vendas, entregas e avaliações de clientes analisadas por período, região e categoria.',
    intro: 'Analisei pedidos do marketplace de janeiro de 2017 a agosto de 2018 para entender onde os atrasos se concentraram e como eles se relacionam com as avaliações dos clientes.',
    method: [
      'Consolidei pedidos, itens, avaliações e informações de entrega em uma base de análise.',
      'Organizei o relatório em visões de logística, experiência do cliente e mix comercial.'
    ],
    findings: [
      'São Paulo e Rio de Janeiro responderam juntos por 50,7% dos atrasos no recorte analisado.',
      'O cruzamento de notas e prazos permite identificar onde a experiência do cliente merece investigação.'
    ],
    gallery: [
      ['olist-resumo.png', 'Resumo executivo do Power BI'],
      ['olist-logistica.png', 'Análise de logística e entregas'],
      ['olist-experiencia.png', 'Avaliações e experiência do cliente']
    ],
    zip: 'OlistMarketplace-Projeto.zip',
    panel: powerBi + 'eyJrIjoiYmVlMWFhNWUtNmM5NS00YWFhLThhMDQtZGIwNjA4ZjUyOTkxIiwidCI6ImYwOGYyYTNjLWU1MjctNGM4Yi05OThjLTZlNDE3MzY3MWQ3NiJ9&pageName=f2453320e2374149af3f'
  },
  {
    slug: 'service-desk-analytics',
    title: 'Service Desk Analytics',
    category: 'Operações de TI',
    filters: ['bi'],
    tags: ['Power BI', 'SLA', 'Operações'],
    accent: '#f2ce9e', wash: '#4b3b2b',
    metric: '24.918', metricLabel: 'chamados anonimizados',
    short: 'Indicadores de SLA, tempo de resolução e reaberturas em uma operação de suporte de TI.',
    intro: 'O projeto investiga atrasos no atendimento de uma base anonimizada de chamados. O painel permite detalhar os indicadores por prioridade, categoria e grupo responsável.',
    method: [
      'Organizei os chamados por datas, prioridade e grupo final.',
      'Cruzei a mediana de resolução e o cumprimento de SLA com reaberturas e reatribuições.'
    ],
    findings: [
      'A série temporal dá contexto aos volumes de abertura e ao tempo de resolução.',
      'O cruzamento por prioridade e grupo final permite localizar chamados que merecem revisão e conferir seus registros anonimizados.'
    ],
    zip: 'ServiceDeskAnalytics-Projeto.zip',
    panel: powerBi + 'eyJrIjoiMGMwZTU4MzEtZDJjZS00ZTNiLTkzZmUtZGE2YjhhYzAzZjc3IiwidCI6ImYwOGYyYTNjLWU1MjctNGM4Yi05OThjLTZlNDE3MzY3MWQ3NiJ9&pageName=5c11e959ddc446978c62'
  },
  {
    slug: 'fechamento-comercial',
    title: 'Fechamento comercial',
    category: 'Inteligência comercial',
    filters: ['bi', 'etl'],
    tags: ['Power BI', 'Python', 'Excel'],
    accent: '#f4b4b1', wash: '#55343b',
    metric: '60.855', metricLabel: 'linhas de vendas analisadas',
    short: 'Uma rotina de conciliação de vendas com análise de receita, margem e metas por vendedor.',
    intro: 'Simulei o fechamento comercial mensal com dados de demonstração do AdventureWorks DW. O fluxo confere a carga contra a origem antes de explicar a receita e acompanhar as metas.',
    method: [
      'Consolidei e validei a carga em Python e SQL, com conferência das diferenças no Excel.',
      'Construí um relatório em Power BI com resumo executivo, diagnóstico comercial e controle de fechamento.'
    ],
    findings: [
      'Novembro de 2013 teve receita de cerca de US$ 3,42 milhões e margem bruta de −0,4%.',
      'A análise indicou investigar custos e descontos em bicicletas, além dos territórios que pressionaram a receita.'
    ],
    zip: 'FechamentoComercial-Projeto.zip',
    panel: powerBi + 'eyJrIjoiNTNhNDM1YTctYjZmMC00MjljLWJhMTYtOGYxMTZkYjcwYmE4IiwidCI6ImYwOGYyYTNjLWU1MjctNGM4Yi05OThjLTZlNDE3MzY3MWQ3NiJ9&pageName=e4194c4e7fe248cdb56b'
  },
  {
    slug: 'opuline',
    title: 'Opuline Cosméticos',
    category: 'Inteligência comercial',
    filters: ['bi'],
    tags: ['Power BI', 'Excel', 'Comercial'],
    accent: '#f0acd2', wash: '#552f48',
    metric: '4', metricLabel: 'padrões identificados',
    short: 'Um estudo de faturamento, mix de produtos e metas para uma marca de cosméticos.',
    intro: 'Centralizei as informações comerciais da Opuline em um painel para acompanhar o desempenho financeiro, o mix de vendas e as tendências por mercado.',
    method: [
      'Organizei as bases comerciais e defini indicadores de faturamento e cumprimento de metas.',
      'Construí as visões de produtos, categorias e resultados por local e período no Power BI.'
    ],
    findings: [
      'O estudo reuniu quatro padrões de desempenho comercial apresentados nas páginas do painel.',
      'O detalhamento por região e categoria ajuda a contextualizar o faturamento geral e examinar o desempenho frente às metas.'
    ],
    zip: 'OpulineCosmeticos-Projeto.zip',
    panel: powerBi + 'eyJrIjoiYTA2MTQwMDUtMjljOS00ODJiLThhMmItZjhkYTE2YzQxOGY1IiwidCI6IjExZGJiZmUyLTg5YjgtNDU0OS1iZTEwLWNlYzM2NGU1OTU1MSIsImMiOjR9'
  }
];

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(label, href, className) {
  const node = element('a', className, label);
  node.href = href;
  return node;
}

function projectColors(node, project) {
  node.style.setProperty('--project-accent', project.accent);
  node.style.setProperty('--project-wash', project.wash);
}

function chips(tags) {
  const list = element('ul', 'tags');
  for (const tag of tags) list.append(element('li', '', tag));
  return list;
}

function metricCover(project) {
  const accentPanel = element('div', 'project-metric');
  const metric = element('div');
  metric.append(element('span', 'metric-category', project.category));
  metric.append(element('strong', 'metric-value', project.metric), element('span', 'metric-label', project.metricLabel));
  const motif = element('div', 'chart-motif');
  motif.setAttribute('aria-hidden', 'true');
  accentPanel.append(metric, motif);
  return accentPanel;
}

function panelGallery(project) {
  const gallery = element('figure', 'panel-gallery');
  const image = element('img');
  image.loading = 'lazy';
  image.decoding = 'async';
  const controls = element('div', 'gallery-controls');
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Prévia do painel ' + project.title);
  const dots = project.gallery.map(([, title]) => {
    const dot = element('button', 'gallery-dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', title);
    return dot;
  });
  function choose(index) {
    const [file, description] = project.gallery[index];
    image.src = file;
    image.alt = description;
    dots.forEach((dot, choice) => dot.setAttribute('aria-pressed', String(choice === index)));
  }
  dots.forEach((dot, index) => dot.addEventListener('click', () => choose(index)));
  choose(0);
  controls.append(...dots);
  gallery.append(image, controls);
  return gallery;
}

function card(project) {
  const article = element('article', 'project');
  article.dataset.filters = project.filters.join(' ');
  const body = element('div', 'project-body');
  const details = link('Ver estudo de caso', 'projeto.html?projeto=' + project.slug, 'card-link');
  details.setAttribute('aria-label', 'Ver estudo de caso de ' + project.title);
  body.append(element('h3', '', project.title), element('p', '', project.short), chips(project.tags), details);
  article.append(project.gallery ? panelGallery(project) : metricCover(project), body);
  projectColors(article, project);
  return article;
}

function startProjects(grid) {
  const articles = projects.map(card);
  grid.append(...articles);
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const result = document.querySelector('#filtro-resultado');
  for (const active of buttons) {
    active.addEventListener('click', () => {
      const filter = active.dataset.filter;
      let visible = 0;
      for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
      for (const article of articles) {
        article.hidden = filter !== 'todos' && !article.dataset.filters.split(' ').includes(filter);
        visible += Number(!article.hidden);
      }
      result.textContent = visible === 1 ? '1 projeto exibido.' : visible + ' projetos exibidos.';
    });
  }
}

const observations = {
  goiania: {period: 'Semana de 18 de agosto de 2025', city: -14.01, matched: 0, stations: 41, pairs: 24},
  'belo-horizonte': {period: 'Semana de 24 de novembro de 2025', city: 9.78, matched: 2.28, stations: 38, pairs: 38}
};
const percent = new Intl.NumberFormat('pt-BR', {style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: 'exceptZero'});

function comparisonBar(label, value, color) {
  const row = element('div', 'bar-line');
  row.style.setProperty('--bar-color', color);
  const track = element('div', 'track');
  track.setAttribute('aria-hidden', 'true');
  const fill = element('div', 'fill');
  const magnitude = Math.min(Math.abs(value), 15) / 15 * 50;
  fill.style.setProperty('--amount', magnitude + '%');
  fill.style.setProperty('--start', (value < 0 ? 50 - magnitude : 50) + '%');
  track.append(fill);
  row.append(element('span', '', label), element('span', 'bar-value', percent.format(value / 100)), track);
  return row;
}

function startLab(select) {
  const period = document.querySelector('#lab-periodo');
  const chart = document.querySelector('#lab-comparacao');
  function show() {
    const data = observations[select.value];
    period.textContent = data.period;
    const coverage = data.stations + ' postos pesquisados · ' + data.pairs + ' presentes nas duas semanas';
    chart.replaceChildren(
      comparisonBar('Mediana da cidade', data.city, '#bd9eff'),
      comparisonBar('Variação nos mesmos postos', data.matched, '#a4ded6'),
      element('p', 'lab-note', coverage)
    );
  }
  select.addEventListener('change', show);
  show();
}

function caseList(title, items) {
  const block = element('section', 'case-block');
  const list = element('ul');
  for (const item of items) list.append(element('li', '', item));
  block.append(element('h2', '', title), list);
  return block;
}

function startCase(article) {
  const slug = new URLSearchParams(location.search).get('projeto');
  const project = projects.find(item => item.slug === slug);
  if (!project) return;
  document.title = project.title + ' · Alison Maia';
  const header = element('header', 'case-hero');
  projectColors(header, project);
  const actions = element('div', 'actions');
  actions.append(link('Abrir painel interativo', '#painel', 'button primary'));
  actions.append(link('Baixar ZIP no GitHub', downloads + project.zip, 'button secondary'));
  header.append(element('p', 'eyebrow', project.category), element('h1', '', project.title), element('p', 'case-intro', project.intro), actions);
  const content = element('div', 'case-grid');
  content.append(caseList('Como foi feito', project.method), caseList('O que a análise mostrou', project.findings));
  const panel = element('section', 'case-block case-panel');
  panel.id = 'painel';
  const frame = element('iframe');
  frame.src = project.panel;
  frame.title = 'Painel interativo de ' + project.title;
  frame.loading = 'lazy';
  frame.allowFullscreen = true;
  const externalPanel = link('Abrir painel em uma página própria', project.panel, 'back');
  externalPanel.target = '_blank';
  externalPanel.rel = 'noopener';
  panel.append(element('h2', '', 'Painel interativo'), externalPanel, frame);
  article.replaceChildren(header, content, panel);
}

const grid = document.querySelector('#projetos-lista');
const lab = document.querySelector('#lab-cidade');
const study = document.querySelector('#estudo');
if (grid) startProjects(grid);
if (lab) startLab(lab);
if (study) startCase(study);
