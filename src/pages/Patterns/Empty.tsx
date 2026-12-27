import { useState } from 'react';
import { Button, ButtonGroup, Card, EmptyState, List, SearchField, Stack } from '@/components-library/ui';

const cases = [{ value: 'first', label: 'First use' }, { value: 'search', label: 'No results' }, { value: 'error', label: 'Failed to load' }];

export function EmptyPattern() {
  const [kind, setKind] = useState('first');
  const [boards, setBoards] = useState<string[]>([]);
  const [query, setQuery] = useState('quarterly');
  const [retry, setRetry] = useState<'idle' | 'loading' | 'done'>('idle');
  const examples = ['Launch plan', 'Interview notes', 'Brand assets'];
  const list = (titles: string[]) => <List label="Boards" variant="divided" items={titles.map((title) => ({ id: title, title, description: 'Edited just now', icon: 'LayoutGrid' }))} />;
  const found = examples.filter((e) => e.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <Stack gap={20}>
      <ButtonGroup label="Situation" items={cases} value={kind} onChange={(v) => { setKind(v); setBoards([]); setQuery('quarterly'); setRetry('idle'); }} fullWidth />
      <Card>
        {kind === 'first' && (boards.length ? <Stack gap={16}>{list(boards)}<Button variant="secondary" icon="Plus" onClick={() => setBoards([...boards, `Untitled board ${boards.length + 1}`])}>New board</Button></Stack>
          : <EmptyState icon="LayoutGrid" title="Create your first board" description="Boards keep files, notes and decisions of a project in one place." action={<Button icon="Plus" onClick={() => setBoards(['Untitled board 1'])}>New board</Button>} />)}
        {kind === 'search' && <Stack gap={16}><SearchField label="Search boards" value={query} onChange={setQuery} />{found.length ? list(found) : <EmptyState variant="search" title={`Nothing found for “${query}”`} description="Check the spelling or try a shorter word." action={<Button variant="secondary" onClick={() => setQuery('')}>Clear search</Button>} />}</Stack>}
        {kind === 'error' && (retry === 'done' ? list(examples) : <EmptyState variant="error" title="Boards could not be loaded" description="The connection dropped. Your work is saved." action={<Button variant="secondary" icon="RefreshCw" state={retry === 'loading' ? 'loading' : 'default'} onClick={() => { setRetry('loading'); setTimeout(() => setRetry('done'), 900); }}>Try again</Button>} />)}
      </Card>
    </Stack>
  );
}
