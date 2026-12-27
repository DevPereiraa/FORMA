import type { ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';

export interface SidebarItem { value: string; label: string; icon: IconName; badge?: string }

export interface SidebarNavigationProps {
  label: string;
  groups: { heading?: string; items: SidebarItem[] }[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: 'expanded' | 'collapsed';
  header?: ReactNode;
  footer?: ReactNode;
}

export function SidebarNavigation({ label, groups, value, defaultValue, onChange, variant = 'expanded', header, footer }: SidebarNavigationProps) {
  const [current, setCurrent] = useControlled(value, defaultValue ?? groups[0]?.items[0]?.value, onChange);
  const collapsed = variant === 'collapsed';
  return (
    <nav {...forma('sidebar-navigation', { label, variant, value: current })} className="f-sidebar" data-variant={variant} aria-label={label}>
      {header && <div className="f-sidebar-head">{header}</div>}
      <div className="f-sidebar-groups">
        {groups.map((g, i) => (
          <div key={i} className="f-sidebar-group">
            {g.heading && !collapsed && <span className="f-sidebar-heading">{g.heading}</span>}
            {g.items.map((item) => (
              <button key={item.value} type="button" aria-current={item.value === current ? 'page' : undefined} aria-label={collapsed ? item.label : undefined} title={collapsed ? item.label : undefined} onClick={() => setCurrent(item.value)}>
                <Icon name={item.icon} size={18} />
                {!collapsed && <><span>{item.label}</span>{item.badge && <em>{item.badge}</em>}</>}
              </button>
            ))}
          </div>
        ))}
      </div>
      {footer && <div className="f-sidebar-foot">{footer}</div>}
    </nav>
  );
}
