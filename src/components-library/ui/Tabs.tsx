import { useId, useRef, type KeyboardEvent } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';

export interface TabItem { value: string; label: string; icon?: IconName; count?: number; disabled?: boolean }

export interface TabsProps {
  label: string;
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'underline' | 'pill' | 'enclosed';
  size?: 'small' | 'medium';
  fullWidth?: boolean;
}

export function Tabs({ label, items, value, defaultValue, onChange, variant = 'underline', size = 'medium', fullWidth }: TabsProps) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useControlled(value, defaultValue ?? items[0]?.value, onChange);
  const onKeyDown = (e: KeyboardEvent) => {
    const enabled = items.filter((i) => !i.disabled);
    const at = enabled.findIndex((i) => i.value === current);
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: enabled.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = enabled[(next + enabled.length) % enabled.length];
    setCurrent(target.value);
    list.current?.querySelector<HTMLElement>(`[data-value="${target.value}"]`)?.focus({ preventScroll: true });
  };
  return (
    <div {...forma('tabs', { label, variant, size, fullWidth, value: current, items: items.length })} ref={list} role="tablist" aria-label={label} className="f-tabs" data-variant={variant} data-full={fullWidth || undefined} onKeyDown={onKeyDown}>
      {items.map((item) => (
        <button key={item.value} type="button" role="tab" id={`${id}-${item.value}`} data-value={item.value} aria-selected={item.value === current} tabIndex={item.value === current ? 0 : -1} disabled={item.disabled} onClick={() => setCurrent(item.value)}>
          {item.icon && <Icon name={item.icon} />}
          {item.label}
          {item.count !== undefined && <span className="f-tabs-count">{item.count}</span>}
        </button>
      ))}
    </div>
  );
}
