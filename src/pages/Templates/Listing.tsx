import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Badge, Button, ButtonGroup, Card, EmptyState, Pagination, SearchField, Select, Stack, Table, Tag, Text, type TableColumn } from '@/components-library/ui';
import { usd } from '@/mocks/library';
import { projects, projectTone, teams, type Project } from '@/mocks/patterns';
import { WorkspaceShell } from './WorkspaceShell';

const PAGE = 6;
const columns: TableColumn<Project>[] = [
  { key: 'name', header: 'Project', sortable: true, render: (p) => <Text variant="label.medium">{p.name}</Text> }, { key: 'team', header: 'Team', sortable: true }, { key: 'owner', header: 'Owner', sortable: true },
  { key: 'status', header: 'Status', sortable: true, render: (p) => <Badge size="small" dot variant={projectTone[p.status]}>{p.status}</Badge> }, { key: 'budget', header: 'Budget', align: 'end', sortable: true, render: (p) => usd(p.budget) },
];

export function ListingTemplate() {
  const navigate = useNavigate();
  const [view, setView] = useState('grid');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('any');
  const [team, setTeam] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const found = projects.filter((p) => (status === 'any' || p.status === status) && (!team || p.team === team) && p.name.toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.max(1, Math.ceil(found.length / PAGE)), at = Math.min(page, pages);
  const rows = found.slice((at - 1) * PAGE, at * PAGE);
  const open = () => navigate('/templates/detail');
  const clear = () => { setQuery(''); setStatus('any'); setTeam(null); setPage(1); };
  return (
    <WorkspaceShell active="listing" title="Projects" description="Everything your teams are working on.">
      <Stack gap={20}>
        <div className="l-toolbar">
          <div className="l-grow"><SearchField label="Search projects" placeholder="Search projects" value={query} onChange={(v) => { setQuery(v); setPage(1); }} /></div>
          <div style={{ width: 160 }}><Select ariaLabel="Status" value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={[{ value: 'any', label: 'Any status' }, ...['Active', 'Review', 'Archived'].map((s) => ({ value: s, label: s }))]} /></div>
          <div className="l-end"><ButtonGroup label="View" value={view} onChange={setView} items={[{ value: 'grid', label: 'Grid', icon: 'LayoutGrid' }, { value: 'table', label: 'Table', icon: 'List' }]} /></div>
        </div>
        <Stack direction="row" gap={8} wrap>{teams.map((t) => <Tag key={t} selected={team === t} onClick={() => { setTeam(team === t ? null : t); setPage(1); }}>{t}</Tag>)}</Stack>
        {!rows.length ? <EmptyState variant="search" title="No projects match" description="Remove a filter to see more." action={<Button variant="secondary" onClick={clear}>Clear filters</Button>} />
          : view === 'table' ? <Table label="Projects" columns={columns} rows={rows} onRowClick={open} />
            : <div className="l-three">{rows.map((p) => <Card key={p.id} title={p.name} description={p.team} actions={<Badge size="small" dot variant={projectTone[p.status]}>{p.status}</Badge>} onClick={open}><Stack direction="row" align="center" justify="space-between"><Stack direction="row" gap={8} align="center"><Avatar name={p.owner} size="small" decorative /><Text variant="body.small" tone="secondary">{p.owner}</Text></Stack><Text variant="label.medium" tabular>{usd(p.budget)}</Text></Stack></Card>)}</div>}
        <Pagination page={at} pages={pages} onChange={setPage} summary={`${found.length} ${found.length === 1 ? 'project' : 'projects'}`} />
      </Stack>
    </WorkspaceShell>
  );
}
