import { useState } from 'react';
import { Badge, Card, List, ProgressBar, Slider, Stack, Switch, Tabs, Text } from '@/components-library/ui';
import { cash, type TallyState } from './useTally';

export function CardsScreen({ state }: { state: TallyState }) {
  const [id, setId] = useState(state.cards[0].id);
  const card = state.cards.find((c) => c.id === id)!;
  const spent = -state.list.filter((t) => t.card === id && t.amount < 0).reduce((s, t) => s + t.amount, 0);
  return (
    <Stack gap={24}>
      <Text variant="heading.large">Cards</Text>
      <Tabs label="Your cards" variant="enclosed" fullWidth value={id} onChange={setId} items={state.cards.map((c) => ({ value: c.id, label: c.name }))} />
      <Card variant={card.frozen ? 'filled' : 'brand'}>
        <Stack gap={48}><Stack direction="row" justify="space-between" align="center"><Text variant="heading.small" tone={card.frozen ? 'secondary' : 'onPrimary'}>Tally</Text><Badge size="small" icon={card.frozen ? 'Snowflake' : 'Nfc'}>{card.frozen ? 'Frozen' : card.kind}</Badge></Stack>
          <Stack direction="row" justify="space-between" align="flex-end"><Stack gap={4}><Text variant="code" tone={card.frozen ? 'secondary' : 'onPrimary'}>•••• •••• •••• {card.last4}</Text><Text variant="caption" tone={card.frozen ? 'secondary' : 'onPrimary'}>Clara Winters</Text></Stack><Text variant="caption" tone={card.frozen ? 'secondary' : 'onPrimary'}>{card.expiry}</Text></Stack></Stack>
      </Card>
      <Card><Stack gap={24}>
        <Switch label="Freeze card" description="Blocks new payments at once" labelPosition="start" checked={card.frozen} onChange={(on) => state.editCard(id, { frozen: on })} />
        <Slider key={id} label="Monthly limit" min={500} max={6000} step={100} value={card.limit} onChange={(v) => state.editCard(id, { limit: v as number })} format={(v) => `$${v.toLocaleString('en-US')}`} state={card.frozen ? 'disabled' : 'default'} />
        <ProgressBar label="Spent this month" value={Math.min(spent, card.limit)} max={card.limit} showValue valueText={`${cash(spent)} of $${card.limit.toLocaleString('en-US')}`} variant={spent > card.limit ? 'danger' : spent > card.limit * 0.8 ? 'warning' : 'primary'} />
      </Stack></Card>
      <Stack gap={4}><Text variant="label.small" tone="secondary">Card details</Text><List label="Card details" variant="divided" items={[{ id: 'n', title: 'Number', trailing: <Text variant="code">•••• {card.last4}</Text> }, { id: 'e', title: 'Expires', trailing: <Text variant="code">{card.expiry}</Text> }]} /></Stack>
    </Stack>
  );
}
