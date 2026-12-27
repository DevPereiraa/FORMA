import { ramps, type PrimitiveColorName } from './primitives';
import {
  borderWidths, breakpoints, durations, easings, radiusScale, shadowLevels, sizes, spacingScale, type SpacingStep,
} from './scales';
import { semanticColors, type SemanticColorName } from './semantic';
import { fontFamilies, fontSizes, fontWeights, textStyles, type TextStyleName } from './typography';

export type ThemeName = 'light' | 'dark';

export type TokenName =
  | PrimitiveColorName
  | SemanticColorName
  | TextStyleName
  | `spacing.${SpacingStep}`
  | `radius.${keyof typeof radiusScale}`
  | `border.width.${keyof typeof borderWidths}`
  | `size.${keyof typeof sizes}`
  | `shadow.level.${keyof typeof shadowLevels}`
  | `motion.duration.${keyof typeof durations}`
  | `motion.easing.${keyof typeof easings}`
  | `breakpoint.${keyof typeof breakpoints}`
  | `font.family.${keyof typeof fontFamilies}`
  | `font.weight.${keyof typeof fontWeights}`
  | `font.size.${(typeof fontSizes)[number]}`;

export type TokenCategory =
  | 'color' | 'typography' | 'spacing' | 'radius' | 'border' | 'size' | 'shadow' | 'motion' | 'breakpoint';

export interface TokenDef {
  name: TokenName;
  category: TokenCategory;
  tier: 'primitive' | 'semantic';
  /** Raw value, or the name of another token. */
  value: Record<ThemeName, string>;
}

const same = (v: string | number) => ({ light: String(v), dark: String(v) });
const list: TokenDef[] = [];
const add = (name: string, category: TokenCategory, tier: TokenDef['tier'], value: TokenDef['value']) =>
  list.push({ name: name as TokenName, category, tier, value });

for (const [ramp, steps] of Object.entries(ramps))
  for (const [step, hex] of Object.entries(steps)) add(`color.${ramp}.${step}`, 'color', 'primitive', same(hex));
for (const [name, [light, dark]] of Object.entries(semanticColors)) add(name, 'color', 'semantic', { light, dark });
for (const [k, v] of Object.entries(fontFamilies)) add(`font.family.${k}`, 'typography', 'primitive', same(v));
for (const [k, v] of Object.entries(fontWeights)) add(`font.weight.${k}`, 'typography', 'primitive', same(v));
for (const v of fontSizes) add(`font.size.${v}`, 'typography', 'primitive', same(`${v}px`));
for (const [k, s] of Object.entries(textStyles))
  add(k, 'typography', 'semantic', same(`${fontWeights[s.weight]} ${s.size}px/${s.line}px Geist${s.family === 'mono' ? ' Mono' : ''}`));
for (const v of spacingScale) add(`spacing.${v}`, 'spacing', 'primitive', same(`${v}px`));
for (const [k, v] of Object.entries(radiusScale)) add(`radius.${k}`, 'radius', 'primitive', same(`${v}px`));
for (const [k, v] of Object.entries(borderWidths)) add(`border.width.${k}`, 'border', 'primitive', same(`${v}px`));
for (const [k, v] of Object.entries(sizes)) add(`size.${k}`, 'size', 'primitive', same(`${v}px`));
for (const [k, [light, dark]] of Object.entries(shadowLevels)) add(`shadow.level.${k}`, 'shadow', 'primitive', { light, dark });
for (const [k, v] of Object.entries(durations)) add(`motion.duration.${k}`, 'motion', 'primitive', same(`${v}ms`));
for (const [k, v] of Object.entries(easings)) add(`motion.easing.${k}`, 'motion', 'primitive', same(v));
for (const [k, v] of Object.entries(breakpoints)) add(`breakpoint.${k}`, 'breakpoint', 'primitive', same(`${v}px`));

export const tokens: readonly TokenDef[] = list;
const byName = new Map<string, TokenDef>(list.map((t) => [t.name, t]));

export const getToken = (name: string) => byName.get(name);
export const isToken = (name: string): name is TokenName => byName.has(name);

/** `color.text.primary` → `--color-text-primary` */
export const cssVarName = (name: string) => `--${name.replaceAll('.', '-')}`;
export const cssVar = (name: TokenName) => `var(${cssVarName(name)})`;

/** Follows aliases down to the raw value. */
export function resolveToken(name: string, theme: ThemeName): string {
  const token = byName.get(name);
  if (!token) return name;
  const value = token.value[theme];
  return byName.has(value) ? resolveToken(value, theme) : value;
}

/** The chain of names from a token to its primitive, e.g. [color.primary, color.primary.600]. */
export function tokenChain(name: string, theme: ThemeName): string[] {
  const next = byName.get(name)?.value[theme];
  return next && byName.has(next) ? [name, ...tokenChain(next, theme)] : [name];
}

/** Semantic tokens that point at the given token in either theme. */
export const tokenAliases = (name: string) =>
  tokens.filter((t) => t.value.light === name || t.value.dark === name);

function declarations(theme: ThemeName, onlyThemed: boolean) {
  return list
    .filter((t) => !onlyThemed || t.value.light !== t.value.dark)
    .map((t) => {
      const v = t.value[theme];
      const style = textStyles[t.name as TextStyleName];
      if (style) {
        const font = `var(--font-weight-${style.weight}) var(--font-size-${style.size})/${style.line}px var(--font-family-${style.family})`;
        return `${cssVarName(t.name)}:${font};${cssVarName(t.name)}-tracking:${style.tracking}em;`;
      }
      return `${cssVarName(t.name)}:${byName.has(v) ? `var(${cssVarName(v)})` : v};`;
    })
    .join('');
}

/** Generates the stylesheet that exposes every token as a CSS custom property. */
export const buildTokenStylesheet = () =>
  `:root{color-scheme:light;${declarations('light', false)}}:root[data-theme="dark"]{color-scheme:dark;${declarations('dark', true)}}`;

export function injectTokens() {
  const style = document.createElement('style');
  style.id = 'forma-tokens';
  style.textContent = buildTokenStylesheet();
  document.head.prepend(style);
}

export * from './primitives';
export * from './scales';
export * from './semantic';
export * from './typography';
