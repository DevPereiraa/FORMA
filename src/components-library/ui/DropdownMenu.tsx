import { cloneElement, useRef, useState, type ReactElement } from 'react';
import { forma } from '@/design-system/variants';
import { useDismiss } from './hooks';
import { Menu, type MenuItem } from './Menu';

export interface DropdownMenuProps {
  label: string;
  items: MenuItem[];
  heading?: string;
  placement?: 'bottom-start' | 'bottom-end' | 'top-start';
  state?: 'default' | 'open';
  /** The control that opens the menu, usually a Button or Icon Button. */
  trigger: ReactElement<{ onClick?: () => void; 'aria-haspopup'?: 'menu'; 'aria-expanded'?: boolean }>;
}

export function DropdownMenu({ label, items, heading, placement = 'bottom-start', state = 'default', trigger }: DropdownMenuProps) {
  const wrap = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);
  const open = pressed || state === 'open';
  const close = () => {
    if (wrap.current?.querySelector('[role=menu]')?.contains(document.activeElement)) wrap.current.querySelector<HTMLElement>('[aria-haspopup]')?.focus({ preventScroll: true });
    setPressed(false);
  };
  useDismiss(wrap, pressed, close);
  return (
    <span {...forma('dropdown-menu', { label, placement, state: open ? 'open' : 'default', items: items.length, heading })} ref={wrap} className="f-dropdown" data-placement={placement}>
      {cloneElement(trigger, { onClick: () => setPressed(!pressed), 'aria-haspopup': 'menu', 'aria-expanded': open })}
      {open && <Menu label={label} items={items} heading={heading} autoFocus={pressed} onClose={close} />}
    </span>
  );
}
