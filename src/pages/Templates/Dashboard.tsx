import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AvatarGroup, Button, Card, Chart, Checkbox, List, ProgressBar, Stack, Stat, Timeline } from '@/components-library/ui';
import { people } from '@/mocks/library';
import { activity, throughput, throughputSeries } from '@/mocks/templates';
import { WorkspaceShell } from './WorkspaceShell';

const goals = [['Launch onboarding refresh', 72, 'primary'], ['Migrate billing accounts', 45, 'warning'], ['Close accessibility audit', 100, 'success']] as const;

export function DashboardTemplate() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([['Review the billing plan', true], ['Reply to partner questions', false], ['Prepare the monthly update', false]] as [string, boolean][]);
  return (
    <WorkspaceShell active="dashboard" title="Good morning, Marta" description="Three projects need your attention this week." actions={<><Button variant="secondary" onClick={() => navigate('/templates/analytics')}>See analytics</Button><Button icon="Folder" onClick={() => navigate('/templates/listing')}>Open projects</Button></>}>
      <Stack gap={24}>
        <div className="l-four">
          <Stat label="Active projects" value="8" delta="2" trend="up" helper="since November" /><Stat label="In review" value="4" delta="1" trend="down" helper="since November" />
          <Stat label="Budget used" value="$214k" delta="6.2%" trend="up" helper="of $368k" /><Stat label="On-time delivery" value="91%" delta="0%" trend="flat" helper="since November" />
        </div>
        <div className="l-main-aside">
          <Card title="Work opened and closed" description="Tasks per month"><Chart label="Tasks opened and closed per month" variant="bar" data={throughput} category="month" series={throughputSeries} height={260} /></Card>
          <Card title="Goals" description="Fourth quarter"><Stack gap={20}>{goals.map(([label, value, variant]) => <ProgressBar key={label} label={label} value={value} variant={variant} showValue />)}</Stack></Card>
          <Card title="Recent activity"><Timeline label="Recent activity" size="small" items={activity} /></Card>
          <Card title="Your tasks" actions={<AvatarGroup names={people} max={3} size="small" />}><List label="Your tasks" items={tasks.map(([title, done], i) => ({ id: title, title, leading: <Checkbox ariaLabel={title} checked={done} onChange={(on) => setTasks(tasks.map((t, n) => (n === i ? [t[0], on] : t)))} /> }))} /></Card>
        </div>
      </Stack>
    </WorkspaceShell>
  );
}
