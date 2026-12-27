import type { ButtonHTMLAttributes, ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';
import { Spinner } from './Spinner';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'destructive' | 'link';
  size?: 'small' | 'medium' | 'large';
  /** Forces a visual state. `disabled` and `loading` also block interaction. */
  state?: 'default' | 'hover' | 'focus' | 'active' | 'disabled' | 'loading';
  icon?: IconName;
  iconPosition?: 'start' | 'end';
  fullWidth?: boolean;
  children?: ReactNode;
}

export function Button({
  variant = 'primary', size = 'medium', state = 'default', icon, iconPosition = 'start', fullWidth = false,
  disabled, type = 'button', className, style, children, ...rest
}: ButtonProps) {
  const current = disabled ? 'disabled' : state;
  const loading = current === 'loading';
  const glyph = loading ? <Spinner size="small" variant="inherit" /> : icon && <Icon name={icon} size="var(--button-iconSize)" />;
  const label = typeof children === 'string' ? children : undefined;
  return (
    <button
      {...rest}
      {...forma('button', { variant, size, state: current, icon, iconPosition: icon && iconPosition, fullWidth, children: label }, style)}
      type={type}
      className={['f-button', className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-state={current}
      data-full={fullWidth || undefined}
      disabled={current === 'disabled'}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={loading ? undefined : rest.onClick}
    >
      {(iconPosition === 'start' || loading) && glyph}
      {children}
      {iconPosition === 'end' && !loading && glyph}
    </button>
  );
}
