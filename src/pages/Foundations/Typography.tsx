import type { CSSProperties } from 'react';
import { useT } from '@/contexts/PreferencesContext';
import { cssVar, cssVarName, fontFamilies, fontSizes, fontWeights, textStyleRoles, textStyles, type TextStyleName, type TokenName } from '@/design-system/tokens';
import { FoundationPage } from './FoundationPage';

const styleOf = (name: TextStyleName): CSSProperties => ({ font: cssVar(name), letterSpacing: `var(${cssVarName(name)}-tracking)`, textTransform: textStyles[name].uppercase ? 'uppercase' : undefined });
const token = (name: TokenName) => name;

export function Typography() {
  const t = useT();
  const y = t.foundations.typography;
  return (
    <FoundationPage id="typography" intro={y.intro} usage={[{ title: t.inspector.recommended, items: [y.note] }]} boards={[
      { id: 'families', title: y.families, width: 880, content: (
        <div className="t-families">{(Object.keys(fontFamilies) as ('sans' | 'mono')[]).map((f) => (
          <button key={f} type="button" className="t-cell" data-token={token(`font.family.${f}`)} style={{ fontFamily: cssVar(`font.family.${f}`) }}><b>Aa</b><strong>{f === 'sans' ? 'Geist' : 'Geist Mono'}</strong><span>{y[f]}</span><small>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789</small></button>
        ))}</div>
      ) },
      { id: 'weights', title: y.weights, width: 880, content: <div className="t-weights">{(Object.keys(fontWeights) as (keyof typeof fontWeights)[]).map((w) => <button key={w} type="button" className="t-cell" data-token={token(`font.weight.${w}`)}><b style={{ fontWeight: fontWeights[w] }}>Aa</b><span>{y.weightNames[w]}<small>{fontWeights[w]}</small></span></button>)}</div> },
      { id: 'sizes', title: y.sizes, width: 880, content: <div className="t-sizes">{fontSizes.map((s) => <button key={s} type="button" className="t-cell" data-token={token(`font.size.${s}`)}><b style={{ fontSize: s }}>A</b><small>{s}</small></button>)}</div> },
      { id: 'styles', title: y.scale, width: 1080, note: <p className="x-section-note">{y.note}</p>, content: (
        <div className="t-styles">{(Object.keys(textStyles) as TextStyleName[]).map((name) => {
          const s = textStyles[name];
          return (
            <button key={name} type="button" className="t-style" data-token={name}>
              <span className="t-style-name">{textStyleRoles[name]}<small>{name}</small></span>
              <span className="t-style-sample" style={styleOf(name)}>{y.sample}</span>
              <span className="t-style-spec"><i>{y.size} <b>{s.size}</b></i><i>{y.lineHeight} <b>{s.line}</b></i><i>{y.weight} <b>{fontWeights[s.weight]}</b></i><i>{y.tracking} <b>{s.tracking}em</b></i></span>
            </button>
          );
        })}</div>
      ) },
    ]} />
  );
}
