import { useState } from 'react';
import { DocsPage } from '@/components/canvas/DocsView';
import { useSection } from '@/components/canvas/Workspace';
import { PageHeader } from '@/components/layout/PageParts';
import { useFormat, useT } from '@/contexts/PreferencesContext';
import { currentRelease, releases } from '@/design-system/changelog';
import type { ChangeKind } from '@/locales/en/changelog';
import { ReleaseItems } from './ReleaseItems';

export default function Changelog() {
  const t = useT();
  const format = useFormat();
  const c = t.changelog;
  const [kind, setKind] = useState<ChangeKind | 'all'>('all');
  const list = releases.filter((r) => kind === 'all' || r.kinds.includes(kind));
  useSection({ title: c.title, group: t.nav.groups.system, description: c.intro, facts: [[t.common.version, currentRelease.version], [t.common.updated, format.date(currentRelease.date)]] });
  return (
    <DocsPage>
      <PageHeader eyebrow={t.nav.groups.system} title={c.title} description={c.intro} />
      <div className="x-filterbar"><div className="x-chips" role="group" aria-label={c.filter}>{(['all', 'added', 'updated', 'fixed', 'deprecated'] as const).map((k) => <button key={k} type="button" className="x-chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{k === 'all' ? t.common.all : c.kinds[k]}</button>)}</div></div>
      <ol className="c-releases">
        {list.map((r) => (
          <li key={r.version}>
            <div><strong>{r.version}</strong><time dateTime={r.date}>{format.date(r.date)}</time>{r === currentRelease && <span className="c-latest">{c.latest}</span>}</div>
            <div><h2>{c.releases[r.version].title}</h2><ReleaseItems version={r.version} kind={kind} /></div>
          </li>
        ))}
      </ol>
    </DocsPage>
  );
}
