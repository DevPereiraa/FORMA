import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';

export interface SwitchProps {
  label: string;
  hideLabel?: boolean;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: 'small' | 'medium';
  state?: 'default' | 'focus' | 'disabled';
  /** Puts the control after the text, stretched across the row. */
  labelPosition?: 'start' | 'end';
}

export function Switch({ label, hideLabel, description, checked, defaultChecked = false, onChange, size = 'medium', state = 'default', labelPosition = 'end' }: SwitchProps) {
  const [on, setOn] = useControlled(checked, defaultChecked, onChange);
  return (
    <label {...forma('switch', { label, description, checked: on, size, state, labelPosition })} className="f-switch" data-size={size} data-state={state} data-position={labelPosition}>
      <input type="checkbox" role="switch" checked={on} disabled={state === 'disabled'} aria-label={hideLabel ? label : undefined} onChange={(e) => setOn(e.target.checked)} />
      <span className="f-switch-track" data-measure><span /></span>
      {!hideLabel && (
        <span className="f-choice-text">
          <span className="f-choice-label">{label}</span>
          {description && <span className="f-choice-description">{description}</span>}
        </span>
      )}
    </label>
  );
}
