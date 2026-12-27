import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface StepperProps {
  label: string;
  steps: { value: string; label: string; description?: string }[];
  /** Index of the current step. Earlier steps are complete. */
  current: number;
  orientation?: 'horizontal' | 'vertical';
  size?: 'small' | 'medium';
  /** Allows returning to completed steps. */
  onStepClick?: (index: number) => void;
}

export function Stepper({ label, steps, current, orientation = 'horizontal', size = 'medium', onStepClick }: StepperProps) {
  return (
    <ol {...forma('stepper', { label, current, orientation, size, steps: steps.length })} className="f-stepper" data-orientation={orientation} aria-label={label}>
      {steps.map((s, i) => {
        const status = i < current ? 'complete' : i === current ? 'current' : 'upcoming';
        const content = (
          <>
            <span className="f-stepper-marker">{status === 'complete' ? <Icon name="Check" size={14} strokeWidth={2.5} /> : i + 1}</span>
            <span className="f-stepper-text"><span>{s.label}</span>{s.description && <small>{s.description}</small>}</span>
          </>
        );
        return (
          <li key={s.value} data-status={status} aria-current={status === 'current' ? 'step' : undefined}>
            {onStepClick && status === 'complete' ? <button type="button" onClick={() => onStepClick(i)}>{content}</button> : <span className="f-stepper-item">{content}</span>}
          </li>
        );
      })}
    </ol>
  );
}
