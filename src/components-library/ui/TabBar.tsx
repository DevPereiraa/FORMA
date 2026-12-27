import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';

export interface TabBarProps {
  label: string;
  /** Three to five destinations. */
  items: { value: string; label: string; icon: IconName }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

export function TabBar({ label, items, value, defaultValue, onChange }: TabBarProps) {
  const [current, setCurrent] = useControlled(value, defaultValue ?? items[0]?.value, onChange);
  return (
    <nav {...forma('tab-bar', { label, value: current, items: items.length })} className="f-tabbar" aria-label={label}>
      {items.map((i) => (
        <button key={i.value} type="button" aria-current={i.value === current ? 'page' : undefined} onClick={() => setCurrent(i.value)}>
          <Icon name={i.icon} size={22} />{i.label}
        </button>
      ))}
    </nav>
  );
}
