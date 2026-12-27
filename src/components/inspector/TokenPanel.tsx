import { Link } from 'react-router-dom';
import { usePreferences, useT, useFormat, type InspectorTab } from '@/contexts/PreferencesContext';
import { componentRegistry, components } from '@/design-system/components/registry';
import { cssVarName, getToken, resolveToken, textStyles, tokenAliases, tokenChain, type TextStyleName, type ThemeName, type TokenName } from '@/design-system/tokens';
import { recipeTokens } from '@/design-system/variants';
import type { Dictionary } from '@/locales';
import { contrast, formatHsl, formatRgb } from '@/utils/color';
import { CodeBlock, Group, Row, Rows, Swatch, TokenRow } from './parts';

const isHex = (v: string) => /^#[0-9A-F]{6}$/i.test(v);
const usedBy = (name: TokenName) => components.filter((c) => recipeTokens(c.id).includes(name));

/** Recommended use, derived from the group and the step or role in the token name. */
export function tokenPurpose(name: TokenName, t: Dictionary): string {
  const token = getToken(name)!;
  const [, group, role] = name.split('.');
  const f = t.foundations;
  if (token.category === 'color') {
    const step = Number(role);
    if (token.tier === 'primitive' && !Number.isNaN(step)) return f.colors.stepUse[step <= 100 ? 'low' : step <= 300 ? 'mid' : step <= 500 ? 'strong' : step <= 700 ? 'solid' : 'deep'];
    return f.colors.groups[group];
  }
  if (token.category === 'radius') return f.radius.uses[group];
  if (token.category === 'shadow') return f.shadows.uses[Number(role)];
  if (token.category === 'motion') return (group === 'duration' ? f.motion.durationUses : f.motion.easingUses)[role];
  if (token.category === 'breakpoint') return f.breakpoints.changes[group];
  if (token.category === 'spacing') { const v = Number(group); return f.spacing.uses[v <= 12 ? 'inside' : v <= 24 ? 'between' : 'sections'][1]; }
  if (token.category === 'typography') return f.typography.note;
  return f.spacing.rule;
}

function Preview({ name }: { name: TokenName }) {
  const { theme } = usePreferences();
  const t = useT();
  const { category } = getToken(name)!;
  const value = resolveToken(name, theme);
  if (category === 'color') return <div className="x-token-preview" data-kind="color" style={{ ['--swatch' as string]: value }} />;
  if (name in textStyles) return <div className="x-token-preview" style={{ font: `var(${cssVarName(name)})`, letterSpacing: `var(${cssVarName(name)}-tracking)` }}>{t.foundations.typography.sample}</div>;
  if (category === 'radius') return <div className="x-token-preview"><i style={{ width: 88, height: 64, borderRadius: value }} /></div>;
  if (category === 'shadow') return <div className="x-token-preview"><i style={{ width: 88, height: 56, border: 0, borderRadius: 12, background: 'var(--color-surface-raised)', boxShadow: value }} /></div>;
  if (category === 'spacing' || category === 'size') return <div className="x-token-preview"><i style={{ width: value, maxWidth: '100%', height: 32 }} /></div>;
  return <div className="x-token-preview" data-kind="text">{value}</div>;
}

export function TokenPanel({ name, tab }: { name: TokenName; tab: InspectorTab }) {
  const t = useT();
  const { theme } = usePreferences();
  const format = useFormat();
  const token = getToken(name)!;
  const value = resolveToken(name, theme);
  const color = token.category === 'color' && isHex(value) ? value : null;
  const aliases = tokenAliases(name);
  const users = usedBy(name);
  const style = textStyles[name as TextStyleName];
  const i = t.inspector;

  if (tab === 'code') {
    const css = cssVarName(name);
    const prop = { color: name.includes('text') ? 'color' : 'background', typography: 'font', spacing: 'padding', radius: 'border-radius', border: 'border-width', size: 'height', shadow: 'box-shadow', motion: name.includes('easing') ? 'transition-timing-function' : 'transition-duration', breakpoint: 'min-width' }[token.category];
    return <div className="x-stack"><CodeBlock language="css" title="CSS" code={`.element {\n  ${prop}: var(${css});\n}`} /><CodeBlock language="tsx" title="TSX" code={`import { cssVar, resolveToken } from '@/design-system/tokens';\n\n// 'var(${css})'\ncssVar('${name}');\n\n// '${value}'\nresolveToken('${name}', '${theme}');`} /></div>;
  }
  if (tab === 'usage') return (
    <>
      <Group title={i.recommended}><p className="x-lead">{tokenPurpose(name, t)}</p></Group>
      <Group title={i.usedByComponents}>{users.length ? <div className="x-chips">{users.map((c) => <Link key={c.id} className="x-chip" to={`/components/${c.id}`}>{componentRegistry[c.id].name}</Link>)}</div> : <p className="x-note">{i.notUsed}</p>}</Group>
    </>
  );
  if (tab === 'tokens') {
    const chain = tokenChain(name, theme).slice(1) as TokenName[];
    return (
      <>
        <Group title="Token"><TokenRow name={name} /></Group>
        {chain.length > 0 && <Group title={i.reference}>{chain.map((c) => <TokenRow key={c} name={c} />)}</Group>}
        {aliases.length > 0 && <Group title={i.referencedBy}>{aliases.map((a) => <TokenRow key={a.name} name={a.name} />)}</Group>}
      </>
    );
  }
  const ratios = color && [[i.contrastOnWhite, contrast(color, '#FFFFFF')], [i.contrastOnBlack, contrast(color, '#111318')]] as [string, number][];
  const grade = (r: number) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? `AA · ${i.largeText}` : i.fail);
  const themed = (['light', 'dark'] as ThemeName[]).map((th) => ({ th, value: resolveToken(name, th) }));
  return (
    <>
      <Preview name={name} />
      <Group title="Token"><Rows>
        <Row label={t.common.name} value={name} copy /><Row label={t.common.category} value={i.tokenGroups[token.category]} mono={false} /><Row label={i.tier} value={i[token.tier]} mono={false} />
        {!color && !style && <Row label={t.common.value} value={value} copy />}
        <Row label="CSS" value={cssVarName(name)} copy />
      </Rows></Group>
      {color && <Group title={i.format}><Rows><Row label="HEX" value={color} copy /><Row label="RGB" value={formatRgb(color)} copy /><Row label="HSL" value={formatHsl(color)} copy /></Rows></Group>}
      {style && <Group title={i.typography}><Rows><Row label={i.fontFamily} value={style.family === 'mono' ? 'Geist Mono' : 'Geist'} copy /><Row label={i.fontSize} value={`${style.size}px`} copy /><Row label={i.lineHeight} value={`${style.line}px`} copy /><Row label={i.fontWeight} value={t.foundations.typography.weightNames[style.weight]} mono={false} /><Row label={i.letterSpacing} value={`${style.tracking}em`} copy /></Rows></Group>}
      {ratios && <Group title={i.contrast}><Rows>{ratios.map(([label, r]) => <Row key={label} label={label} value={`${format.number(r, 2)}:1  ${grade(r)}`} />)}</Rows></Group>}
      {themed[0].value !== themed[1].value && <Group title={i.theme}><Rows>{themed.map(({ th, value: v }) => <Row key={th} label={i[th]}><span className="x-measured">{token.category === 'color' && <Swatch color={v} />}<span>{v}</span></span></Row>)}</Rows></Group>}
      {tab === 'properties' && <Group title={i.recommended}><p className="x-note">{tokenPurpose(name, t)}</p></Group>}
    </>
  );
}
