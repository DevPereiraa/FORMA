import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Badge, Breadcrumbs, Button, Card, DropdownMenu, IconButton, List, ProgressBar, Stack, Stat, Tabs, Text, Textarea, Timeline, useToasts } from '@/components-library/ui';
import { activity } from '@/mocks/templates';
import { WorkspaceShell } from './WorkspaceShell';

export function DetailTemplate() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('overview');
  const [status, setStatus] = useState<'Review' | 'Approved'>('Review');
  const [draft, setDraft] = useState('');
  const [comments, setComments] = useState([{ id: '1', who: 'Jonas Weber', text: 'The invoices from 2024 are ready to move. I need a decision on the tax fields.' }, { id: '2', who: 'Priya Nair', text: 'Two customers asked for the old PDF layout. I added both cases to the plan.' }]);
  const toasts = useToasts();
  const send = () => { setComments([...comments, { id: String(comments.length + 1), who: 'Marta Oliveira', text: draft.trim() }]); setDraft(''); };
  return (
    <WorkspaceShell active="listing" title="Billing migration" description="Move every account to the new billing service before the end of the year." actions={(
      <>
        <DropdownMenu label="Project actions" placement="bottom-end" trigger={<IconButton icon="Ellipsis" label="Project actions" variant="secondary" />} items={[{ id: 'copy', label: 'Copy link', icon: 'Copy', onSelect: () => { void navigator.clipboard?.writeText('https://northwind.example/projects/billing-migration'); toasts.push({ variant: 'success', title: 'Link copied' }); } }, { id: 'review', label: 'Return to review', icon: 'RotateCcw', disabled: status === 'Review', onSelect: () => setStatus('Review') }]} />
        <Button icon="Check" state={status === 'Approved' ? 'disabled' : 'default'} onClick={() => { setStatus('Approved'); toasts.push({ variant: 'success', title: 'Project approved' }); }}>{status === 'Approved' ? 'Approved' : 'Approve'}</Button>
      </>
    )}>
      <Stack gap={24}>
        <Breadcrumbs items={[{ label: 'Projects', onClick: () => navigate('/templates/listing') }, { label: 'Platform', onClick: () => navigate('/templates/listing') }, { label: 'Billing migration' }]} />
        <div className="l-main-aside">
          <Stack gap={24}>
            <Tabs label="Project" value={tab} onChange={setTab} items={[{ value: 'overview', label: 'Overview' }, { value: 'comments', label: 'Comments', count: comments.length }, { value: 'history', label: 'History' }]} />
            {tab === 'overview' && <><div className="l-three"><Stat label="Accounts moved" value="1,284" helper="of 2,850" /><Stat label="Budget used" value="$41k" helper="of $64k" /><Stat label="Days left" value="23" helper="until Dec 31" /></div><Card title="Scope"><Stack gap={16}><Text>Accounts move in four waves, from the smallest to the largest. Each wave starts only after a full billing cycle without errors.</Text><ProgressBar label="Wave 2 of 4" value={45} showValue /></Stack></Card></>}
            {tab === 'comments' && <Card><Stack gap={20}><List label="Comments" variant="divided" items={comments.map((c) => ({ id: c.id, title: c.who, description: c.text, leading: <Avatar name={c.who} decorative /> }))} /><Textarea label="Add a comment" value={draft} onChange={setDraft} rows={3} /><div><Button state={draft.trim() ? 'default' : 'disabled'} onClick={send}>Send comment</Button></div></Stack></Card>}
            {tab === 'history' && <Card><Timeline label="History" items={activity} /></Card>}
          </Stack>
          <Card title="Details"><List label="Details" variant="divided" items={[
            { id: 'status', title: 'Status', trailing: <Badge size="small" dot variant={status === 'Review' ? 'warning' : 'success'}>{status}</Badge> }, { id: 'owner', title: 'Owner', trailing: <Text variant="body.small" tone="secondary">Jonas Weber</Text> },
            { id: 'team', title: 'Team', trailing: <Text variant="body.small" tone="secondary">Platform</Text> }, { id: 'due', title: 'Due', trailing: <Text variant="body.small" tone="secondary">Dec 31, 2026</Text> },
          ]} /></Card>
        </div>
      </Stack>
      {toasts.region}
    </WorkspaceShell>
  );
}
