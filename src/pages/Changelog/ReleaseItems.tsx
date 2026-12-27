import { useT } from '@/contexts/PreferencesContext';
import { releases } from '@/design-system/changelog';
import type { ChangeKind } from '@/locales/en/changelog';

export function ReleaseItems({ version, kind }: { version: string; kind?: ChangeKind | 'all' }) {
  const { changelog } = useT();
  const { kinds } = releases.find((r) => r.version === version)!;
  return (
    <ul className="c-items">
      {changelog.releases[version].items.map((text, i) => (!kind || kind === 'all' || kinds[i] === kind) && <li key={text}><span className="c-kind" data-kind={kinds[i]}>{changelog.kinds[kinds[i]]}</span>{text}</li>)}
    </ul>
  );
}
