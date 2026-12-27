import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarGroup, Badge, Button, Card, List, Stack, Stat, Tabs, Tag, Text, Timeline } from '@/components-library/ui';
import { people } from '@/mocks/library';
import { projects, projectTone } from '@/mocks/patterns';
import { activity } from '@/mocks/templates';
import { WorkspaceShell } from './WorkspaceShell';

export function ProfileTemplate() {
  const navigate = useNavigate();
  const [following, setFollowing] = useState(false);
  const [tab, setTab] = useState('projects');
  return (
    <WorkspaceShell active="profile" title="Profile" actions={<Button variant="secondary" icon="Settings" onClick={() => navigate('/templates/settings')}>Account settings</Button>}>
      <Stack gap={24}>
        <Card padding="large">
          <Stack direction="row" gap={24} align="center" wrap>
            <Avatar name="Marta Oliveira" size="xlarge" status="online" /><Stack gap={4} grow style={{ minWidth: 200 }}><Text variant="heading.large">Marta Oliveira</Text><Text tone="secondary">Design lead in Lisbon. Works on identity, documentation and design reviews.</Text></Stack>
            <Button variant={following ? 'secondary' : 'primary'} icon={following ? 'Check' : 'Plus'} aria-pressed={following} onClick={() => setFollowing(!following)}>{following ? 'Following' : 'Follow'}</Button>
          </Stack>
        </Card>
        <div className="l-main-aside">
          <Stack gap={20}>
            <Tabs label="Profile" value={tab} onChange={setTab} items={[{ value: 'projects', label: 'Projects', count: 4 }, { value: 'activity', label: 'Activity' }]} />
            {tab === 'projects' ? <List label="Projects" variant="contained" chevron items={projects.filter((p) => p.team === 'Brand' || p.owner === 'Marta Oliveira').slice(0, 4).map((p) => ({ id: p.id, title: p.name, description: p.team, icon: 'Folder', trailing: <Badge size="small" dot variant={projectTone[p.status]}>{p.status}</Badge>, onClick: () => navigate('/templates/detail') }))} /> : <Card><Timeline label="Activity" items={activity} /></Card>}
          </Stack>
          <Stack gap={24}>
            <Card><Stack direction="row" gap={40}><Stat variant="plain" label="Reviews" value="48" helper="this year" /><Stat variant="plain" label="Followers" value={following ? '129' : '128'} /></Stack></Card>
            <Card title="Skills"><Stack direction="row" gap={8} wrap>{['Identity', 'Documentation', 'Facilitation', 'Type design'].map((s) => <Tag key={s}>{s}</Tag>)}</Stack></Card>
            <Card title="Works with"><AvatarGroup names={people.slice(1)} max={4} /></Card>
          </Stack>
        </div>
      </Stack>
    </WorkspaceShell>
  );
}
