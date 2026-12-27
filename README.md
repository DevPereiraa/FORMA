<h1 align="center">FORMA</h1>
<p align="center"><b>Explorador interativo de Design System</b><br>Documentação, canvas de inspeção e três produtos construídos com os mesmos componentes React.</p>

![Um botão do checkout selecionado no canvas, com suas propriedades no Inspector](docs/screenshots/desktop/inspector.jpg)

## Sobre o projeto

A FORMA reúne a organização de uma documentação de Design System e a navegação visual de uma ferramenta de design. Dá para percorrer fundamentos, componentes, padrões e templates. Também dá para abrir um produto pronto, clicar em qualquer elemento e descobrir de qual componente e de quais tokens ele é feito.

A aplicação é somente leitura e roda inteira no navegador, sem backend e sem APIs externas.

| Componentes | Tokens | Ícones | Padrões | Templates | Produtos |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 48 | 224 | 216 | 12 | 8 | 3 |

## O que dá para fazer

- **Explorar no canvas:** zoom, arraste, ajuste à tela, troca de viewport e navegação entre pranchetas.
- **Inspecionar:** propriedades, tokens, especificações, código e orientações de uso do elemento selecionado.
- **Rastrear a origem:** de um botão dentro do checkout até a página do componente na biblioteca.
- **Testar variantes e estados:** os controles do preview são temporários e não alteram o componente.
- **Copiar:** código, tokens, cores e nomes de ícones.
- **Buscar:** componentes, tokens, ícones, padrões e páginas em uma única busca.
- **Personalizar:** tema claro e escuro, e interface em inglês, espanhol e português. As preferências ficam salvas no navegador.

Os componentes e as telas dos produtos ficam sempre em inglês. Só a interface da FORMA é traduzida.

## Como rodar

