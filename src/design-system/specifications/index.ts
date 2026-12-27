import type { ComponentDoc } from '@/locales/en/components';
import { componentRegistry } from '../components/registry';
import { cssVar, getToken, resolveToken, type ThemeName, type TokenCategory, type TokenName } from '../tokens';
import { resolveRecipe, type ComponentId, type ForcedProps } from '../variants';

/** Props of a rendered component, read back from the DOM. */
export function readProps(el: HTMLElement): ForcedProps {
  try { return JSON.parse(el.dataset.formaProps ?? '{}'); } catch { return {}; }
}

/** The box that carries the component's dimensions. Fields measure the control, overlays their panel. */
export function measureTarget(el: HTMLElement): HTMLElement {
  const box = [...el.querySelectorAll<HTMLElement>('[data-measure]')].find((n) => n.closest('[data-forma]') === el);
  return box ?? el;
}
/** The box outlined on the canvas. */
export const outlineTarget = (el: HTMLElement) => (el.matches('.f-modal-root, .f-drawer-root') ? measureTarget(el) : el);

const px = (v: string) => `${Math.round(parseFloat(v) * 100) / 100}px`;
const sides = (cs: CSSStyleDeclaration, prop: 'padding' | 'margin') => (['Top', 'Right', 'Bottom', 'Left'] as const).map((s) => Math.round(parseFloat(cs[`${prop}${s}`]) * 100) / 100 || 0);
const shorthand = ([t, r, b, l]: number[]) => (t === r && r === b && b === l ? `${t}px` : t === b && r === l ? `${t}px ${r}px` : `${t}px ${r}px ${b}px ${l}px`);

export interface Specs {
  width: number; height: number; padding: number[]; margin: number[]; paddingText: string; marginText: string; gap: string; radius: string; borderWidth: string; borderColor: string; borderStyle: string;
  background: string; color: string; fontFamily: string; fontSize: string; fontWeight: string; lineHeight: string; letterSpacing: string; shadow: string;
}

/** Reads the real layout and style of an element. Unaffected by canvas zoom. */
export function measure(el: HTMLElement): Specs {
  const target = measureTarget(el);
  const cs = getComputedStyle(target);
  const padding = sides(cs, 'padding'), margin = sides(cs, 'margin');
  const radius = cs.borderTopLeftRadius;
  return {
    width: Math.round(target.offsetWidth), height: Math.round(target.offsetHeight), padding, margin, paddingText: shorthand(padding), marginText: shorthand(margin),
    gap: cs.columnGap === 'normal' ? '0px' : px(cs.columnGap), radius: radius.endsWith('%') ? radius : px(radius), borderWidth: px(cs.borderTopWidth), borderColor: cs.borderTopColor, borderStyle: cs.borderTopStyle,
    background: cs.backgroundColor, color: cs.color, fontFamily: cs.fontFamily.split(',')[0].replace(/["']/g, '').replace(' Variable', ''), fontSize: px(cs.fontSize), fontWeight: cs.fontWeight, lineHeight: cs.lineHeight === 'normal' ? 'normal' : px(cs.lineHeight),
    letterSpacing: cs.letterSpacing === 'normal' ? '0px' : px(cs.letterSpacing), shadow: cs.boxShadow,
  };
}

export interface TokenUse { slot: string; state: string | null; token: TokenName; category: TokenCategory; value: string }

/** Tokens behind a component with the given props, straight from its recipe. */
export function tokenUses(id: ComponentId, props: ForcedProps, theme: ThemeName): TokenUse[] {
  return Object.entries(resolveRecipe(id, props)).map(([key, token]) => {
    const [slot, state = null] = key.split(':');
    return { slot, state, token, category: getToken(token)!.category, value: resolveToken(token, theme) };
  });
}

/** Finds which slot token produced a measured value. */
export const matchToken = (uses: TokenUse[], category: TokenCategory | TokenCategory[], value: string | null, prefer: string[] = []) => {
  const categories = [category].flat();
  const hits = uses.filter((u) => categories.includes(u.category) && value !== null && u.value.toUpperCase() === value.toUpperCase());
  return (hits.find((u) => prefer.includes(u.slot)) ?? (prefer.length ? undefined : hits[0]))?.token;
};

const attr = (name: string, value: unknown) => (value === true ? name : typeof value === 'string' ? `${name}="${value.replaceAll('"', '&quot;')}"` : `${name}={${JSON.stringify(value)}}`);

/** JSX for a component with the given props. Defaults are left out. */
export function generateUsage(id: ComponentId, props: ForcedProps) {
  const meta = componentRegistry[id];
  const known = meta.props.filter((p) => p.kind !== 'custom' && p.name !== 'children');
  const attrs = known.filter((p) => props[p.name] !== undefined && props[p.name] !== '' && props[p.name] !== p.default && !(p.name === 'iconPosition' && !props.icon)).map((p) => attr(p.name, props[p.name]));
  if (meta.codeProps) attrs.push(meta.codeProps);
  const children = props.children !== undefined ? String(props.children) : meta.codeChildren;
  const oneLine = `<${meta.name}${attrs.length ? ` ${attrs.join(' ')}` : ''}`;
  const open = oneLine.length > 64 ? `<${meta.name}\n${attrs.map((a) => `  ${a}`).join('\n')}\n` : oneLine;
  const broken = open.includes('\n');
  const body = children ? `${open}>${broken || children.startsWith('<') ? `\n  ${children}\n` : children}</${meta.name}>` : `${open}${broken ? '' : ' '}/>`;
  return `import { ${meta.name} } from '@/components-library/ui';\n\n${body}`;
}

/** CSS variables a component receives from its recipe. */
export const generateCss = (id: ComponentId, props: ForcedProps) =>
  `[data-forma='${id}'] {\n${Object.entries(resolveRecipe(id, props)).map(([slot, token]) => `  --${id}-${slot.replace(':', '-')}: ${cssVar(token)};`).join('\n')}\n}`;

const sources = import.meta.glob<string>('/src/components-library/ui/*.tsx', { query: '?raw', import: 'default' });
const files: Partial<Record<ComponentId, string>> = { radio: 'Radio' };

/** Loads the actual source file of a component. */
export const loadSource = (id: ComponentId) => sources[`/src/components-library/ui/${files[id] ?? componentRegistry[id].name}.tsx`]?.() ?? Promise.resolve('');

export type { ComponentDoc };
