import { useT } from '@/contexts/PreferencesContext';
import { cssVar, shadowLevels } from '@/design-system/tokens';
import { fmt } from '@/utils/format';
import { FoundationPage } from './FoundationPage';

export function Shadows() {
  const t = useT();
  const s = t.foundations.shadows;
  return (
    <FoundationPage id="shadows" intro={s.intro} usage={[{ title: t.inspector.recommended, items: [s.note] }]} boards={[
      { id: 'levels', title: s.scale, width: 1080, note: <p className="x-section-note">{s.note}</p>, content: (
        <div className="t-shadows">{([0, 1, 2, 3, 4] as const).filter((l) => l in shadowLevels).map((l) => <button key={l} type="button" className="t-cell" data-token={`shadow.level.${l}`}><i style={{ boxShadow: cssVar(`shadow.level.${l}`), background: l === 0 ? cssVar('color.background.primary') : cssVar('color.surface.raised') }}>{l}</i><strong>{fmt(s.level, { n: l })}</strong><small>shadow.level.{l}</small><span>{s.uses[l]}</span></button>)}</div>
      ) },
    ]} />
  );
}
