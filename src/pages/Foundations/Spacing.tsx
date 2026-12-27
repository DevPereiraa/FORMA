import { useT } from '@/contexts/PreferencesContext';
import { cssVar, spacingScale, type SpacingStep } from '@/design-system/tokens';
import { FoundationPage } from './FoundationPage';

const Gap = ({ step, vertical }: { step: SpacingStep; vertical?: boolean }) => <button type="button" className="t-gap" data-token={`spacing.${step}`} data-vertical={vertical || undefined} style={vertical ? { height: step } : { width: step }}><small>{step}</small></button>;

export function Spacing() {
  const t = useT();
  const s = t.foundations.spacing;
  return (
    <FoundationPage id="spacing" intro={s.intro} usage={[{ title: t.inspector.recommended, items: [s.rule, ...Object.values(s.uses).map(([a, b]) => `${a}: ${b}`)] }]} boards={[
      { id: 'scale', title: s.scale, width: 720, content: <div className="t-rows">{spacingScale.map((v) => <button key={v} type="button" className="t-row" data-token={`spacing.${v}`}><code>spacing.{v}</code><span>{v}px</span><i style={{ width: cssVar(`spacing.${v}`) }} /></button>)}</div> },
      { id: 'usage', title: s.usage, width: 720, note: <p className="x-section-note">{s.rule}</p>, content: (
        <div className="t-usage">
          <figure><div className="t-usage-demo"><div className="t-chip-demo"><Gap step={12} /><i className="t-block" style={{ width: 16, height: 16 }} /><Gap step={8} /><i className="t-block" style={{ width: 84, height: 10 }} /><Gap step={12} /></div></div><figcaption><strong>{s.uses.inside[0]}</strong>{s.uses.inside[1]}</figcaption></figure>
          <figure><div className="t-usage-demo"><i className="t-block" style={{ width: '100%', height: 32 }} /><Gap step={16} vertical /><i className="t-block" style={{ width: '100%', height: 32 }} /></div><figcaption><strong>{s.uses.between[0]}</strong>{s.uses.between[1]}</figcaption></figure>
          <figure><div className="t-usage-demo"><i className="t-block" style={{ width: '100%', height: 40 }} /><Gap step={48} vertical /><i className="t-block" style={{ width: '100%', height: 40 }} /></div><figcaption><strong>{s.uses.sections[0]}</strong>{s.uses.sections[1]}</figcaption></figure>
        </div>
      ) },
    ]} />
  );
}
