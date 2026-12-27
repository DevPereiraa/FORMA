import { Icon } from '@/components-library/ui';
import { useCopy } from '@/contexts/FeedbackContext';
import { useFormat, usePreferences, useT } from '@/contexts/PreferencesContext';
import { useStage } from '@/contexts/StageContext';
import { tokenPurpose } from '@/components/inspector/TokenPanel';
import { cssVar, ramps, resolveToken, semanticColors, type RampName, type TokenName } from '@/design-system/tokens';
import { contrast, formatHsl, formatRgb } from '@/utils/color';
import { fmt } from '@/utils/format';
import { FoundationPage } from './FoundationPage';

/** Highest-contrast label color for a swatch. */
const ink = (hex: string) => (contrast(hex, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#111318');

function Ramp({ name }: { name: RampName }) {
  return (
    <div className="t-ramp">
      {Object.entries(ramps[name]).map(([step, hex]) => (
        <button key={step} type="button" className="t-swatch" data-token={`color.${name}.${step}`} aria-label={`color.${name}.${step} ${hex}`} style={{ background: hex, color: ink(hex) }}>
          <b>{step}</b><small>{hex}</small>
        </button>
      ))}
    </div>
  );
}

function Semantic({ group }: { group: string }) {
  const { theme } = usePreferences();
  const names = Object.keys(semanticColors).filter((n) => n.split('.')[1] === group) as TokenName[];
  return (
    <div className="t-semantics">
      {names.map((name) => <button key={name} type="button" className="t-semantic" data-token={name}><i style={{ background: cssVar(name) }} /><span>{name}<small>{resolveToken(name, theme)}</small></span></button>)}
    </div>
  );
}

/** Details of the selected color, on the page itself. */
function ColorDetails() {
  const t = useT();
  const format = useFormat();
  const copy = useCopy();
  const { theme } = usePreferences();
  const { selection } = useStage();
  const name: TokenName = selection?.kind === 'token' && selection.name.startsWith('color.') ? selection.name : 'color.primary.600';
  const value = resolveToken(name, theme);
  const hex = value.startsWith('#') ? value : null;
  const values: [string, string][] = hex ? [['HEX', hex], ['RGB', formatRgb(hex)], ['HSL', formatHsl(hex)]] : [['RGBA', value]];
  return (
    <div className="t-color-detail">
      <div className="t-color-sample" style={{ background: value, color: hex ? ink(hex) : undefined }}>Aa</div>
      <div>
        <h3>{name}</h3><p>{tokenPurpose(name, t)}</p>
        <div className="t-values">
          {values.map(([label, v]) => <button key={label} type="button" onClick={() => copy(v)} title={fmt(t.common.copyValue, { v })}><small>{label}</small><code>{v}</code><Icon name="Copy" size={13} /></button>)}
        </div>
        {hex && <p className="x-note">{t.inspector.contrastOnWhite} {format.number(contrast(hex, '#FFFFFF'), 2)}:1. {t.inspector.contrastOnBlack} {format.number(contrast(hex, '#111318'), 2)}:1.</p>}
      </div>
    </div>
  );
}

export function Colors() {
  const t = useT();
  const c = t.foundations.colors;
  const rampNames = Object.keys(ramps) as RampName[];
  const semanticGroups = ['background', 'surface', 'border', 'text', 'primary', 'secondary', 'success', 'warning', 'danger', 'information', 'chart'];
  return (
    <FoundationPage id="colors" intro={c.intro} usage={[{ title: t.inspector.recommended, items: [c.note, c.contrastNote] }]} boards={[
      { id: 'detail', title: t.inspector.colors, width: 880, content: <ColorDetails />, note: <p className="x-section-note">{c.rampsHint}</p> },
      { id: 'primitives', title: c.primitives, width: 1080, content: <div className="t-stack">{rampNames.map((r) => <div key={r}><div className="t-title"><strong>{c.names[r]}</strong><span>{c.groups[r]}</span></div><Ramp name={r} /></div>)}</div>, note: <p className="x-section-note">{c.contrastNote}</p> },
      { id: 'semantics', title: c.semantics, width: 1080, content: <div className="t-stack">{semanticGroups.map((g) => <div key={g}><div className="t-title"><strong>{c.names[g]}</strong><span>{c.groups[g]}</span></div><Semantic group={g} /></div>)}</div>, note: <p className="x-section-note">{c.note}</p> },
    ]} worldWidth={2300} />
  );
}
