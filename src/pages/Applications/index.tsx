import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Bullets } from '@/components/inspector/parts';
import { Workspace } from '@/components/canvas/Workspace';
import type { BoardDef } from '@/components/canvas/types';
import { deviceViewports, pageViewports } from '@/components/canvas/viewports';
import { ComponentChips } from '@/components/layout/ComponentChips';
import { PageHeader, PageNeighbors, Section } from '@/components/layout/PageParts';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { componentRegistry } from '@/design-system/components/registry';
import { applicationIds, type ApplicationId } from '@/design-system/patterns';
import NotFound from '../NotFound';
import { applicationScreens } from './screens';

export default function Applications() {
  const id = useParams().id as ApplicationId;
  return applicationIds.includes(id) ? <Page key={id} id={id} /> : <NotFound />;
}

function Page({ id }: { id: ApplicationId }) {
  const t = useT();
  const { prefs } = usePreferences();
  const doc = t.applicationDocs[id];
  const title = t.nav.applications[id];
  const phone = id === 'finance';
  const { width } = pageViewports[prefs.pageViewport];
  const device = deviceViewports[prefs.deviceViewport];
  const screens = applicationScreens[id];
  const boards = useMemo<BoardDef[]>(() => screens.map((s) => ({
    id: s.id, title: s.title, bleed: true, docs: 'scaled', content: s.content, width: phone ? device.width : width, height: phone ? device.height : undefined, device: phone,
    note: <div className="p-used"><span>{t.patterns.used}</span><ComponentChips ids={s.components} /></div>,
  })), [screens, phone, device, width, t]);
  return (
    <Workspace
      info={{ title, group: t.nav.groups.applications, description: doc.description, usage: [{ title: t.applications.flow, items: doc.flow }, ...screens.map((s) => ({ title: `${s.title}: ${t.patterns.used.toLowerCase()}`, items: [s.components.map((c) => componentRegistry[c].name).join(', ')] }))] }}
      boards={boards} viewports={phone ? 'device' : 'page'} worldWidth={99999}
      header={<><PageHeader eyebrow={t.nav.groups.applications} title={title} description={doc.description} /><Section title={t.applications.flow}><Bullets items={doc.flow} /></Section></>}
    ><PageNeighbors /></Workspace>
  );
}
