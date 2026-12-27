import type { nav as source } from '../en/nav';

export const nav: typeof source = {
  groups: { general: 'General', foundations: 'Fundamentos', components: 'Componentes', assets: 'Recursos', patterns: 'Patrones', templates: 'Plantillas', applications: 'Aplicaciones', documentation: 'Documentación', system: 'Sistema' },
  overview: 'Resumen', componentIndex: 'Todos los componentes', templateIndex: 'Todas las plantillas', icons: 'Iconos', changelog: 'Registro de cambios',
  foundations: { colors: 'Colores', typography: 'Tipografía', spacing: 'Espaciado', grid: 'Grid y layout', radius: 'Radio', shadows: 'Sombras', motion: 'Movimiento', breakpoints: 'Breakpoints' },
  patterns: { forms: 'Formularios', navigation: 'Patrones de navegación', data: 'Patrones de datos', feedback: 'Patrones de feedback', authentication: 'Autenticación', search: 'Búsqueda y filtros' },
  templates: { dashboard: 'Dashboard', settings: 'Configuración', users: 'Gestión de usuarios', authentication: 'Autenticación', listing: 'Listado de datos', detail: 'Página de detalle', analytics: 'Analítica', profile: 'Perfil' },
  applications: { analytics: 'Dashboard de analítica', checkout: 'Checkout de e-commerce', finance: 'App de finanzas' },
  documentation: { introduction: 'Introducción', principles: 'Principios de diseño', naming: 'Convenciones de nombres', accessibility: 'Accesibilidad', content: 'Pautas de contenido', responsive: 'Pautas responsivas', governance: 'Gobernanza', contribution: 'Cómo contribuir' },
};
