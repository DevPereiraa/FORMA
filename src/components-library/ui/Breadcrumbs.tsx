import { useState } from 'react';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface BreadcrumbsProps {
  items: { label: string; onClick?: () => void }[];
  separator?: 'chevron' | 'slash';
  size?: 'small' | 'medium';
  /** Collapses the middle of longer trails behind a button. */
  maxItems?: number;
}

export function Breadcrumbs({ items, separator = 'chevron', size = 'medium', maxItems = 4 }: BreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);
  const collapsed = !expanded && items.length > maxItems;
  const shown = collapsed ? [items[0], null, ...items.slice(-(maxItems - 2))] : items;
  return (
    <nav {...forma('breadcrumbs', { separator, size, maxItems, items: items.length })} className="f-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {shown.map((item, i) => (
          <li key={i}>
            {i > 0 && <span aria-hidden="true" className="f-breadcrumbs-separator">{separator === 'slash' ? '/' : <Icon name="ChevronRight" size={14} />}</span>}
            {!item ? <button type="button" aria-label="Show hidden pages" onClick={() => setExpanded(true)}>…</button>
              : i === shown.length - 1 ? <span aria-current="page">{item.label}</span>
              : <button type="button" onClick={item.onClick}>{item.label}</button>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
