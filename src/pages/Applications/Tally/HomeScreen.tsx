import { useState } from 'react';
import { Avatar, Button, Card, Chart, Drawer, IconButton, Input, Select, Stack, Text, type ToastProps } from '@/components-library/ui';
import { useForm } from '@/hooks/useForm';
import { contacts, weekly } from '@/mocks/tally';
import { TransactionList } from './TransactionList';
import { cash, type TallyState } from './useTally';

type Kind = 'send' | 'top-up';
export function HomeScreen({ state, notify }: { state: TallyState; notify: (toast: ToastProps) => void }) {
  const [hidden, setHidden] = useState(false);
  const [sheet, setSheet] = useState<Kind | null>(null);
  const form = useForm({ to: contacts[0], amount: '' }, (v) => { const n = Number(v.amount.replace(',', '.')); return { amount: !(n > 0) ? 'Enter an amount above zero' : sheet === 'send' && n > state.balance ? `Your balance is ${cash(state.balance)}` : undefined }; });
  const close = () => { setSheet(null); form.reset(); };
  const confirm = () => form.submit((v) => {
    const n = Number(v.amount.replace(',', '.'));
    state.add(sheet === 'send' ? { name: v.to, amount: -n, category: 'Transfer' } : { name: 'Added money', amount: n, category: 'Income' });
    notify({ variant: 'success', title: sheet === 'send' ? `${cash(n)} sent to ${v.to}` : `${cash(n)} added` });
    close();
  });
  return (
    <Stack gap={24}>
      <Stack direction="row" align="center" justify="space-between"><Stack gap={0}><Text variant="body.small" tone="secondary">Good evening</Text><Text variant="heading.medium">Clara Winters</Text></Stack><Avatar name="Clara Winters" size="large" /></Stack>
      <Card variant="brand">
        <Stack gap={20}>
          <Stack direction="row" align="flex-start" justify="space-between"><Stack gap={4}><Text variant="body.small" tone="onPrimary">Available balance</Text><Text variant="heading.xlarge" as="p" tone="onPrimary" tabular>{hidden ? '•••••' : cash(state.balance)}</Text></Stack><IconButton variant="secondary" size="small" icon={hidden ? 'Eye' : 'EyeOff'} label={hidden ? 'Show balance' : 'Hide balance'} onClick={() => setHidden(!hidden)} /></Stack>
          <div className="y-two"><Button variant="secondary" icon="Send" fullWidth onClick={() => setSheet('send')}>Send</Button><Button variant="secondary" icon="Plus" fullWidth onClick={() => setSheet('top-up')}>Add money</Button></div>
        </Stack>
      </Card>
      <Card title="Spent this week" description={cash(weekly.reduce((s, d) => s + d.spent, 0))}><Chart label="Spending per day this week" variant="bar" data={weekly} category="day" series={[{ key: 'spent', label: 'Spent' }]} height={140} format={(v) => `$${v}`} /></Card>
      <Stack gap={8}><Stack direction="row" align="center" justify="space-between"><Text variant="heading.small">Recent</Text><Button variant="link" size="small" onClick={() => state.go('transactions')}>See all</Button></Stack><TransactionList items={state.list.slice(0, 4)} label="Recent transactions" onOpen={state.open} /></Stack>
      <Drawer open={Boolean(sheet)} onClose={close} placement="bottom" title={sheet === 'send' ? 'Send money' : 'Add money'} description={`Balance ${cash(state.balance)}`} footer={<Button size="large" fullWidth onClick={confirm}>{sheet === 'send' ? 'Send now' : 'Add money'}</Button>}>
        <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); confirm(); }}><Stack gap={20}>{sheet === 'send' && <Select label="To" options={contacts.map((c) => ({ value: c, label: c }))} {...form.control('to')} />}<Input label="Amount in dollars" inputMode="decimal" placeholder="0.00" size="large" {...form.field('amount')} /></Stack></form>
      </Drawer>
    </Stack>
  );
}
