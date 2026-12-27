import { forma } from '@/design-system/variants';

export interface ProgressBarProps {
  value?: number;
  max?: number;
  label?: string;
  ariaLabel?: string;
  showValue?: boolean;
  valueText?: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'medium';
  /** Unknown duration. Hides the value and loops. */
  indeterminate?: boolean;
}

export function ProgressBar({ value = 0, max = 100, label, ariaLabel, showValue, valueText, variant = 'primary', size = 'medium', indeterminate }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div {...forma('progress-bar', { variant, size, value, max, label, showValue, indeterminate })} className="f-progress">
      {(label || showValue) && (
        <div className="f-progress-head">
          <span className="f-progress-label">{label}</span>
          {showValue && !indeterminate && <span className="f-progress-value">{valueText ?? `${Math.round(pct)}%`}</span>}
        </div>
      )}
      <div className="f-progress-track" data-measure role="progressbar" aria-label={label ?? ariaLabel ?? 'Progress'} aria-valuemin={0} aria-valuemax={max} aria-valuenow={indeterminate ? undefined : value}>
        <span data-indeterminate={indeterminate || undefined} style={indeterminate ? undefined : { width: `${pct}%` }} />
      </div>
    </div>
  );
}
