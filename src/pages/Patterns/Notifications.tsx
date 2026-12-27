import { useState } from 'react';
import { Avatar, Badge, Button, EmptyState, IconButton, List, Popover, Stack, Text, TopNavigation } from '@/components-library/ui';

const initial = [
  { id: '1', person: 'Jonas Weber', title: 'Jonas commented on Billing migration', time: '4 minutes ago', unread: true },
  { id: '2', person: 'Aiko Tanaka', title: 'Aiko shared Onboarding refresh with you', time: '1 hour ago', unread: true },
  { id: '3', person: 'Marta Oliveira', title: 'Marta approved Icon guidelines', time: 'Yesterday', unread: false },
];

export function NotificationsPattern() {
  const [items, setItems] = useState(initial);
  const [opened, setOpened] = useState<(typeof initial)[number] | null>(null);
  const unread = items.filter((i) => i.unread).length;
  const read = (id: string) => { setItems(items.map((i) => (i.id === id ? { ...i, unread: false } : i))); setOpened(items.find((i) => i.id === id)!); };
  return (
    <Stack gap={32}>
      <TopNavigation brand="Northwind" brandIcon="Layers" actions={(
        <Popover title="Notifications" placement="bottom" trigger={<IconButton icon="Bell" label={unread ? `Notifications, ${unread} unread` : 'Notifications'} />}>
          <Stack gap={12}>
            <Stack direction="row" align="center" justify="space-between"><Text variant="caption" tone="secondary">{unread ? `${unread} unread` : 'All caught up'}</Text>{unread > 0 && <Button variant="link" size="small" onClick={() => setItems(items.map((i) => ({ ...i, unread: false })))}>Mark all as read</Button>}</Stack>
            {items.length ? <List label="Notifications" items={items.map((i) => ({ id: i.id, title: i.title, description: i.time, leading: <Avatar name={i.person} decorative />, trailing: i.unread ? <Badge size="small" variant="primary">New</Badge> : undefined, onClick: () => read(i.id) }))} /> : <EmptyState size="small" icon="Bell" title="Nothing new" />}
          </Stack>
        </Popover>
      )} />
      {opened ? <EmptyState icon="MessageSquare" title={opened.title} description={`Received ${opened.time.toLowerCase()} and marked as read.`} action={<Button variant="secondary" onClick={() => { setOpened(null); setItems(initial); }}>Reset example</Button>} /> : <EmptyState icon="Bell" title="Open the bell to see recent events" description="Two of them are waiting for you." />}
    </Stack>
  );
}
