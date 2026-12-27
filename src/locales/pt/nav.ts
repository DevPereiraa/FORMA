import type { nav as source } from '../en/nav';

export const nav: typeof source = {
  groups: { general: 'Geral', foundations: 'Fundamentos', components: 'Componentes', assets: 'Recursos', patterns: 'Padrões', templates: 'Templates', applications: 'Aplicações', documentation: 'Documentação', system: 'Sistema' },
  overview: 'Visão geral', componentIndex: 'Todos os componentes', templateIndex: 'Todos os templates', icons: 'Ícones', changelog: 'Changelog',
  foundations: { colors: 'Cores', typography: 'Tipografia', spacing: 'Espaçamento', grid: 'Grid e layout', radius: 'Raio', shadows: 'Sombras', motion: 'Movimento', breakpoints: 'Breakpoints' },
  patterns: { forms: 'Formulários', navigation: 'Padrões de navegação', data: 'Padrões de dados', feedback: 'Padrões de feedback', authentication: 'Autenticação', search: 'Busca e filtros' },
  templates: { dashboard: 'Dashboard', settings: 'Configurações', users: 'Gestão de usuários', authentication: 'Autenticação', listing: 'Listagem de dados', detail: 'Página de detalhe', analytics: 'Análise', profile: 'Perfil' },
  applications: { analytics: 'Dashboard de análise', checkout: 'Checkout de e-commerce', finance: 'App de finanças' },
  documentation: { introduction: 'Introdução', principles: 'Princípios de design', naming: 'Convenções de nomes', accessibility: 'Acessibilidade', content: 'Diretrizes de conteúdo', responsive: 'Diretrizes responsivas', governance: 'Governança', contribution: 'Como contribuir' },
};
