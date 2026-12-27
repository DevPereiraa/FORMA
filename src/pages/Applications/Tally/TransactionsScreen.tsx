import { useState } from 'react';
import { Button, EmptyState, SearchField, Stack, Tag, Text } from '@/components-library/ui';
import { TransactionList } from './TransactionList';
import { dayLabel, type TallyState } from './useTally';

const filters = ['Income', 'Groceries', 'Home', 'Transport', 'Restaurants', 'Travel'];

export function TransactionsScreen({ state }: { state: TallyState }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<string | null>(null);
  const found = state.list.filter((t) => (!filter || t.category === filter) && `${t.name} ${t.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  const days = [...new Set(found.map((t) => t.date))];
  return (
    <Stack gap={20}>
      <Text variant="heading.large">Transactions</Text>
      <SearchField label="Search transactions" placeholder="Name or category" value={query} onChange={setQuery} />
      <div className="y-scroll">{filters.map((f) => <Tag key={f} selected={filter === f} onClick={() => setFilter(filter === f ? null : f)}>{f}</Tag>)}</div>
      {days.map((d) => <Stack key={d} gap={4}><Text variant="label.small" tone="secondary">{dayLabel(d)}</Text><TransactionList label={dayLabel(d)} items={found.filter((t) => t.date === d)} onOpen={state.open} /></Stack>)}
      {!found.length && <EmptyState variant="search" size="small" title="No transactions found" description="Try another name or category." action={<Button variant="secondary" size="small" onClick={() => { setQuery(''); setFilter(null); }}>Clear filters</Button>} />}
    </Stack>
  );
}
