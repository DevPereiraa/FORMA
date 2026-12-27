import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface BadgeProps {
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'information';
  size?: 'small' | 'medium';
  dot?: boolean;
  icon?: IconName;
  children: string | number;
}

export function Badge({ variant = 'neutral', size = 'medium', dot, icon, children }: BadgeProps) {
  return (
    <span {...forma('badge', { variant, size, dot, icon, children })} className="f-badge">
      {dot && <span className="f-badge-dot" />}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}
