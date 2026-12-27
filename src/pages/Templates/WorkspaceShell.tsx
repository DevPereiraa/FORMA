import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Drawer, IconButton, List, SidebarNavigation, Stack, Text, TopNavigation, type SidebarItem } from '@/components-library/ui';
import { useWidth } from '@/hooks/useWidth';

const groups: { heading?: string; items: SidebarItem[] }[] = [
  { items: [{ value: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' }, { value: 'analytics', label: 'Analytics', icon: 'ChartLine' }, { value: 'listing', label: 'Projects', icon: 'Folder', badge: '12' }] },
  { heading: 'Workspace', items: [{ value: 'users', label: 'Members', icon: 'Users' }, { value: 'settings', label: 'Settings', icon: 'Settings' }, { value: 'profile', label: 'Your profile', icon: 'CircleUser' }] },
];

interface WorkspaceShellProps { active: string; title: string; description?: string; actions?: ReactNode; children: ReactNode }

/** Frame shared by the workspace templates. The navigation opens the other templates. */
export function WorkspaceShell({ active, title, description, actions, children }: WorkspaceShellProps) {
  const [ref, width] = useWidth<HTMLDivElement>(1440);
  const [menu, setMenu] = useState(false);
  const navigate = useNavigate();
  const go = (id: string) => { setMenu(false); navigate(`/templates/${id}`); };
  const stacked = width < 640;
  return (
    <div ref={ref} className="l-shell" data-stacked={stacked || undefined}>
      {stacked ? <TopNavigation brand="Northwind" brandIcon="Layers" actions={<IconButton icon="Menu" label="Open menu" onClick={() => setMenu(true)} />} />
        : <SidebarNavigation label="Workspace" variant={width < 1024 ? 'collapsed' : 'expanded'} groups={groups} value={active} onChange={go} header={width < 1024 ? <Avatar name="North Wind" decorative /> : <Stack direction="row" gap={12} align="center"><Avatar name="North Wind" decorative /><Text variant="heading.xsmall">Northwind</Text></Stack>} />}
      <div className="l-page">
        <div className="l-title"><Stack gap={4}><Text variant="heading.xlarge">{title}</Text>{description && <Text tone="secondary">{description}</Text>}</Stack>{actions && <Stack direction="row" gap={8} wrap>{actions}</Stack>}</div>
        {children}
      </div>
      <Drawer open={menu} onClose={() => setMenu(false)} title="Menu" placement="left"><List label="Workspace" items={groups.flatMap((g) => g.items).map((i) => ({ id: i.value, title: i.label, icon: i.icon, onClick: () => go(i.value) }))} /></Drawer>
    </div>
  );
}
