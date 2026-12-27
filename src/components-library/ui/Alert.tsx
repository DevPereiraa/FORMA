import { useState, type ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

export interface AlertProps {
  variant?: 'information' | 'success' | 'warning' | 'danger';
  title: string;
  description?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  action?: ReactNode;
}

const glyphs: Record<string, IconName> = { information: 'Info', success: 'CircleCheck', warning: 'TriangleAlert', danger: 'CircleAlert' };

export function Alert({ variant = 'information', title, description, dismissible, onDismiss, action }: AlertProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div {...forma('alert', { variant, title, description, dismissible })} className="f-alert" role={variant === 'danger' ? 'alert' : 'status'}>
      <Icon name={glyphs[variant]} size={20} className="f-alert-icon" />
      <div className="f-alert-body">
        <span className="f-alert-title">{title}</span>
        {description && <span className="f-alert-description">{description}</span>}
        {action && <div className="f-alert-action">{action}</div>}
      </div>
      {dismissible && <IconButton size="small" icon="X" label="Dismiss" onClick={() => { setVisible(false); onDismiss?.(); }} />}
    </div>
  );
}
