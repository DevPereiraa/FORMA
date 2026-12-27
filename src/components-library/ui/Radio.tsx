import { useId, type ReactNode } from 'react';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';

export interface RadioOption { value: string; label: string; description?: string; trailing?: ReactNode; disabled?: boolean }

export interface RadioGroupProps {
  label: string;
  hideLabel?: boolean;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'default' | 'card';
  orientation?: 'vertical' | 'horizontal';
  state?: 'default' | 'hover' | 'focus' | 'error' | 'disabled';
}

export function RadioGroup({ label, hideLabel, options, value, defaultValue = '', onChange, variant = 'default', orientation = 'vertical', state = 'default' }: RadioGroupProps) {
  const name = useId();
  const [current, setCurrent] = useControlled(value, defaultValue, onChange);
  return (
    <fieldset {...forma('radio', { label, value: current, variant, orientation, state })} className="f-radio-group" data-orientation={orientation}>
      <legend className={hideLabel ? 'f-sr' : 'f-field-label'}>{label}</legend>
      {options.map((o) => {
        const off = state === 'disabled' || o.disabled;
        return (
          <label key={o.value} className="f-choice" data-kind="radio" data-variant={variant} data-state={off ? 'disabled' : state} data-checked={o.value === current || undefined}>
            <input type="radio" name={name} value={o.value} checked={o.value === current} disabled={off} onChange={() => setCurrent(o.value)} />
            <span className="f-choice-box" data-measure />
            <span className="f-choice-text">
              <span className="f-choice-label">{o.label}</span>
              {o.description && <span className="f-choice-description">{o.description}</span>}
            </span>
            {o.trailing && <span className="f-choice-trailing">{o.trailing}</span>}
          </label>
        );
      })}
    </fieldset>
  );
}
