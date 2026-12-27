import type { ReactNode } from 'react';
import { Workspace } from '@/components/canvas/Workspace';
import type { BoardDef } from '@/components/canvas/types';
import { PageHeader, PageNeighbors } from '@/components/layout/PageParts';
import { useT } from '@/contexts/PreferencesContext';

interface FoundationPageProps { id: keyof ReturnType<typeof useT>['nav']['foundations']; intro: string; boards: BoardDef[]; usage?: { title: string; items: string[] }[]; children?: ReactNode; worldWidth?: number }

export function FoundationPage({ id, intro, boards, usage, children, worldWidth = 1960 }: FoundationPageProps) {
  const t = useT();
  const title = t.nav.foundations[id];
  return (
    <Workspace info={{ title, group: t.nav.groups.foundations, description: intro, usage: usage ?? [{ title: t.inspector.recommended, items: [intro] }] }} boards={boards} worldWidth={worldWidth} header={<PageHeader eyebrow={t.nav.groups.foundations} title={title} description={intro} />}>
      {children}
      <PageNeighbors />
    </Workspace>
  );
}
