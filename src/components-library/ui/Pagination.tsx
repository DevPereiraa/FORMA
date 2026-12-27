import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';

export interface PaginationProps {
  pages: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  variant?: 'numbered' | 'simple';
  size?: 'small' | 'medium';
  /** Text beside the controls, such as the visible range. */
  summary?: string;
}

function windowed(page: number, pages: number): (number | null)[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, null, pages];
  if (page >= pages - 3) return [1, null, ...Array.from({ length: 5 }, (_, i) => pages - 4 + i)];
  return [1, null, page - 1, page, page + 1, null, pages];
}

export function Pagination({ pages, page, defaultPage = 1, onChange, variant = 'numbered', size = 'medium', summary }: PaginationProps) {
  const [current, setCurrent] = useControlled(page, defaultPage, onChange);
  return (
    <nav {...forma('pagination', { variant, size, pages, page: current, summary })} className="f-pagination" aria-label="Pagination">
      {summary && <span className="f-pagination-summary">{summary}</span>}
      <div>
        <button type="button" aria-label="Previous page" disabled={current <= 1} onClick={() => setCurrent(current - 1)}><Icon name="ChevronLeft" /></button>
        {variant === 'simple' ? <span className="f-pagination-status">Page {current} of {pages}</span>
          : windowed(current, pages).map((n, i) => n === null ? <span key={`gap-${i}`} className="f-pagination-gap">…</span>
            : <button key={n} type="button" aria-label={`Page ${n}`} aria-current={n === current ? 'page' : undefined} onClick={() => setCurrent(n)}>{n}</button>)}
        <button type="button" aria-label="Next page" disabled={current >= pages} onClick={() => setCurrent(current + 1)}><Icon name="ChevronRight" /></button>
      </div>
    </nav>
  );
}
