import type { ButtonHTMLAttributes } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';
import { Spinner } from './Spinner';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: IconName;
  /** Required accessible name, also shown as the native tooltip. */
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'small' | 'medium' | 'large';
  state?: 'default' | 'hover' | 'focus' | 'active' | 'disabled' | 'loading';
}

export function IconButton({ icon, label, variant = 'ghost', size = 'medium', state = 'default', disabled, type = 'button', style, ...rest }: IconButtonProps) {
  const current = disabled ? 'disabled' : state;
  const loading = current === 'loading';
  return (
    <button
      {...rest}
      {...forma('icon-button', { icon, label, variant, size, state: current }, style)}
      type={type}
      className="f-icon-button"
      data-variant={variant}
      data-state={current}
      disabled={current === 'disabled'}
      aria-label={label}
      aria-busy={loading || undefined}
      title={label}
      onClick={loading ? undefined : rest.onClick}
    >
      {loading ? <Spinner size="small" variant="inherit" /> : <Icon name={icon} size="var(--icon-button-iconSize)" />}
    </button>
  );
}
