import type { ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface StatProps {
  /** `plain` drops the surface, for use inside a card. */
  variant?: 'card' | 'plain';
  label: string;
  value: string;
  delta?: string;
  trend?: 'up' | 'down' | 'flat';
  helper?: string;
  icon?: IconName;
  size?: 'medium' | 'large';
  /** Small control beside the label, such as an explanation. */
  action?: ReactNode;
}

const arrows: Record<string, IconName> = { up: 'TrendingUp', down: 'TrendingDown', flat: 'Minus' };

export function Stat({ variant = 'card', label, value, delta, trend = 'flat', helper, icon, size = 'medium', action }: StatProps) {
  return (
    <div {...forma('stat', { variant, label, value, delta, trend, helper, icon, size })} className="f-stat">
      <span className="f-stat-label">{label}{icon && <Icon name={icon} />}{action && <span className="f-stat-action">{action}</span>}</span>
      <strong className="f-stat-value">{value}</strong>
      {(delta || helper) && (
        <span className="f-stat-foot">
          {delta && <span className="f-stat-trend"><Icon name={arrows[trend]} size={14} />{delta}</span>}
          {helper && <span className="f-stat-helper">{helper}</span>}
        </span>
      )}
    </div>
  );
}
