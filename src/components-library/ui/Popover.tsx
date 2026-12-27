import { cloneElement, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { forma } from '@/design-system/variants';
import { useDismiss } from './hooks';

export interface PopoverProps {
  title: string;
  description?: string;
  placement?: 'bottom' | 'top' | 'right';
  state?: 'default' | 'open';
  trigger: ReactElement<{ onClick?: () => void; 'aria-haspopup'?: 'dialog'; 'aria-expanded'?: boolean }>;
  children?: ReactNode;
}

export function Popover({ title, description, placement = 'bottom', state = 'default', trigger, children }: PopoverProps) {
  const wrap = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);
  const open = pressed || state === 'open';
  useDismiss(wrap, pressed, () => setPressed(false));
  return (
    <span {...forma('popover', { title, description, placement, state: open ? 'open' : 'default' })} ref={wrap} className="f-popover-anchor">
      {cloneElement(trigger, { onClick: () => setPressed(!pressed), 'aria-haspopup': 'dialog', 'aria-expanded': open })}
      {open && (
        <span className="f-popover" data-measure data-placement={placement} role="dialog" aria-label={title}>
          <strong>{title}</strong>
          {description && <span>{description}</span>}
          {children}
        </span>
      )}
    </span>
  );
}
