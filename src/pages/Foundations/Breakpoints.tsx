import { useT } from '@/contexts/PreferencesContext';
import { breakpoints } from '@/design-system/tokens';
import { fmt } from '@/utils/format';
import { FoundationPage } from './FoundationPage';

export function Breakpoints() {
  const t = useT();
  const b = t.foundations.breakpoints;
  const names = Object.keys(breakpoints) as (keyof typeof breakpoints)[];
  return (
    <FoundationPage id="breakpoints" intro={b.intro} usage={[{ title: b.container, items: [b.containerText] }]} boards={[
      { id: 'scale', title: b.scale, width: 880, content: <div className="t-breakpoints">{names.map((n) => <button key={n} type="button" className="t-breakpoint" data-token={`breakpoint.${n}`}><i style={{ width: `${(breakpoints[n] / 1536) * 100}%` }}><span>{fmt(b.from, { n: breakpoints[n] })}</span></i><strong>breakpoint.{n}</strong><span>{b.changes[n]}</span></button>)}</div> },
      { id: 'container', title: b.container, width: 880, note: <p className="x-section-note">{b.containerText}</p>, content: <div className="t-container-demo">{[100, 60, 34].map((w) => <div key={w} style={{ width: `${w}%` }}><div><i /><i /><i /></div></div>)}</div> },
    ]} />
  );
}
