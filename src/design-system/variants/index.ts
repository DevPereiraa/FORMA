import type { CSSProperties } from 'react';
import { cssVarName, textStyles, type TokenName } from '../tokens';
import { actionRecipes } from './actions';
import { dataRecipes } from './data';
import { feedbackRecipes } from './feedback';
import { formRecipes } from './forms';
import { navigationRecipes } from './navigation';
import { overlayRecipes } from './overlays';
import type { ComponentId, Recipe, Slots } from './types';

export * from './types';
export type { TextVariant } from './data';

export const recipes: Record<ComponentId, Recipe> = {
  ...actionRecipes, ...formRecipes, ...feedbackRecipes, ...dataRecipes, ...navigationRecipes, ...overlayRecipes,
};

export type PropValue = string | number | boolean | undefined | null;
export type ForcedProps = Record<string, PropValue>;

/** Merges base slots with the overrides selected by the given props. */
export function resolveRecipe(id: ComponentId, props: ForcedProps): Slots {
  const { base, by = {} } = recipes[id];
  return Object.entries(by).reduce<Slots>((slots, [prop, options]) => ({ ...slots, ...options[String(props[prop])] }), { ...base });
}

/** Tokens a component can ever reference, across all variants. */
export function recipeTokens(id: ComponentId): TokenName[] {
  const { base, by = {} } = recipes[id];
  const all = [base, ...Object.values(by).flatMap((o) => Object.values(o))].flatMap((s) => Object.values(s));
  return [...new Set(all)];
}

const slotVar = (id: ComponentId, slot: string) => `--${id}-${slot.replace(':', '-')}`;

/** `{ bg: 'color.primary' }` → `{ '--button-bg': 'var(--color-primary)' }` */
export function recipeStyle(id: ComponentId, props: ForcedProps): CSSProperties {
  const style: Record<string, string> = {};
  for (const [slot, token] of Object.entries(resolveRecipe(id, props))) {
    style[slotVar(id, slot)] = `var(${cssVarName(token)})`;
    if (token in textStyles) style[`${slotVar(id, slot)}-tracking`] = `var(${cssVarName(token)}-tracking)`;
  }
  return style as CSSProperties;
}

/**
 * Root attributes for every library component: token variables for styling
 * and the serialized props that the Inspector reads back from the DOM.
 */
export function forma(id: ComponentId, props: ForcedProps, style?: CSSProperties) {
  const clean = Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined && v !== null && v !== ''));
  return {
    'data-forma': id,
    'data-forma-props': JSON.stringify(clean),
    style: { ...recipeStyle(id, props), ...style },
  };
}
