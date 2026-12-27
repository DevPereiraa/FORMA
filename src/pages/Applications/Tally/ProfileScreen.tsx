import { useState } from 'react';
import { Accordion, Avatar, Badge, Button, Card, Dialog, EmptyState, Stack, Switch, Text } from '@/components-library/ui';
import type { TallyState } from './useTally';

export function ProfileScreen({ state }: { state: TallyState }) {
  const [asking, setAsking] = useState(false);
  const [out, setOut] = useState(false);
  if (out) return <div className="y-center"><EmptyState icon="Lock" title="You are signed out" description="Your data stays on this device." action={<Button onClick={() => { setOut(false); state.go('home'); }}>Sign in again</Button>} /></div>;
  return (
    <Stack gap={24}>
      <Text variant="heading.large">Profile</Text>
      <Stack direction="row" gap={16} align="center"><Avatar name="Clara Winters" size="xlarge" decorative /><Stack gap={2} grow><Text variant="heading.small">Clara Winters</Text><Text variant="body.small" tone="secondary">clara@winters.example</Text></Stack><Badge variant="success" size="small" icon="ShieldCheck">Verified</Badge></Stack>
      <Card title="Preferences"><Stack gap={20}><Switch label="Payment alerts" description="A message for each payment" labelPosition="start" defaultChecked /><Switch label="Unlock with fingerprint" labelPosition="start" defaultChecked /><Switch label="Monthly report" description="By email, on the first day" labelPosition="start" /></Stack></Card>
      <Stack gap={8}><Text variant="heading.small">Help</Text><Accordion items={[{ id: 'limit', title: 'How do I change my limit?', content: 'Open Cards, choose a card and move the monthly limit.' }, { id: 'lost', title: 'I lost my card', content: 'Freeze it in Cards. It blocks new payments at once.' }]} /></Stack>
      <Button variant="secondary" fullWidth icon="LogOut" onClick={() => setAsking(true)}>Sign out</Button>
      <Dialog open={asking} onClose={() => setAsking(false)} onConfirm={() => { setAsking(false); setOut(true); }} title="Sign out of Tally?" description="You will need your password to come back." confirmLabel="Sign out" />
    </Stack>
  );
}
