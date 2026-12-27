import type { changelog as source } from '../en/changelog';

export const changelog: typeof source = {
  title: 'Changelog', intro: 'O que mudou em cada versão e o que fazer a respeito.', filter: 'Tipo de alteração', latest: 'Mais recente', empty: 'Nenhuma alteração deste tipo.',
  kinds: { added: 'Adicionado', updated: 'Atualizado', fixed: 'Corrigido', deprecated: 'Descontinuado' },
  releases: {
    '1.4.0': { title: 'Produtos aplicados', items: ['Chart, Stat, Stepper e Tab Bar entram na biblioteca.', 'Três produtos feitos somente com componentes da biblioteca.', 'Button e Input usam os novos tokens semânticos de estado.', 'O anel de foco não é mais cortado dentro de tabelas.'] },
    '1.3.0': { title: 'Inspeção e temas', items: ['Tema escuro com superfícies e elevação próprias.', 'O componente Text cobre todos os estilos tipográficos.', 'Select, Table e Date Picker têm suporte completo ao teclado.', 'A prop outline do Icon Button dá lugar à variante secondary.'] },
    '1.2.0': { title: 'Sobreposições e fluxos', items: ['Drawer, Context Menu, Timeline e File Upload.', 'Padrões de busca com filtros e de formulário em etapas.', 'O Dialog não fecha mais ao clicar no fundo.', 'O Toast respeita a preferência por menos movimento.'] },
    '1.1.0': { title: 'Navegação e acessibilidade', items: ['Sidebar, Top Navigation, Breadcrumbs e Pagination.', 'Tokens de tipografia com espaçamento menor em títulos grandes.', 'Mais contraste em textos secundários e terciários.', 'As setas funcionam em Tabs com itens desabilitados.'] },
    '1.0.0': { title: 'Lançamento inicial', items: ['Fundamentos definidos: cor, tipografia, espaço, raio, sombra e movimento.', 'Componentes principais publicados.', 'Primeiros padrões de interação lançados.'] },
  },
};
