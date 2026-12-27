import type { ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: IconName;
  variant?: 'default' | 'search' | 'error';
  size?: 'small' | 'medium';
  action?: ReactNode;
}

const glyphs: Record<string, IconName> = { default: 'Inbox', search: 'Search', error: 'CircleAlert' };

export function EmptyState({ title, description, icon, variant = 'default', size = 'medium', action }: EmptyStateProps) {
  return (
    <div {...forma('empty-state', { title, description, icon, variant, size })} className="f-empty">
      <span className="f-empty-icon"><Icon name={icon ?? glyphs[variant]} size={20} /></span>
      <span className="f-empty-text">
        <strong>{title}</strong>
        {description && <span>{description}</span>}
      </span>
      {action}
    </div>
  );
}
