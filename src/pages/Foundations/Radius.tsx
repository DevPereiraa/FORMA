import { useT } from '@/contexts/PreferencesContext';
import { cssVar, radiusScale } from '@/design-system/tokens';
import { FoundationPage } from './FoundationPage';

export function Radius() {
  const t = useT();
  const r = t.foundations.radius;
  return (
    <FoundationPage id="radius" intro={r.intro} usage={[{ title: t.inspector.recommended, items: [r.nestedText] }]} boards={[
      { id: 'scale', title: r.scale, width: 880, content: <div className="t-tiles">{(Object.keys(radiusScale) as (keyof typeof radiusScale)[]).map((k) => <button key={k} type="button" className="t-cell" data-token={`radius.${k}`}><i className="t-corner" style={{ borderTopLeftRadius: cssVar(`radius.${k}`) }} /><strong>radius.{k}</strong><small>{radiusScale[k]}px</small><span>{r.uses[k]}</span></button>)}</div> },
      { id: 'nested', title: r.nested, width: 640, note: <p className="x-section-note">{r.nestedText}</p>, content: <div className="t-nested"><div data-token="radius.xlarge" style={{ borderRadius: cssVar('radius.xlarge'), padding: 8 }}><span>16</span><div data-token="radius.medium" style={{ borderRadius: cssVar('radius.medium') }}><span>16 − 8 = 8</span></div></div></div> },
    ]} />
  );
}
