import type { ui as source } from '../en/ui';

export const ui: typeof source = {
  appTagline: 'Explorador de Design System',
  common: {
    copy: 'Copiar', copied: 'Copiado', close: 'Fechar', clear: 'Limpar', reset: 'Restaurar', all: 'Todos', none: 'Nenhum', yes: 'Sim', no: 'Não', version: 'Versão', status: 'Status', updated: 'Atualização',
    category: 'Categoria', name: 'Nome', value: 'Valor', type: 'Tipo', default: 'Padrão', description: 'Descrição', required: 'Obrigatório', related: 'Componentes relacionados', previous: 'Anterior', next: 'Próximo', open: 'Abrir',
    viewAll: 'Ver todos', usedIn: 'Usado em', results: '{n} resultados', oneResult: '1 resultado', copiedValue: '{v} copiado', copyValue: 'Copiar {v}', onThisPage: 'Nesta página',
  },
  header: {
    search: 'Buscar', toLight: 'Mudar para o modo claro', toDark: 'Mudar para o modo escuro', language: 'Idioma', toggleNav: 'Mostrar ou ocultar navegação', toggleInspector: 'Mostrar ou ocultar inspetor', view: 'Visualização', canvas: 'Canvas', docs: 'Docs', shortcuts: 'Atalhos de teclado',
    breadcrumb: 'Localização',
  },
  mobile: { browse: 'Navegar', stage: 'Canvas', inspect: 'Inspecionar', panels: 'Painéis' },
  nav: { label: 'Navegação principal', filter: 'Filtrar navegação', noMatch: 'Nada corresponde a “{q}”.', expandAll: 'Expandir todos os grupos', collapseAll: 'Recolher todos os grupos', isNew: 'Novo', isUpdated: 'Atualizado' },
  search: {
    title: 'Buscar na FORMA', placeholder: 'Busque componentes, tokens, ícones, páginas…', empty: 'Nada encontrado para “{q}”. Tente o nome de um componente ou um token, como color.primary.', hint: 'para navegar', select: 'para abrir', close: 'para fechar',
    groups: { component: 'Componentes', token: 'Tokens', icon: 'Ícones', page: 'Páginas', pattern: 'Padrões' },
  },
  shortcuts: {
    title: 'Atalhos de teclado', search: 'Abrir a busca', inspect: 'Ferramenta Inspecionar', hand: 'Ferramenta Mão', interact: 'Ferramenta Interagir', zoomIn: 'Aumentar o zoom', zoomOut: 'Diminuir o zoom', fit: 'Ajustar à tela', actual: 'Zoom em 100%', boards: 'Prancheta anterior ou próxima',
    nav: 'Mostrar ou ocultar navegação', inspector: 'Mostrar ou ocultar inspetor', view: 'Alternar entre canvas e docs', theme: 'Alternar tema', parent: 'Selecionar o componente pai', deselect: 'Limpar a seleção', pan: 'Mover o canvas', zoomWheel: 'Zoom na posição do ponteiro', help: 'Mostrar esta lista',
    drag: 'Arrastar', scroll: 'rolar', spaceDrag: 'Espaço + arrastar',
  },
  canvas: {
    label: 'Canvas', tools: 'Ferramentas do canvas', inspect: 'Inspecionar', hand: 'Mão', interact: 'Interagir', zoomIn: 'Aumentar o zoom', zoomOut: 'Diminuir o zoom', fit: 'Ajustar à tela', center: 'Centralizar prancheta', zoom: 'Nível de zoom', boards: 'Pranchetas', previousBoard: 'Prancheta anterior',
    nextBoard: 'Próxima prancheta', viewport: 'Viewport', inspectHint: 'Clique em qualquer elemento para inspecionar. Arraste para mover.', interactHint: 'O protótipo está ativo. Alt + clique para inspecionar.', handHint: 'Arraste para se mover pelo canvas.', readOnly: 'Somente leitura',
    viewports: { desktop: 'Desktop', laptop: 'Notebook', tablet: 'Tablet', mobile: 'Celular', compact: 'Celular compacto', standard: 'Celular padrão', android: 'Celular Android', large: 'Celular grande' },
  },
  inspector: {
    title: 'Inspetor', tabs: { properties: 'Propriedades', tokens: 'Tokens', specs: 'Specs', code: 'Código', usage: 'Uso' },
    nothing: 'Nada selecionado', nothingHint: 'Selecione um elemento no canvas para ver propriedades, tokens e código.', section: 'Seção', onArtboards: 'Componentes nas pranchetas', onArtboardsHint: 'Contados a partir do que está renderizado. Selecione um para localizá-lo.',
    path: 'Hierarquia', openInLibrary: 'Abrir na biblioteca', component: 'Componente', variant: 'Variante', size: 'Tamanho', state: 'Estado', stateDefault: 'Padrão', props: 'Props', dimensions: 'Dimensões', spacing: 'Espaçamentos', typography: 'Tipografia', colors: 'Cores', borders: 'Bordas', radii: 'Raio', shadows: 'Sombras',
    width: 'Largura', height: 'Altura', padding: 'Padding', paddingX: 'Padding horizontal', margin: 'Margem', gap: 'Gap', radius: 'Raio da borda', border: 'Borda', borderWidth: 'Espessura da borda', shadow: 'Sombra', background: 'Fundo', text: 'Cor do texto', borderColor: 'Cor da borda', fontFamily: 'Família', fontSize: 'Tamanho da fonte', fontWeight: 'Peso', lineHeight: 'Altura da linha', letterSpacing: 'Espaço entre letras',
    boxModel: 'Box model', measured: 'Medido no elemento renderizado.', tokenGroups: { color: 'Cor', typography: 'Tipografia', spacing: 'Espaçamento', radius: 'Raio', border: 'Borda', size: 'Tamanho', shadow: 'Elevação', motion: 'Movimento', breakpoint: 'Breakpoints' },
    interactionStates: 'Estados de interação', reference: 'Referencia', referencedBy: 'Referenciado por', usedByComponents: 'Usado pelos componentes', notUsed: 'Nenhum componente usa este token diretamente.', theme: 'Tema', light: 'Claro', dark: 'Escuro',
    codeUsage: 'Uso', codeSource: 'Fonte', codeCss: 'CSS', codeHint: { usage: 'Corresponde ao elemento selecionado, sem os valores padrão.', source: 'O arquivo do componente usado pela biblioteca e por todos os produtos.', css: 'Variáveis do componente resolvidas a partir da receita.' },
    when: 'Quando utilizar', avoid: 'Quando evitar', best: 'Boas práticas', accessibility: 'Acessibilidade', keyboard: 'Teclado', contrast: 'Contraste', contrastOnWhite: 'Sobre branco', contrastOnBlack: 'Sobre quase preto', largeText: 'Texto grande', fail: 'Reprovado', recommended: 'Uso recomendado', format: 'Formato', strokeWidth: 'Espessura do traço', sizes: 'Tamanhos', keywords: 'Palavras-chave',
    tier: 'Nível', primitive: 'Primitivo', semantic: 'Semântico', instances: '{n} instâncias', noPropTokens: 'Este elemento não tem tokens próprios.',
  },
  component: {
    preview: 'Preview', variants: 'Variantes', sizes: 'Tamanhos', states: 'Estados', properties: 'Propriedades', specifications: 'Especificações', tokens: 'Design tokens', guidelines: 'Diretrizes de uso', accessibility: 'Acessibilidade', code: 'Código', controls: 'Controles do preview', resetControls: 'Restaurar preview',
    controlsHint: 'As alterações são temporárias e nunca modificam o componente.', api: 'API do componente', axis: { variant: 'Variantes', size: 'Tamanhos', state: 'Estados', placement: 'Posicionamento', orientation: 'Orientação', density: 'Densidade', padding: 'Padding', tone: 'Tons', status: 'Status', trend: 'Tendências', separator: 'Separadores', labelPosition: 'Posição do rótulo' },
    specsHint: 'Valores do preview atual, medidos no navegador.', customProp: 'Definida no código', indexTitle: 'Componentes', indexIntro: 'Cada componente é uma implementação React real. Os mesmos arquivos renderizam esta biblioteca, os padrões, os templates e os três produtos.', filterLabel: 'Filtrar componentes', noMatch: 'Nenhum componente corresponde à busca.', count: '{n} componentes',
  },
  status: { stable: 'Estável', new: 'Novo', updated: 'Atualizado', beta: 'Beta' },
  categories: { actions: 'Ações', forms: 'Formulários', feedback: 'Feedback', data: 'Exibição de dados', navigation: 'Navegação', overlays: 'Sobreposições' },
  overview: {
    lead: 'Um único sistema, do token ao produto publicado.', description: 'A FORMA documenta um design system completo e permite desmontá-lo. Abra um produto, selecione qualquer elemento e chegue ao componente, à receita e aos tokens que o formam.',
    explore: 'Explorar componentes', openApp: 'Abrir um produto', stats: { components: 'Componentes', tokens: 'Tokens', icons: 'Ícones', patterns: 'Padrões' }, lastUpdate: 'Última atualização em {d}',
    quick: 'Comece por aqui', quickItems: { foundations: 'Cor, tipografia, espaço e movimento, tudo em tokens.', components: 'Variantes, estados, specs e código de cada componente.', icons: 'Uma seleção do Lucide, organizada por finalidade.', patterns: 'Respostas testadas para problemas de interação recorrentes.', templates: 'Estruturas de página prontas para receber conteúdo.', applications: 'Três produtos feitos somente com esta biblioteca.' },
    architecture: 'Como o sistema se organiza em camadas', architectureText: 'Cada camada usa somente a anterior. Uma mudança em um token chega a todos os produtos sem alterar nenhum arquivo deles.',
    layers: { foundations: ['Fundamentos', 'Decisões sobre cor, tipografia e espaço'], tokens: ['Tokens', 'Essas decisões, com nome e tema'], components: ['Componentes', 'Receitas que ligam slots a tokens'], patterns: ['Padrões', 'Componentes reunidos para resolver uma tarefa'], templates: ['Templates', 'Padrões dispostos em estruturas de página'], products: ['Produtos', 'Templates com trabalho real'] },
    recent: 'Atualizados recentemente', mostUsed: 'Mais utilizados', mostUsedHint: 'Contagem feita no código de padrões, templates e produtos.', uses: '{n} usos', products: 'Aplicado em produtos', latest: 'Últimas alterações', introduction: 'É sua primeira vez aqui?', introText: 'A introdução explica a relação entre tokens, receitas e componentes, e como ler a página de um componente.', readIntro: 'Ler a introdução', seeChangelog: 'Ver o changelog',
  },
  icons: {
    title: 'Ícones', intro: 'Ícones do Lucide selecionados para interfaces de produto. Desenhados em uma grade de 24 pixels com traço consistente, e sempre usados com um texto ou um nome acessível.', search: 'Buscar ícones', searchPlaceholder: 'Busque por nome ou significado', size: 'Tamanho', stroke: 'Espessura do traço', copyName: 'Copiar nome', copyCode: 'Copiar código', empty: 'Nenhum ícone corresponde a “{q}”. Tente um sinônimo em inglês ou limpe o filtro de categoria.', count: '{n} ícones',
    usage: 'Ícones apoiam um texto e raramente o substituem. Quando um ícone aparece sozinho, dê ao controle um nome acessível.', categoryLabel: 'Categoria do ícone',
    categories: { interface: 'Interface', navigation: 'Navegação', actions: 'Ações', communication: 'Comunicação', files: 'Arquivos', media: 'Mídia', commerce: 'Comércio', users: 'Usuários', development: 'Desenvolvimento', analytics: 'Análise' },
  },
  patterns: { title: 'Padrões', intro: 'Combinações de componentes que resolvem uma tarefa recorrente. Cada uma descreve como se comporta, e não só como aparece.', used: 'Componentes utilizados', behavior: 'Comportamento', when: 'Quando utilizar', accessibility: 'Acessibilidade', openCanvas: 'Abrir no canvas' },
  templates: { title: 'Templates', intro: 'Estruturas de página feitas com padrões e componentes. Abra uma no canvas, mude o viewport e inspecione qualquer parte.', open: 'Abrir template', used: 'Componentes utilizados', structure: 'Sobre este template' },
  applications: { title: 'Aplicações', intro: 'Três produtos fictícios montados somente com componentes da biblioteca.', used: 'Componentes utilizados em cada tela', prototype: 'Protótipo', flow: 'O que experimentar', about: 'Sobre este produto' },
  notFound: { title: 'Esta página não existe', text: 'O link pode estar desatualizado. Busque um componente ou volte à visão geral.', action: 'Ir para a visão geral' },
};
