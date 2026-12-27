import { useState } from 'react';
import { Avatar, Breadcrumbs, Card, List, SidebarNavigation, Stack, Tabs, Text } from '@/components-library/ui';
import type { IconName } from '@/design-system/icons';
import { useWidth } from '@/hooks/useWidth';

const areas: Record<string, { icon: IconName; views: Record<string, string[]> }> = {
  Projects: { icon: 'Folder', views: { Active: ['Onboarding refresh', 'Search relevance', 'Offline mode'], Review: ['Billing migration', 'Annual report site'], Archived: ['Partner portal'] } },
  Files: { icon: 'FileText', views: { Recent: ['Launch plan', 'Interview notes'], Shared: ['Brand assets', 'Logo pack'] } },
  People: { icon: 'Users', views: { Members: ['Marta Oliveira', 'Jonas Weber', 'Aiko Tanaka'], Invited: ['Priya Nair'] } },
};

export function NavigationPattern() {
  const [ref, width] = useWidth<HTMLDivElement>(1040);
  const [area, setArea] = useState('Projects');
  const [view, setView] = useState('Active');
  const [item, setItem] = useState<string | null>(null);
  const go = (a: string, v = Object.keys(areas[a].views)[0], i: string | null = null) => { setArea(a); setView(v); setItem(i); };
  const { views, icon } = areas[area];
  return (
    <div ref={ref} className="l-shell" style={{ height: 560 }}>
      <SidebarNavigation label="Areas" variant={width < 760 ? 'collapsed' : 'expanded'} value={area} onChange={(v) => go(v)} header={<Avatar name="North Wind" decorative />} groups={[{ items: Object.entries(areas).map(([a, d]) => ({ value: a, label: a, icon: d.icon, badge: String(Object.values(d.views).flat().length) })) }]} />
      <div className="l-page">
        <Stack gap={24}>
          <Breadcrumbs items={[{ label: 'Northwind', onClick: () => go('Projects') }, { label: area, onClick: item ? () => go(area) : undefined }, ...(item ? [{ label: view, onClick: () => setItem(null) }, { label: item }] : [])]} />
          <Text variant="heading.xlarge">{item ?? area}</Text>
          {item ? <Card title={item} description={`${area}, ${view.toLowerCase()}`}><Text tone="secondary">The trail above keeps the way back visible at each level.</Text></Card>
            : <><Tabs label={`${area} views`} value={view} onChange={setView} items={Object.entries(views).map(([v, list]) => ({ value: v, label: v, count: list.length }))} /><List label={view} variant="divided" chevron items={views[view].map((title) => ({ id: title, title, icon, onClick: () => setItem(title) }))} /></>}
        </Stack>
      </div>
    </div>
  );
}
