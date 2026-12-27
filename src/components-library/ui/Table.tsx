import { useMemo, useState, type ReactNode } from 'react';
import { forma } from '@/design-system/variants';
import { Checkbox } from './Checkbox';
import { EmptyState } from './EmptyState';
import { Icon } from './Icon';
import { Skeleton } from './Skeleton';

export interface TableColumn<Row> {
  key: string;
  header: string;
  align?: 'start' | 'end';
  width?: number | string;
  sortable?: boolean;
  /** Value used for sorting when it differs from `row[key]`. */
  sortValue?: (row: Row) => string | number;
  render?: (row: Row) => ReactNode;
}

export interface TableProps<Row extends { id: string }> {
  label: string;
  columns: TableColumn<Row>[];
  rows: Row[];
  variant?: 'default' | 'striped';
  density?: 'compact' | 'default' | 'comfortable';
  state?: 'default' | 'loading' | 'empty';
  selectable?: boolean;
  selected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  onRowClick?: (row: Row) => void;
  /** Removes the outer frame when the table sits inside a card. */
  flush?: boolean;
  empty?: ReactNode;
}

export function Table<Row extends { id: string }>({
  label, columns, rows, variant = 'default', density = 'default', state = 'default', selectable, selected, onSelectedChange, onRowClick, flush, empty,
}: TableProps<Row>) {
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [inner, setInner] = useState<string[]>([]);
  const picked = selected ?? inner;
  const pick = (ids: string[]) => { setInner(ids); onSelectedChange?.(ids); };

  const sorted = useMemo(() => {
    const column = columns.find((c) => c.key === sort?.key);
    if (!sort || !column) return rows;
    const read = column.sortValue ?? ((r: Row) => (r as Record<string, unknown>)[column.key] as string | number);
    return [...rows].sort((a, b) => { const x = read(a), y = read(b); return (x < y ? -1 : x > y ? 1 : 0) * sort.dir; });
  }, [rows, columns, sort]);

  const toggleSort = (key: string) => setSort((s) => (s?.key !== key ? { key, dir: 1 } : s.dir === 1 ? { key, dir: -1 } : null));
  const ids = rows.map((r) => r.id);
  const count = ids.filter((id) => picked.includes(id)).length;
  const isEmpty = state === 'empty' || (state === 'default' && !rows.length);

  return (
    <div {...forma('table', { label, variant, density, state, selectable, rows: rows.length, columns: columns.length, flush })} className="f-table" data-flush={flush || undefined} data-variant={variant}>
      <table aria-label={label} aria-busy={state === 'loading' || undefined}>
        <thead>
          <tr>
            {selectable && <th className="f-table-check"><Checkbox ariaLabel="Select all rows" checked={count > 0 && count === ids.length} indeterminate={count > 0 && count < ids.length} onChange={(on) => pick(on ? ids : [])} /></th>}
            {columns.map((c) => (
              <th key={c.key} data-align={c.align} style={{ width: c.width }} aria-sort={sort?.key === c.key ? (sort.dir === 1 ? 'ascending' : 'descending') : undefined}>
                {c.sortable ? (
                  <button type="button" onClick={() => toggleSort(c.key)}>
                    {c.header}<Icon name={sort?.key === c.key ? (sort.dir === 1 ? 'ArrowUp' : 'ArrowDown') : 'ChevronsUpDown'} size={12} />
                  </button>
                ) : c.header}
              </th>
            ))}
          </tr>
        </thead>
        {!isEmpty && (
          <tbody>
            {state === 'loading'
              ? Array.from({ length: 4 }, (_, i) => <tr key={i}>{selectable && <td />}{columns.map((c, j) => <td key={c.key}><Skeleton width={`${50 + ((i * 17 + j * 23) % 40)}%`} /></td>)}</tr>)
              : sorted.map((row) => (
                <tr key={row.id} data-selected={picked.includes(row.id) || undefined} data-clickable={onRowClick ? true : undefined} onClick={onRowClick ? () => onRowClick(row) : undefined}>
                  {selectable && (
                    <td className="f-table-check" onClick={(e) => e.stopPropagation()}>
                      <Checkbox ariaLabel={`Select row ${row.id}`} checked={picked.includes(row.id)} onChange={(on) => pick(on ? [...picked, row.id] : picked.filter((id) => id !== row.id))} />
                    </td>
                  )}
                  {columns.map((c) => <td key={c.key} data-align={c.align}>{c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? '')}</td>)}
                </tr>
              ))}
          </tbody>
        )}
      </table>
      {isEmpty && (empty ?? <EmptyState size="small" title="No records yet" description="New records will appear here as soon as they are created." />)}
    </div>
  );
}
