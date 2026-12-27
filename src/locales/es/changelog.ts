import type { changelog as source } from '../en/changelog';

export const changelog: typeof source = {
  title: 'Registro de cambios', intro: 'Qué cambió en cada versión y qué hacer al respecto.', filter: 'Tipo de cambio', latest: 'Más reciente', empty: 'No hay cambios de este tipo.',
  kinds: { added: 'Agregado', updated: 'Actualizado', fixed: 'Corregido', deprecated: 'Obsoleto' },
  releases: {
    '1.4.0': { title: 'Productos aplicados', items: ['Chart, Stat, Stepper y Tab Bar se suman a la biblioteca.', 'Tres productos hechos solo con componentes de la biblioteca.', 'Button e Input usan los nuevos tokens semánticos de estado.', 'El anillo de foco ya no se corta dentro de las tablas.'] },
    '1.3.0': { title: 'Inspección y temas', items: ['Tema oscuro con superficies y elevación propias.', 'El componente Text cubre todos los estilos tipográficos.', 'Select, Table y Date Picker tienen soporte completo de teclado.', 'La prop outline de Icon Button se reemplaza por la variante secondary.'] },
    '1.2.0': { title: 'Superposiciones y flujos', items: ['Drawer, Context Menu, Timeline y File Upload.', 'Patrones de búsqueda con filtros y de formulario por etapas.', 'Dialog ya no se cierra al hacer clic en el fondo.', 'Toast respeta la preferencia de menos movimiento.'] },
    '1.1.0': { title: 'Navegación y accesibilidad', items: ['Sidebar, Top Navigation, Breadcrumbs y Pagination.', 'Tokens de tipografía con menos espacio en los títulos grandes.', 'Mayor contraste en textos secundarios y terciarios.', 'Las flechas funcionan en Tabs con elementos deshabilitados.'] },
    '1.0.0': { title: 'Lanzamiento inicial', items: ['Fundamentos definidos: color, tipografía, espacio, radio, sombra y movimiento.', 'Componentes principales publicados.', 'Primeros patrones de interacción publicados.'] },
  },
};
