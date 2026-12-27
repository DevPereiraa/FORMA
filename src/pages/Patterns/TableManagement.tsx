import { useState } from 'react';
import { Avatar, Badge, Button, DropdownMenu, EmptyState, Pagination, SearchField, Stack, Table, Text, useToasts, type TableColumn } from '@/components-library/ui';
import { members, memberTone, type Member } from '@/mocks/patterns';

const PAGE = 6;
const columns: TableColumn<Member>[] = [
  { key: 'name', header: 'Member', sortable: true, render: (m) => <Stack direction="row" gap={12} align="center"><Avatar name={m.name} decorative /><Stack gap={0}><Text variant="label.medium">{m.name}</Text><Text variant="caption" tone="secondary">{m.email}</Text></Stack></Stack> },
  { key: 'role', header: 'Role', sortable: true },
  { key: 'status', header: 'Status', sortable: true, render: (m) => <Badge size="small" dot variant={memberTone[m.status]}>{m.status}</Badge> },
  { key: 'lastSeen', header: 'Last seen' },
];

export function TablePattern() {
  const [rows, setRows] = useState(members);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const toasts = useToasts(8000);
  const found = rows.filter((m) => `${m.name} ${m.email} ${m.role}`.toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.max(1, Math.ceil(found.length / PAGE));
  const at = Math.min(page, pages);
  const visible = found.slice((at - 1) * PAGE, at * PAGE);
  const plural = selected.length === 1 ? 'member' : 'members';

  const archive = () => {
    const before = rows;
    setRows(rows.filter((m) => !selected.includes(m.id)));
    toasts.push({ variant: 'success', title: `${selected.length} ${plural} archived`, actionLabel: 'Undo', onAction: () => setRows(before) });
    setSelected([]);
  };
  const setRole = (role: Member['role']) => {
    setRows(rows.map((m) => (selected.includes(m.id) ? { ...m, role } : m)));
    toasts.push({ variant: 'success', title: `${selected.length} ${plural} changed to ${role}` });
    setSelected([]);
  };
  return (
    <Stack gap={16}>
      <Stack direction="row" gap={12} align="center" justify="space-between" wrap style={{ minHeight: 40 }}>
        {selected.length ? (
          <>
            <span role="status"><Text variant="label.medium">{selected.length} {plural} selected</Text></span>
            <Stack direction="row" gap={8} wrap>
              <DropdownMenu label="Change role" placement="bottom-end" trigger={<Button variant="secondary" icon="ChevronDown" iconPosition="end">Change role</Button>} items={(['Admin', 'Editor', 'Viewer'] as const).map((r) => ({ id: r, label: r, onSelect: () => setRole(r) }))} />
              <Button variant="secondary" icon="Archive" onClick={archive}>Archive</Button><Button variant="ghost" onClick={() => setSelected([])}>Clear selection</Button>
            </Stack>
          </>
        ) : <><Text variant="heading.medium">Members</Text><div style={{ width: 280, maxWidth: '100%' }}><SearchField label="Search members" placeholder="Search by name, email or role" value={query} onChange={(v) => { setQuery(v); setPage(1); }} /></div></>}
      </Stack>
      <Table label="Members" columns={columns} rows={visible} selectable selected={selected} onSelectedChange={setSelected} empty={<EmptyState size="small" variant="search" title="No members found" description="Check the spelling or search by role." />} />
      <Pagination page={at} pages={pages} onChange={setPage} summary={found.length ? `${(at - 1) * PAGE + 1} to ${Math.min(at * PAGE, found.length)} of ${found.length}` : 'No members'} />
      {toasts.region}
    </Stack>
  );
}
