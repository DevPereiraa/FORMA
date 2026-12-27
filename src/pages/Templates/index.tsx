import { useParams } from 'react-router-dom';
import { Workspace } from '@/components/canvas/Workspace';
import { pageViewports } from '@/components/canvas/viewports';
import { ComponentChips } from '@/components/layout/ComponentChips';
import { PageHeader, PageNeighbors, Section } from '@/components/layout/PageParts';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { templateIds, type TemplateId } from '@/design-system/patterns';
import { componentsIn } from '@/design-system/specifications/usage';
import NotFound from '../NotFound';
import { templateViews } from './views';

export default function Templates() {
  const id = useParams().id as TemplateId;
  return templateIds.includes(id) ? <Page key={id} id={id} /> : <NotFound />;
}

function Page({ id }: { id: TemplateId }) {
  const t = useT();
  const { prefs } = usePreferences();
  const { View, path } = templateViews[id];
  const title = t.nav.templates[id], description = t.templateDocs[id];
  const { width } = pageViewports[prefs.pageViewport];
  return (
    <Workspace
      info={{ title, group: t.nav.groups.templates, description, usage: [{ title: t.templates.structure, items: [description, t.foundations.breakpoints.containerText] }] }} viewports="page"
      boards={[{ id, title, width, bleed: true, docs: 'scaled', content: <div className="l-screen"><View /></div> }]}
      header={<PageHeader eyebrow={t.nav.groups.templates} title={title} description={description} />}
    >
      <Section title={t.templates.used}><ComponentChips ids={componentsIn(path)} /></Section>
      <PageNeighbors />
    </Workspace>
  );
}
