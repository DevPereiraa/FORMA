import { useParams } from 'react-router-dom';
import { Bullets } from '@/components/inspector/parts';
import { Workspace } from '@/components/canvas/Workspace';
import type { BoardDef } from '@/components/canvas/types';
import { ComponentChips } from '@/components/layout/ComponentChips';
import { PageHeader, PageNeighbors } from '@/components/layout/PageParts';
import { useT } from '@/contexts/PreferencesContext';
import { patternGroups, patterns, type PatternGroup, type PatternId } from '@/design-system/patterns';
import { componentsIn } from '@/design-system/specifications/usage';
import NotFound from '../NotFound';
import { patternViews } from './views';

function PatternNote({ id }: { id: PatternId }) {
  const t = useT();
  const doc = t.patternDocs[id];
  return (
    <div className="p-note">
      <p>{doc.description}</p>
      <div className="x-guides"><div><h3>{t.patterns.behavior}</h3><Bullets items={doc.rules} /></div><div><h3>{t.patterns.when}</h3><p>{doc.when}</p><h3>{t.patterns.accessibility}</h3><Bullets items={doc.a11y} /></div></div>
      <h3>{t.patterns.used}</h3><ComponentChips ids={componentsIn(patternViews[id].path)} />
    </div>
  );
}

export default function Patterns() {
  const group = useParams().group as PatternGroup;
  return patternGroups.includes(group) ? <Page key={group} group={group} /> : <NotFound />;
}

function Page({ group }: { group: PatternGroup }) {
  const t = useT();
  const list = patterns.filter((p) => p.group === group);
  const title = t.nav.patterns[group];
  const boards: BoardDef[] = list.map(({ id, width }) => {
    const { View, height, bleed } = patternViews[id];
    return { id, title: t.patternDocs[id].name, width, height, bleed, content: <div lang="en"><View /></div>, note: <PatternNote id={id} /> };
  });
  return (
    <Workspace
      info={{ title, group: t.nav.groups.patterns, description: list.map((p) => t.patternDocs[p.id].description).join(' '), usage: list.flatMap(({ id }) => { const d = t.patternDocs[id]; return [{ title: `${d.name}: ${t.patterns.when.toLowerCase()}`, items: [d.when] }, { title: `${d.name}: ${t.patterns.behavior.toLowerCase()}`, items: d.rules }, { title: `${d.name}: ${t.patterns.accessibility.toLowerCase()}`, items: d.a11y }]; }) }}
      boards={boards} worldWidth={1500} header={<PageHeader eyebrow={t.nav.groups.patterns} title={title} description={t.patterns.intro} />}
    ><PageNeighbors /></Workspace>
  );
}
