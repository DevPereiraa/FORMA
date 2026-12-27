import { forma } from '@/design-system/variants';

export interface SpinnerProps {
  size?: 'small' | 'medium' | 'large';
  /** `inherit` takes the text color of the parent and is announced by it. */
  variant?: 'primary' | 'neutral' | 'inherit';
  label?: string;
}

export function Spinner({ size = 'medium', variant = 'primary', label = 'Loading' }: SpinnerProps) {
  const own = variant === 'inherit' ? { 'aria-hidden': true } : { role: 'status', 'aria-label': label };
  return <span {...forma('spinner', { size, variant, label: variant === 'inherit' ? undefined : label })} className="f-spinner" data-variant={variant} {...own} />;
}