É preciso ter o [Node.js](https://nodejs.org) 22.12 ou mais recente.

```bash
git clone https://github.com/DevPereiraa/FORMA.git
cd FORMA
npm install
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção em `dist` |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run typecheck` | Verifica os tipos |

## Como funciona

```mermaid
flowchart LR
  Fundamentos --> Tokens --> Componentes --> Padrões --> Templates --> Produtos
```

Cada componente tem uma **receita**, que liga partes visuais, como fundo e altura, a tokens. O componente lê a receita para se desenhar e o Inspector lê a mesma receita para documentar. Por isso não existe uma segunda versão para manter em sincronia.

```
src/
├── design-system/        Tokens, receitas, registro de componentes, ícones e padrões
├── components-library/   Componentes React compartilhados pela biblioteca e pelos produtos
├── components/           Interface da FORMA: canvas, Inspector, navegação e layout
├── pages/                Páginas, padrões, templates e os três produtos
├── locales/              Traduções em inglês, espanhol e português
├── contexts/ e hooks/    Preferências, seleção e lógica reutilizável
├── mocks/                Dados fictícios
└── styles/               Estilos da interface
```

**Tecnologias:** React 19, TypeScript, Vite, React Router, Recharts, Lucide React e CSS com variáveis geradas a partir dos tokens.

## Atalhos de teclado

| Tecla | Ação |
| --- | --- |
| `Ctrl` + `K` ou `/` | Buscar |
| `V`, `H`, `P` | Inspecionar, mover o canvas, interagir |
| `+`, `-`, `0`, `1` | Aproximar, afastar, zoom de 100%, ajustar à tela |
| `[` e `]` | Prancheta anterior e próxima |
| `D` | Alternar entre canvas e documentação |
| `N`, `I`, `T` | Navegação, Inspector, tema |
| `?` | Ver todos os atalhos |

# Telas

Cada linha mostra a mesma tela em 1440 × 900 e em 390 × 844.

## Visão geral e inspeção

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Visão geral</b><br>Apresentação do sistema, números, arquitetura e atalhos para cada área.</td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/overview.jpg" alt="Visão geral no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/overview.jpg" alt="Visão geral no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Inspector</b><br>Um botão do checkout selecionado, com variante, tamanho, medidas e tokens.</td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/inspector.jpg" alt="Inspector no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/inspector.jpg" alt="Inspector no mobile"></td>
</tr>
</table>

No mobile, a navegação e o Inspector abrem em tela cheia a partir da barra flutuante.

<img src="docs/screenshots/mobile/menu.jpg" width="240" alt="Navegação aberta no mobile">

## Produtos

### Meridian: dashboard de análise

Produto fictício que mede aquisição e retenção de clientes. Período, região, canais e abas mudam os dados dos gráficos e da tabela.

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Visão geral</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-analytics.jpg" alt="Visão geral no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-analytics.jpg" alt="Visão geral no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Aquisição</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-analytics-2.jpg" alt="Aquisição no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-analytics-2.jpg" alt="Aquisição no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Retenção</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-analytics-3.jpg" alt="Retenção no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-analytics-3.jpg" alt="Retenção no mobile"></td>
</tr>
</table>

### Oak & Linen: checkout de e-commerce

Compra completa de uma loja fictícia de móveis, com validação de formulários, novo endereço, escolha de entrega e confirmação do pedido.

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>1. Carrinho</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-checkout.jpg" alt="1. Carrinho no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-checkout.jpg" alt="1. Carrinho no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>2. Entrega</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-checkout-2.jpg" alt="2. Entrega no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-checkout-2.jpg" alt="2. Entrega no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>3. Pagamento</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-checkout-3.jpg" alt="3. Pagamento no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-checkout-3.jpg" alt="3. Pagamento no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>4. Revisão</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-checkout-4.jpg" alt="4. Revisão no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-checkout-4.jpg" alt="4. Revisão no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>5. Confirmação</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-checkout-5.jpg" alt="5. Confirmação no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-checkout-5.jpg" alt="5. Confirmação no mobile"></td>
</tr>
</table>

### Tally: app de finanças

Aplicativo fictício com navegação própria e quatro tamanhos de aparelho. Um envio de dinheiro altera o saldo e aparece na lista de transações.

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Início</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-finance.jpg" alt="Início no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-finance.jpg" alt="Início no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Transações</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-finance-2.jpg" alt="Transações no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-finance-2.jpg" alt="Transações no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Cartões</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-finance-3.jpg" alt="Cartões no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-finance-3.jpg" alt="Cartões no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Detalhes da transação</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-finance-4.jpg" alt="Detalhes da transação no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-finance-4.jpg" alt="Detalhes da transação no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Perfil</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/applications-finance-5.jpg" alt="Perfil no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/applications-finance-5.jpg" alt="Perfil no mobile"></td>
</tr>
</table>

## Tema escuro

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Visão geral</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/dark-overview.jpg" alt="Visão geral no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/dark-overview.jpg" alt="Visão geral no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Dashboard de análise</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/dark-analytics.jpg" alt="Dashboard de análise no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/dark-analytics.jpg" alt="Dashboard de análise no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>App de finanças</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/dark-finance.jpg" alt="App de finanças no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/dark-finance.jpg" alt="App de finanças no mobile"></td>
</tr>
</table>

## Fundamentos

<details>
<summary><b>Fundamentos</b> (8 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Cores</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-colors.jpg" alt="Cores no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-colors.jpg" alt="Cores no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Tipografia</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-typography.jpg" alt="Tipografia no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-typography.jpg" alt="Tipografia no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Espaçamento</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-spacing.jpg" alt="Espaçamento no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-spacing.jpg" alt="Espaçamento no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Grid e layout</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-grid.jpg" alt="Grid e layout no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-grid.jpg" alt="Grid e layout no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Raio</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-radius.jpg" alt="Raio no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-radius.jpg" alt="Raio no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Sombras</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-shadows.jpg" alt="Sombras no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-shadows.jpg" alt="Sombras no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Movimento</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-motion.jpg" alt="Movimento no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-motion.jpg" alt="Movimento no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Breakpoints</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/foundations-breakpoints.jpg" alt="Breakpoints no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/foundations-breakpoints.jpg" alt="Breakpoints no mobile"></td>
</tr>
</table>

</details>

## Componentes

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Todos os componentes</b><br>Catálogo com filtro por nome e categoria.</td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components.jpg" alt="Todos os componentes no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components.jpg" alt="Todos os componentes no mobile"></td>
</tr>
</table>

<details>
<summary><b>Ações</b> (4 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Botões</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-button.jpg" alt="Botões no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-button.jpg" alt="Botões no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Botões de ícone</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-icon-button.jpg" alt="Botões de ícone no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-icon-button.jpg" alt="Botões de ícone no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Grupos de botões</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-button-group.jpg" alt="Grupos de botões no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-button-group.jpg" alt="Grupos de botões no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Links</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-link.jpg" alt="Links no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-link.jpg" alt="Links no mobile"></td>
</tr>
</table>

</details>

<details>
<summary><b>Formulários</b> (11 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Campos de texto</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-input.jpg" alt="Campos de texto no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-input.jpg" alt="Campos de texto no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Áreas de texto</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-textarea.jpg" alt="Áreas de texto no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-textarea.jpg" alt="Áreas de texto no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Seletores</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-select.jpg" alt="Seletores no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-select.jpg" alt="Seletores no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Seletores múltiplos</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-multi-select.jpg" alt="Seletores múltiplos no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-multi-select.jpg" alt="Seletores múltiplos no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Checkboxes</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-checkbox.jpg" alt="Checkboxes no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-checkbox.jpg" alt="Checkboxes no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Botões de opção</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-radio.jpg" alt="Botões de opção no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-radio.jpg" alt="Botões de opção no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Interruptores</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-switch.jpg" alt="Interruptores no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-switch.jpg" alt="Interruptores no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Sliders</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-slider.jpg" alt="Sliders no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-slider.jpg" alt="Sliders no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Seletores de data</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-date-picker.jpg" alt="Seletores de data no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-date-picker.jpg" alt="Seletores de data no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Campos de busca</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-search-field.jpg" alt="Campos de busca no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-search-field.jpg" alt="Campos de busca no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Envio de arquivos</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-file-upload.jpg" alt="Envio de arquivos no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-file-upload.jpg" alt="Envio de arquivos no mobile"></td>
</tr>
</table>

</details>

<details>
<summary><b>Feedback</b> (8 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Alertas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-alert.jpg" alt="Alertas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-alert.jpg" alt="Alertas no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Toasts</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-toast.jpg" alt="Toasts no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-toast.jpg" alt="Toasts no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Badges</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-badge.jpg" alt="Badges no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-badge.jpg" alt="Badges no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Tooltips</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-tooltip.jpg" alt="Tooltips no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-tooltip.jpg" alt="Tooltips no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Progresso</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-progress-bar.jpg" alt="Progresso no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-progress-bar.jpg" alt="Progresso no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Skeletons</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-skeleton.jpg" alt="Skeletons no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-skeleton.jpg" alt="Skeletons no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Spinners</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-spinner.jpg" alt="Spinners no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-spinner.jpg" alt="Spinners no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Estados vazios</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-empty-state.jpg" alt="Estados vazios no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-empty-state.jpg" alt="Estados vazios no mobile"></td>
</tr>
</table>

</details>

<details>
<summary><b>Exibição de dados</b> (12 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Texto</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-text.jpg" alt="Texto no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-text.jpg" alt="Texto no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Avatares</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-avatar.jpg" alt="Avatares no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-avatar.jpg" alt="Avatares no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Grupos de avatares</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-avatar-group.jpg" alt="Grupos de avatares no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-avatar-group.jpg" alt="Grupos de avatares no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Cards</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-card.jpg" alt="Cards no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-card.jpg" alt="Cards no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Indicadores</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-stat.jpg" alt="Indicadores no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-stat.jpg" alt="Indicadores no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Gráficos</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-chart.jpg" alt="Gráficos no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-chart.jpg" alt="Gráficos no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Tabelas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-table.jpg" alt="Tabelas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-table.jpg" alt="Tabelas no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Listas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-list.jpg" alt="Listas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-list.jpg" alt="Listas no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Tags</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-tag.jpg" alt="Tags no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-tag.jpg" alt="Tags no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Divisores</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-divider.jpg" alt="Divisores no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-divider.jpg" alt="Divisores no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Acordeões</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-accordion.jpg" alt="Acordeões no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-accordion.jpg" alt="Acordeões no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Linhas do tempo</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-timeline.jpg" alt="Linhas do tempo no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-timeline.jpg" alt="Linhas do tempo no mobile"></td>
</tr>
</table>

</details>

<details>
<summary><b>Navegação</b> (8 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Abas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-tabs.jpg" alt="Abas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-tabs.jpg" alt="Abas no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Breadcrumbs</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-breadcrumbs.jpg" alt="Breadcrumbs no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-breadcrumbs.jpg" alt="Breadcrumbs no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Paginação</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-pagination.jpg" alt="Paginação no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-pagination.jpg" alt="Paginação no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Navegação lateral</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-sidebar-navigation.jpg" alt="Navegação lateral no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-sidebar-navigation.jpg" alt="Navegação lateral no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Navegação superior</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-top-navigation.jpg" alt="Navegação superior no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-top-navigation.jpg" alt="Navegação superior no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Barra de abas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-tab-bar.jpg" alt="Barra de abas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-tab-bar.jpg" alt="Barra de abas no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Menus suspensos</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-dropdown-menu.jpg" alt="Menus suspensos no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-dropdown-menu.jpg" alt="Menus suspensos no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Etapas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-stepper.jpg" alt="Etapas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-stepper.jpg" alt="Etapas no mobile"></td>
</tr>
</table>

</details>

<details>
<summary><b>Sobreposições</b> (5 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Modais</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-modal.jpg" alt="Modais no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-modal.jpg" alt="Modais no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Diálogos</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-dialog.jpg" alt="Diálogos no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-dialog.jpg" alt="Diálogos no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Gavetas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-drawer.jpg" alt="Gavetas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-drawer.jpg" alt="Gavetas no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Popovers</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-popover.jpg" alt="Popovers no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-popover.jpg" alt="Popovers no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Menus de contexto</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/components-context-menu.jpg" alt="Menus de contexto no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/components-context-menu.jpg" alt="Menus de contexto no mobile"></td>
</tr>
</table>

</details>

## Ícones

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Ícones</b><br>Busca, categorias, tamanho e espessura do traço.</td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/icons.jpg" alt="Ícones no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/icons.jpg" alt="Ícones no mobile"></td>
</tr>
</table>

## Padrões

<details>
<summary><b>Padrões</b> (6 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Formulários</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/patterns-forms.jpg" alt="Formulários no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/patterns-forms.jpg" alt="Formulários no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Padrões de navegação</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/patterns-navigation.jpg" alt="Padrões de navegação no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/patterns-navigation.jpg" alt="Padrões de navegação no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Padrões de dados</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/patterns-data.jpg" alt="Padrões de dados no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/patterns-data.jpg" alt="Padrões de dados no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Padrões de feedback</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/patterns-feedback.jpg" alt="Padrões de feedback no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/patterns-feedback.jpg" alt="Padrões de feedback no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Autenticação</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/patterns-authentication.jpg" alt="Autenticação no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/patterns-authentication.jpg" alt="Autenticação no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Busca e filtros</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/patterns-search.jpg" alt="Busca e filtros no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/patterns-search.jpg" alt="Busca e filtros no mobile"></td>
</tr>
</table>

</details>

## Templates

<details>
<summary><b>Templates</b> (9 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Galeria de templates</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates.jpg" alt="Galeria de templates no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates.jpg" alt="Galeria de templates no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Dashboard</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-dashboard.jpg" alt="Dashboard no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-dashboard.jpg" alt="Dashboard no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Configurações</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-settings.jpg" alt="Configurações no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-settings.jpg" alt="Configurações no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Gestão de usuários</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-users.jpg" alt="Gestão de usuários no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-users.jpg" alt="Gestão de usuários no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Autenticação</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-authentication.jpg" alt="Autenticação no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-authentication.jpg" alt="Autenticação no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Listagem de dados</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-listing.jpg" alt="Listagem de dados no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-listing.jpg" alt="Listagem de dados no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Página de detalhe</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-detail.jpg" alt="Página de detalhe no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-detail.jpg" alt="Página de detalhe no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Análise</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-analytics.jpg" alt="Análise no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-analytics.jpg" alt="Análise no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Perfil</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/templates-profile.jpg" alt="Perfil no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/templates-profile.jpg" alt="Perfil no mobile"></td>
</tr>
</table>

</details>

## Documentação e histórico

<details>
<summary><b>Documentação e histórico</b> (9 telas)</summary>

<table>
<tr><th>Desktop</th><th>Mobile</th></tr>
<tr>
<td colspan="2"><b>Introdução</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-introduction.jpg" alt="Introdução no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-introduction.jpg" alt="Introdução no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Princípios de design</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-principles.jpg" alt="Princípios de design no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-principles.jpg" alt="Princípios de design no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Convenções de nomes</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-naming.jpg" alt="Convenções de nomes no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-naming.jpg" alt="Convenções de nomes no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Acessibilidade</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-accessibility.jpg" alt="Acessibilidade no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-accessibility.jpg" alt="Acessibilidade no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Diretrizes de conteúdo</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-content.jpg" alt="Diretrizes de conteúdo no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-content.jpg" alt="Diretrizes de conteúdo no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Diretrizes responsivas</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-responsive.jpg" alt="Diretrizes responsivas no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-responsive.jpg" alt="Diretrizes responsivas no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Governança</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-governance.jpg" alt="Governança no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-governance.jpg" alt="Governança no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Como contribuir</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/docs-contribution.jpg" alt="Como contribuir no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/docs-contribution.jpg" alt="Como contribuir no mobile"></td>
</tr>
<tr>
<td colspan="2"><b>Histórico de versões</b></td>
</tr>
<tr>
<td width="77%"><img src="docs/screenshots/desktop/changelog.jpg" alt="Histórico de versões no desktop"></td>
<td width="23%"><img src="docs/screenshots/mobile/changelog.jpg" alt="Histórico de versões no mobile"></td>
</tr>
</table>

</details>
