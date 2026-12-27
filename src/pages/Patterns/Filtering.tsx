import { useState } from 'react';
import { Avatar, Badge, Button, EmptyState, List, MultiSelect, SearchField, Slider, Stack, Tag, Text } from '@/components-library/ui';
import { usd } from '@/mocks/library';
import { projects, projectTone, teams } from '@/mocks/patterns';

const MAX = 80;

export function FilteringPattern() {
  const [query, setQuery] = useState('');
  const [team, setTeam] = useState<string[]>(['Mobile', 'Brand']);
  const [budget, setBudget] = useState<[number, number]>([0, MAX]);
  const rows = projects.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()) && (!team.length || team.includes(p.team)) && p.budget >= budget[0] * 1000 && p.budget <= budget[1] * 1000);
  const ranged = budget[0] > 0 || budget[1] < MAX;
  const clear = () => { setQuery(''); setTeam([]); setBudget([0, MAX]); };
  return (
    <div className="l-aside-start">
      <Stack gap={24}>
        <SearchField label="Search projects" placeholder="Search projects" value={query} onChange={setQuery} />
        <MultiSelect label="Team" options={teams.map((t) => ({ value: t, label: t }))} value={team} onChange={setTeam} placeholder="Any team" />
        <Slider label="Budget" variant="range" max={MAX} step={5} value={budget} onChange={(v) => setBudget(v as [number, number])} format={(v) => `$${v}k`} />
      </Stack>
      <Stack gap={16}>
        <Stack direction="row" gap={8} align="center" wrap style={{ minHeight: 32 }}>
          <span role="status"><Text variant="label.medium">{rows.length} {rows.length === 1 ? 'project' : 'projects'}</Text></span>
          {query.trim() && <Tag onRemove={() => setQuery('')}>{`“${query.trim()}”`}</Tag>}
          {team.map((t) => <Tag key={t} onRemove={() => setTeam(team.filter((x) => x !== t))}>{t}</Tag>)}
          {ranged && <Tag onRemove={() => setBudget([0, MAX])}>{`$${budget[0]}k to $${budget[1]}k`}</Tag>}
          {(query.trim() || team.length > 0 || ranged) && <Button variant="link" size="small" onClick={clear}>Clear all</Button>}
        </Stack>
        {rows.length ? <List label="Projects" variant="divided" items={rows.map((p) => ({ id: p.id, title: p.name, description: `${p.team}, ${usd(p.budget)}`, leading: <Avatar name={p.owner} decorative />, trailing: <Badge size="small" dot variant={projectTone[p.status]}>{p.status}</Badge> }))} />
          : <EmptyState variant="search" title="No projects match these filters" description="Widen the budget or remove a team." action={<Button variant="secondary" onClick={clear}>Clear filters</Button>} />}
      </Stack>
    </div>
  );
}
