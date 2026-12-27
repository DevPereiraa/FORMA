import type { TokenName } from '../tokens';

export const componentIds = [
  'button', 'icon-button', 'button-group', 'link',
  'input', 'textarea', 'select', 'multi-select', 'checkbox', 'radio', 'switch', 'slider', 'date-picker', 'search-field', 'file-upload',
  'alert', 'toast', 'badge', 'tooltip', 'progress-bar', 'skeleton', 'spinner', 'empty-state',
  'text', 'avatar', 'avatar-group', 'card', 'stat', 'chart', 'table', 'list', 'tag', 'divider', 'accordion', 'timeline',
  'tabs', 'breadcrumbs', 'pagination', 'sidebar-navigation', 'top-navigation', 'tab-bar', 'dropdown-menu', 'stepper',
  'modal', 'dialog', 'drawer', 'popover', 'context-menu',
] as const;
export type ComponentId = (typeof componentIds)[number];

/** Base slots plus interaction overrides, e.g. `bg` and `bg:hover`. */
export type SlotKey = string;
export type Slots = Record<SlotKey, TokenName>;

/**
 * A recipe maps the visual slots of a component to design tokens.
 * The component renders from it and the Inspector reads from it, so both always agree.
 */
export interface Recipe {
  base: Slots;
  /** Overrides by prop, then by prop value. Later props win. */
  by?: Record<string, Record<string, Slots>>;
}
