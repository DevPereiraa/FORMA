import { List, Text } from '@/components-library/ui';
import { categories, type Transaction } from '@/mocks/tally';
import { amount } from './useTally';

export const TransactionList = ({ items, label, onOpen }: { items: Transaction[]; label: string; onOpen: (id: string) => void }) => (
  <List label={label} items={items.map((t) => ({ id: t.id, title: t.name, description: `${t.category}, ${t.time}`, icon: categories[t.category], trailing: <Text variant="label.medium" tabular tone={t.amount > 0 ? 'success' : 'primary'}>{amount(t.amount)}</Text>, onClick: () => onOpen(t.id) }))} />
);
