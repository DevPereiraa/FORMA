import { useState } from 'react';
import { Badge, Button, Card, Dialog, EmptyState, IconButton, List, Select, Stack, Text, Textarea, type ToastProps } from '@/components-library/ui';
import { categories } from '@/mocks/tally';
import { amount, dayLabel, type TallyState } from './useTally';

export function DetailsScreen({ state, notify }: { state: TallyState; notify: (toast: ToastProps) => void }) {
  const [report, setReport] = useState(false);
  const [reported, setReported] = useState<string[]>([]);
  const t = state.transaction;
  const card = state.cards.find((c) => c.id === t.card)!;
  return (
    <Stack gap={24}>
      <Stack direction="row" align="center" gap={8}><IconButton icon="ArrowLeft" label="Back" onClick={state.back} /><Text variant="heading.small">Transaction details</Text></Stack>
      <EmptyState size="small" icon={categories[t.category]} title={amount(t.amount)} description={`${t.name}, ${dayLabel(t.date)} at ${t.time}`} action={<Badge size="small" dot variant={reported.includes(t.id) ? 'warning' : 'success'}>{reported.includes(t.id) ? 'Under review' : 'Completed'}</Badge>} />
      <Card><List label="Transaction details" variant="divided" items={[{ id: 'card', title: 'Card', icon: 'CreditCard', trailing: <Text variant="body.small" tone="secondary">{card.name}, {card.last4}</Text> }, { id: 'ref', title: 'Reference', icon: 'Hash', trailing: <Text variant="code">TL-{t.id.slice(1).padStart(5, '0')}</Text> }]} /></Card>
      <Select label="Category" value={t.category} onChange={(category) => { state.edit(t.id, { category }); notify({ variant: 'success', title: `Moved to ${category}` }); }} options={Object.keys(categories).map((c) => ({ value: c, label: c }))} />
      <Textarea label="Note" placeholder="What was this for?" rows={2} value={t.note ?? ''} onChange={(note) => state.edit(t.id, { note })} />
      <Button variant="secondary" fullWidth icon="CircleAlert" state={reported.includes(t.id) ? 'disabled' : 'default'} onClick={() => setReport(true)}>{reported.includes(t.id) ? 'Problem reported' : 'Report a problem'}</Button>
      <Dialog open={report} onClose={() => setReport(false)} onConfirm={() => { setReported([...reported, t.id]); setReport(false); notify({ variant: 'success', title: 'Report sent', description: 'We answer within one day.' }); }} title="Report this transaction?" description={`We will review the payment to ${t.name} and contact you.`} confirmLabel="Send report" />
    </Stack>
  );
}
