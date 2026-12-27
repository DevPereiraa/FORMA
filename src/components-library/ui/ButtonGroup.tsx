import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';

export interface ButtonGroupProps {
  label: string;
  items: { value: string; label: string; icon?: IconName }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'outlined' | 'segmented';
  size?: 'small' | 'medium';
  state?: 'default' | 'disabled';
  fullWidth?: boolean;
}

export function ButtonGroup({ label, items, value, defaultValue, onChange, variant = 'segmented', size = 'medium', state = 'default', fullWidth }: ButtonGroupProps) {
  const [current, setCurrent] = useControlled(value, defaultValue ?? items[0]?.value, onChange);
  return (
    <div {...forma('button-group', { label, variant, size, state, fullWidth, value: current })} role="group" aria-label={label} className="f-button-group" data-variant={variant} data-full={fullWidth || undefined}>
      {items.map((item) => (
        <button key={item.value} type="button" aria-pressed={item.value === current} disabled={state === 'disabled'} onClick={() => setCurrent(item.value)}>
          {item.icon && <Icon name={item.icon} size={16} />}
          {item.label}
        </button>
      ))}
    </div>
  );
}
