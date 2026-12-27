import type { ui as source } from '../en/ui';

export const ui: typeof source = {
  appTagline: 'Explorador de Design System',
  common: {
    copy: 'Copiar', copied: 'Copiado', close: 'Cerrar', clear: 'Limpiar', reset: 'Restablecer', all: 'Todos', none: 'Ninguno', yes: 'Sí', no: 'No', version: 'Versión', status: 'Estado', updated: 'Actualización',
    category: 'Categoría', name: 'Nombre', value: 'Valor', type: 'Tipo', default: 'Predeterminado', description: 'Descripción', required: 'Obligatorio', related: 'Componentes relacionados', previous: 'Anterior', next: 'Siguiente', open: 'Abrir',
    viewAll: 'Ver todos', usedIn: 'Usado en', results: '{n} resultados', oneResult: '1 resultado', copiedValue: '{v} copiado', copyValue: 'Copiar {v}', onThisPage: 'En esta página',
  },
  header: {
    search: 'Buscar', toLight: 'Cambiar al modo claro', toDark: 'Cambiar al modo oscuro', language: 'Idioma', toggleNav: 'Mostrar u ocultar navegación', toggleInspector: 'Mostrar u ocultar inspector', view: 'Vista', canvas: 'Canvas', docs: 'Docs', shortcuts: 'Atajos de teclado',
    breadcrumb: 'Ubicación',
  },
  mobile: { browse: 'Navegar', stage: 'Canvas', inspect: 'Inspeccionar', panels: 'Paneles' },
  nav: { label: 'Navegación principal', filter: 'Filtrar navegación', noMatch: 'Nada coincide con “{q}”.', expandAll: 'Expandir todos los grupos', collapseAll: 'Contraer todos los grupos', isNew: 'Nuevo', isUpdated: 'Actualizado' },
  search: {
    title: 'Buscar en FORMA', placeholder: 'Busca componentes, tokens, iconos, páginas…', empty: 'No hay resultados para “{q}”. Prueba con el nombre de un componente o un token como color.primary.', hint: 'para navegar', select: 'para abrir', close: 'para cerrar',
    groups: { component: 'Componentes', token: 'Tokens', icon: 'Iconos', page: 'Páginas', pattern: 'Patrones' },
  },
  shortcuts: {
    title: 'Atajos de teclado', search: 'Abrir la búsqueda', inspect: 'Herramienta Inspeccionar', hand: 'Herramienta Mano', interact: 'Herramienta Interactuar', zoomIn: 'Acercar', zoomOut: 'Alejar', fit: 'Ajustar a la pantalla', actual: 'Zoom al 100 %', boards: 'Mesa de trabajo anterior o siguiente',
    nav: 'Mostrar u ocultar navegación', inspector: 'Mostrar u ocultar inspector', view: 'Alternar entre canvas y docs', theme: 'Cambiar tema', parent: 'Seleccionar el componente padre', deselect: 'Quitar la selección', pan: 'Mover el canvas', zoomWheel: 'Zoom en la posición del puntero', help: 'Mostrar esta lista',
    drag: 'Arrastrar', scroll: 'desplazar', spaceDrag: 'Espacio + arrastrar',
  },
  canvas: {
    label: 'Canvas', tools: 'Herramientas del canvas', inspect: 'Inspeccionar', hand: 'Mano', interact: 'Interactuar', zoomIn: 'Acercar', zoomOut: 'Alejar', fit: 'Ajustar a la pantalla', center: 'Centrar mesa de trabajo', zoom: 'Nivel de zoom', boards: 'Mesas de trabajo', previousBoard: 'Mesa de trabajo anterior',
    nextBoard: 'Mesa de trabajo siguiente', viewport: 'Viewport', inspectHint: 'Haz clic en cualquier elemento para inspeccionarlo. Arrastra para moverte.', interactHint: 'El prototipo está activo. Alt + clic para inspeccionar.', handHint: 'Arrastra para moverte por el canvas.', readOnly: 'Solo lectura',
    viewports: { desktop: 'Escritorio', laptop: 'Portátil', tablet: 'Tableta', mobile: 'Móvil', compact: 'Móvil compacto', standard: 'Móvil estándar', android: 'Móvil Android', large: 'Móvil grande' },
  },
  inspector: {
    title: 'Inspector', tabs: { properties: 'Propiedades', tokens: 'Tokens', specs: 'Specs', code: 'Código', usage: 'Uso' },
    nothing: 'Nada seleccionado', nothingHint: 'Selecciona un elemento del canvas para ver sus propiedades, tokens y código.', section: 'Sección', onArtboards: 'Componentes en las mesas de trabajo', onArtboardsHint: 'Contados a partir de lo renderizado. Selecciona uno para ubicarlo.',
    path: 'Jerarquía', openInLibrary: 'Abrir en la biblioteca', component: 'Componente', variant: 'Variante', size: 'Tamaño', state: 'Estado', stateDefault: 'Predeterminado', props: 'Props', dimensions: 'Dimensiones', spacing: 'Espaciado', typography: 'Tipografía', colors: 'Colores', borders: 'Bordes', radii: 'Radio', shadows: 'Sombras',
    width: 'Ancho', height: 'Alto', padding: 'Padding', paddingX: 'Padding horizontal', margin: 'Margen', gap: 'Gap', radius: 'Radio del borde', border: 'Borde', borderWidth: 'Grosor del borde', shadow: 'Sombra', background: 'Fondo', text: 'Color del texto', borderColor: 'Color del borde', fontFamily: 'Familia', fontSize: 'Tamaño de fuente', fontWeight: 'Peso', lineHeight: 'Interlineado', letterSpacing: 'Espacio entre letras',
    boxModel: 'Box model', measured: 'Medido en el elemento renderizado.', tokenGroups: { color: 'Color', typography: 'Tipografía', spacing: 'Espaciado', radius: 'Radio', border: 'Borde', size: 'Tamaño', shadow: 'Elevación', motion: 'Movimiento', breakpoint: 'Breakpoints' },
    interactionStates: 'Estados de interacción', reference: 'Referencia a', referencedBy: 'Referenciado por', usedByComponents: 'Usado por los componentes', notUsed: 'Ningún componente usa este token directamente.', theme: 'Tema', light: 'Claro', dark: 'Oscuro',
    codeUsage: 'Uso', codeSource: 'Fuente', codeCss: 'CSS', codeHint: { usage: 'Corresponde al elemento seleccionado, sin los valores predeterminados.', source: 'El archivo del componente que usan la biblioteca y todos los productos.', css: 'Variables del componente resueltas desde su receta.' },
    when: 'Cuándo usar', avoid: 'Cuándo evitar', best: 'Buenas prácticas', accessibility: 'Accesibilidad', keyboard: 'Teclado', contrast: 'Contraste', contrastOnWhite: 'Sobre blanco', contrastOnBlack: 'Sobre casi negro', largeText: 'Texto grande', fail: 'No cumple', recommended: 'Uso recomendado', format: 'Formato', strokeWidth: 'Grosor del trazo', sizes: 'Tamaños', keywords: 'Palabras clave',
    tier: 'Nivel', primitive: 'Primitivo', semantic: 'Semántico', instances: '{n} instancias', noPropTokens: 'Este elemento no tiene tokens propios.',
  },
  component: {
    preview: 'Vista previa', variants: 'Variantes', sizes: 'Tamaños', states: 'Estados', properties: 'Propiedades', specifications: 'Especificaciones', tokens: 'Design tokens', guidelines: 'Pautas de uso', accessibility: 'Accesibilidad', code: 'Código', controls: 'Controles de la vista previa', resetControls: 'Restablecer vista previa',
    controlsHint: 'Los cambios son temporales y nunca modifican el componente.', api: 'API del componente', axis: { variant: 'Variantes', size: 'Tamaños', state: 'Estados', placement: 'Posición', orientation: 'Orientación', density: 'Densidad', padding: 'Padding', tone: 'Tonos', status: 'Estado', trend: 'Tendencias', separator: 'Separadores', labelPosition: 'Posición de la etiqueta' },
    specsHint: 'Valores de la vista previa actual, medidos en el navegador.', customProp: 'Se define en el código', indexTitle: 'Componentes', indexIntro: 'Cada componente es una implementación React real. Los mismos archivos renderizan esta biblioteca, los patrones, las plantillas y los tres productos.', filterLabel: 'Filtrar componentes', noMatch: 'Ningún componente coincide con la búsqueda.', count: '{n} componentes',
  },
  status: { stable: 'Estable', new: 'Nuevo', updated: 'Actualizado', beta: 'Beta' },
  categories: { actions: 'Acciones', forms: 'Formularios', feedback: 'Feedback', data: 'Visualización de datos', navigation: 'Navegación', overlays: 'Superposiciones' },
  overview: {
    lead: 'Un solo sistema, del token al producto publicado.', description: 'FORMA documenta un design system completo y te permite desarmarlo. Abre un producto, selecciona cualquier elemento y llega al componente, a la receta y a los tokens que lo forman.',
    explore: 'Explorar componentes', openApp: 'Abrir un producto', stats: { components: 'Componentes', tokens: 'Tokens', icons: 'Iconos', patterns: 'Patrones' }, lastUpdate: 'Última actualización: {d}',
    quick: 'Empieza aquí', quickItems: { foundations: 'Color, tipografía, espacio y movimiento, todo en tokens.', components: 'Variantes, estados, specs y código de cada componente.', icons: 'Una selección de Lucide, organizada por propósito.', patterns: 'Respuestas probadas a problemas de interacción frecuentes.', templates: 'Estructuras de página listas para recibir contenido.', applications: 'Tres productos hechos solo con esta biblioteca.' },
    architecture: 'Cómo se organiza el sistema en capas', architectureText: 'Cada capa usa solo la anterior. Un cambio en un token llega a todos los productos sin tocar ninguno de sus archivos.',
    layers: { foundations: ['Fundamentos', 'Decisiones sobre color, tipografía y espacio'], tokens: ['Tokens', 'Esas decisiones, con nombre y tema'], components: ['Componentes', 'Recetas que unen slots con tokens'], patterns: ['Patrones', 'Componentes reunidos para resolver una tarea'], templates: ['Plantillas', 'Patrones ubicados en estructuras de página'], products: ['Productos', 'Plantillas con trabajo real'] },
    recent: 'Actualizados recientemente', mostUsed: 'Más usados', mostUsedHint: 'Contados en el código de patrones, plantillas y productos.', uses: '{n} usos', products: 'Aplicado en productos', latest: 'Últimos cambios', introduction: '¿Es tu primera vez aquí?', introText: 'La introducción explica la relación entre tokens, recetas y componentes, y cómo leer la página de un componente.', readIntro: 'Leer la introducción', seeChangelog: 'Ver el registro de cambios',
  },
  icons: {
    title: 'Iconos', intro: 'Iconos de Lucide seleccionados para interfaces de producto. Dibujados en una cuadrícula de 24 píxeles con un trazo consistente, y siempre usados con un texto o un nombre accesible.', search: 'Buscar iconos', searchPlaceholder: 'Busca por nombre o significado', size: 'Tamaño', stroke: 'Grosor del trazo', copyName: 'Copiar nombre', copyCode: 'Copiar código', empty: 'Ningún icono coincide con “{q}”. Prueba un sinónimo en inglés o quita el filtro de categoría.', count: '{n} iconos',
    usage: 'Los iconos apoyan un texto y rara vez lo reemplazan. Cuando un icono aparece solo, dale al control un nombre accesible.', categoryLabel: 'Categoría del icono',
    categories: { interface: 'Interfaz', navigation: 'Navegación', actions: 'Acciones', communication: 'Comunicación', files: 'Archivos', media: 'Multimedia', commerce: 'Comercio', users: 'Usuarios', development: 'Desarrollo', analytics: 'Analítica' },
  },
  patterns: { title: 'Patrones', intro: 'Combinaciones de componentes que resuelven una tarea frecuente. Cada una indica cómo se comporta, no solo cómo se ve.', used: 'Componentes usados', behavior: 'Comportamiento', when: 'Cuándo usar', accessibility: 'Accesibilidad', openCanvas: 'Abrir en el canvas' },
  templates: { title: 'Plantillas', intro: 'Estructuras de página hechas con patrones y componentes. Abre una en el canvas, cambia el viewport e inspecciona cualquier parte.', open: 'Abrir plantilla', used: 'Componentes usados', structure: 'Sobre esta plantilla' },
  applications: { title: 'Aplicaciones', intro: 'Tres productos ficticios armados solo con componentes de la biblioteca.', used: 'Componentes usados en cada pantalla', prototype: 'Prototipo', flow: 'Qué probar', about: 'Sobre este producto' },
  notFound: { title: 'Esta página no existe', text: 'Es posible que el enlace esté desactualizado. Busca un componente o vuelve al resumen.', action: 'Ir al resumen' },
};
