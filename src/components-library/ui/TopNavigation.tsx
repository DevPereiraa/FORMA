import type { ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';

export interface TopNavigationProps {
  brand: string;
  brandIcon?: IconName;
  items?: { value: string; label: string }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'default' | 'inverse';
  actions?: ReactNode;
}

export function TopNavigation({ brand, brandIcon = 'Hash', items = [], value, defaultValue, onChange, variant = 'default', actions }: TopNavigationProps) {
  const [current, setCurrent] = useControlled(value, defaultValue ?? items[0]?.value ?? '', onChange);
  return (
    <header {...forma('top-navigation', { brand, brandIcon, variant, value: current })} className="f-topnav">
      <span className="f-topnav-brand"><Icon name={brandIcon} size={20} />{brand}</span>
      {items.length > 0 && (
        <nav aria-label="Main">
          {items.map((i) => <button key={i.value} type="button" aria-current={i.value === current ? 'page' : undefined} onClick={() => setCurrent(i.value)}>{i.label}</button>)}
        </nav>
      )}
      {actions && <div className="f-topnav-actions">{actions}</div>}
    </header>
  );
}
