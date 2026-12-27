import { useState } from 'react';
import { Avatar, Badge, Button, Card, Divider, Input, Stack, Text, useToasts } from '@/components-library/ui';
import { isEmail, useForm } from '@/hooks/useForm';

const labels = { name: 'Full name', role: 'Role', email: 'Email', city: 'City' } as const;
type Key = keyof typeof labels;

export function ProfilePattern() {
  const [saved, setSaved] = useState({ name: 'Marta Oliveira', role: 'Design lead', email: 'marta.oliveira@northwind.example', city: 'Lisbon' });
  const [editing, setEditing] = useState(false);
  const toasts = useToasts();
  const form = useForm(saved, (v) => ({ name: v.name.trim() ? undefined : 'Enter a name', email: isEmail(v.email) ? undefined : 'Enter a valid email' }));
  const keys = Object.keys(labels) as Key[];
  const edit = () => { form.reset(saved); setEditing(true); requestAnimationFrame(() => form.form.current?.querySelector('input')?.focus({ preventScroll: true })); };
  return (
    <>
      <Card>
        <Stack gap={24}>
          <Stack direction="row" gap={16} align="center" wrap>
            <Avatar name={saved.name} size="xlarge" status="online" /><Stack gap={2} grow><Text variant="heading.medium">{saved.name}</Text><Text tone="secondary">{saved.role}</Text></Stack><Badge variant="primary" size="small">Admin</Badge>
          </Stack>
          <Divider />
          <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); form.submit((v) => { setSaved(v); setEditing(false); toasts.push({ variant: 'success', title: 'Profile saved' }); }); }}>
            <Stack gap={24}>
              <div className="l-two">{keys.map((k) => (editing ? <Input key={k} label={labels[k]} {...form.field(k)} /> : <Stack key={k} gap={2}><Text variant="caption" tone="secondary">{labels[k]}</Text><Text variant="body.medium">{saved[k]}</Text></Stack>))}</div>
              <Stack direction="row" gap={8} justify="flex-end">{editing ? <><Button variant="ghost" onClick={() => setEditing(false)}>Cancel</Button><Button key="save" type="submit">Save profile</Button></> : <Button key="edit" variant="secondary" icon="Pencil" onClick={(e) => { e.preventDefault(); edit(); }}>Edit profile</Button>}</Stack>
            </Stack>
          </form>
        </Stack>
      </Card>
      {toasts.region}
    </>
  );
}
