import type { ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface ListItem {
  id: string;
  title: string;
  description?: string;
  icon?: IconName;
  leading?: ReactNode;
  trailing?: ReactNode;
  onClick?: () => void;
}

export interface ListProps {
  label?: string;
  items: ListItem[];
  variant?: 'plain' | 'divided' | 'contained';
  /** Shows a chevron on items that navigate. */
  chevron?: boolean;
}

export function List({ label, items, variant = 'plain', chevron }: ListProps) {
  return (
    <ul {...forma('list', { label, variant, chevron, items: items.length })} className="f-list" data-variant={variant} aria-label={label}>
      {items.map((item) => {
        const content = (
          <>
            {item.leading ?? (item.icon && <span className="f-list-icon"><Icon name={item.icon} size={18} /></span>)}
            <span className="f-list-text">
              <span className="f-list-title">{item.title}</span>
              {item.description && <span className="f-list-description">{item.description}</span>}
            </span>
            {item.trailing && <span className="f-list-trailing">{item.trailing}</span>}
            {chevron && item.onClick && <Icon name="ChevronRight" className="f-list-chevron" />}
          </>
        );
        return <li key={item.id}>{item.onClick ? <button type="button" className="f-list-row" onClick={item.onClick}>{content}</button> : <div className="f-list-row">{content}</div>}</li>;
      })}
    </ul>
  );
}
