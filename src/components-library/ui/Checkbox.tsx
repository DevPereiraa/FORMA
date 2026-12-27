import { useEffect, useRef } from 'react';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';

export interface CheckboxProps {
  label?: string;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  variant?: 'default' | 'card';
  state?: 'default' | 'hover' | 'focus' | 'error' | 'disabled';
  disabled?: boolean;
}

export function Checkbox({ label, ariaLabel, description, checked, defaultChecked = false, indeterminate = false, onChange, variant = 'default', state = 'default', disabled }: CheckboxProps) {
  const [on, setOn] = useControlled(checked, defaultChecked, onChange);
  const input = useRef<HTMLInputElement>(null);
  const current = disabled ? 'disabled' : state;
  useEffect(() => { if (input.current) input.current.indeterminate = indeterminate; }, [indeterminate]);
  return (
    <label {...forma('checkbox', { label, description, checked: on, indeterminate, variant, state: current })} className="f-choice" data-kind="checkbox" data-variant={variant} data-state={current} data-checked={on || indeterminate || undefined}>
      <input ref={input} type="checkbox" checked={on} disabled={current === 'disabled'} aria-label={label ? undefined : ariaLabel} aria-invalid={current === 'error' || undefined} onChange={(e) => setOn(e.target.checked)} />
      <span className="f-choice-box" data-measure>{indeterminate ? <Icon name="Minus" size={14} strokeWidth={2.75} /> : on && <Icon name="Check" size={14} strokeWidth={2.75} />}</span>
      {(label || description) && (
        <span className="f-choice-text">
          {label && <span className="f-choice-label">{label}</span>}
          {description && <span className="f-choice-description">{description}</span>}
        </span>
      )}
    </label>
  );
}
