import type { ComponentId } from '@/design-system/variants';

export type PropKind = 'enum' | 'boolean' | 'text' | 'number' | 'icon' | 'custom';

export interface PropDef {
  name: string;
  kind: PropKind;
  /** TypeScript type, shown in documentation. */
  type: string;
  options?: readonly string[];
  /** Default in the component API. Omitted from generated code. */
  default?: string | number | boolean;
  /** Starting value in the preview. */
  initial?: string | number | boolean;
  required?: boolean;
}

export const componentCategories = ['actions', 'forms', 'feedback', 'data', 'navigation', 'overlays'] as const;
export type ComponentCategory = (typeof componentCategories)[number];
export type ComponentStatus = 'stable' | 'new' | 'updated' | 'beta';

export interface ComponentMeta {
  id: ComponentId;
  name: string;
  category: ComponentCategory;
  status: ComponentStatus;
  version: string;
  /** ISO date */
  updated: string;
  props: PropDef[];
  /** Enum props rendered as their own artboard, one cell per value. */
  axes: string[];
  /** Width of a specimen cell and number of columns. */
  cell: { width: number; cols: number };
  related: ComponentId[];
  /** Keyboard contract: keys and the id of the localized action. */
  keyboard: [keys: string, action: string][];
  /** Data props written verbatim in generated code. */
  codeProps?: string;
  /** Children written verbatim in generated code. */
  codeChildren?: string;
}
