import { useState } from 'react';
import { Avatar, Badge, Button, Drawer, Input, Modal, Pagination, SearchField, Select, Stack, Table, Tabs, Text, useToasts, type TableColumn } from '@/components-library/ui';
import { isEmail, useForm } from '@/hooks/useForm';
import { members, memberTone, roles, type Member } from '@/mocks/patterns';
import { WorkspaceShell } from './WorkspaceShell';

const PAGE = 8;
const columns: TableColumn<Member>[] = [
  { key: 'name', header: 'Member', sortable: true, render: (m) => <Stack direction="row" gap={12} align="center"><Avatar name={m.name} decorative /><Stack gap={0}><Text variant="label.medium">{m.name}</Text><Text variant="caption" tone="secondary">{m.email}</Text></Stack></Stack> },
  { key: 'role', header: 'Role', sortable: true }, { key: 'status', header: 'Status', sortable: true, render: (m) => <Badge size="small" dot variant={memberTone[m.status]}>{m.status}</Badge> }, { key: 'lastSeen', header: 'Last seen' },
];

export function UsersTemplate() {
  const [rows, setRows] = useState(members);
  const [tab, setTab] = useState('All');
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('any');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<string | null>(null);
  const [inviting, setInviting] = useState(false);
  const toasts = useToasts();
  const form = useForm({ email: '', role: 'Editor' }, (v) => ({ email: !isEmail(v.email) ? 'Enter an email such as name@company.com' : rows.some((r) => r.email === v.email.trim()) ? 'This person is already a member' : undefined }));
  const found = rows.filter((m) => (tab === 'All' || m.status === tab) && (role === 'any' || m.role === role) && `${m.name} ${m.email}`.toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.max(1, Math.ceil(found.length / PAGE)), at = Math.min(page, pages);
  const member = rows.find((m) => m.id === open);
  const patch = (id: string, change: Partial<Member>) => setRows((list) => list.map((m) => (m.id === id ? { ...m, ...change } : m)));
  const invite = () => form.submit((v) => {
    const email = v.email.trim();
    const name = email.split('@')[0].split(/[._-]/).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
    setRows([{ id: `USR-${201 + rows.length}`, name, email, role: v.role as Member['role'], status: 'Invited', lastSeen: 'Never' }, ...rows]);
    setInviting(false); setPage(1); form.reset();
    toasts.push({ variant: 'success', title: 'Invitation sent', description: email });
  });
  return (
    <WorkspaceShell active="users" title="Members" description="People with access to this workspace." actions={<Button icon="UserPlus" onClick={() => setInviting(true)}>Invite member</Button>}>
      <Stack gap={20}>
        <Tabs label="Status" value={tab} onChange={(v) => { setTab(v); setPage(1); }} items={['All', 'Active', 'Invited', 'Suspended'].map((v) => ({ value: v, label: v, count: v === 'All' ? rows.length : rows.filter((m) => m.status === v).length }))} />
        <div className="l-toolbar"><div className="l-grow"><SearchField label="Search members" placeholder="Search by name or email" value={query} onChange={(v) => { setQuery(v); setPage(1); }} /></div><div style={{ width: 168 }}><Select ariaLabel="Role" value={role} onChange={(v) => { setRole(v); setPage(1); }} options={[{ value: 'any', label: 'Any role' }, ...roles]} /></div></div>
        <Table label="Members" columns={columns} rows={found.slice((at - 1) * PAGE, at * PAGE)} onRowClick={(m) => setOpen(m.id)} />
        <Pagination page={at} pages={pages} onChange={setPage} summary={`${found.length} ${found.length === 1 ? 'member' : 'members'}`} />
      </Stack>
      <Drawer open={Boolean(member)} onClose={() => setOpen(null)} title={member?.name ?? ''} description={member?.email} footer={member && <Button variant={member.status === 'Suspended' ? 'primary' : 'destructive'} fullWidth onClick={() => { const suspend = member.status !== 'Suspended'; patch(member.id, { status: suspend ? 'Suspended' : 'Active' }); toasts.push({ variant: 'success', title: `${member.name} ${suspend ? 'suspended' : 'reactivated'}` }); setOpen(null); }}>{member.status === 'Suspended' ? 'Reactivate access' : 'Suspend access'}</Button>}>
        {member && <Stack gap={24}><Stack direction="row" gap={16} align="center"><Avatar name={member.name} size="xlarge" decorative /><Badge dot variant={memberTone[member.status]}>{member.status}</Badge></Stack><Select label="Role" value={member.role} options={roles} onChange={(v) => patch(member.id, { role: v as Member['role'] })} /><Stack gap={2}><Text variant="caption" tone="secondary">Last seen</Text><Text>{member.lastSeen}</Text></Stack></Stack>}
      </Drawer>
      <Modal open={inviting} onClose={() => setInviting(false)} title="Invite a member" description="They receive a link that expires in 7 days." size="small" footer={<><Button variant="ghost" onClick={() => setInviting(false)}>Cancel</Button><Button onClick={invite}>Send invitation</Button></>}>
        <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); invite(); }}><Stack gap={20}><Input label="Email" required type="email" {...form.field('email')} /><Select label="Role" options={roles} {...form.control('role')} /></Stack></form>
      </Modal>
      {toasts.region}
    </WorkspaceShell>
  );
}
