import { useEffect, useRef, type KeyboardEvent } from 'react';
import type { IconName } from '@/design-system/icons';
import { Icon } from './Icon';

export interface MenuItem {
  id: string;
  label: string;
  icon?: IconName;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  /** Starts a new group above the item. */
  separator?: boolean;
  onSelect?: () => void;
}

interface MenuProps { label: string; items: MenuItem[]; autoFocus?: boolean; onClose: () => void; heading?: string }

/** Internal menu surface shared by Dropdown Menu and Context Menu. */
export function Menu({ label, items, autoFocus, onClose, heading }: MenuProps) {
  const root = useRef<HTMLDivElement>(null);
  const buttons = () => [...(root.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])];
  useEffect(() => { if (autoFocus) buttons()[0]?.focus({ preventScroll: true }); }, [autoFocus]);
  const onKeyDown = (e: KeyboardEvent) => {
    const list = buttons();
    const at = list.indexOf(document.activeElement as HTMLButtonElement);
    const next = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: list.length - 1 }[e.key];
    if (next !== undefined) { e.preventDefault(); list[(next + list.length) % list.length]?.focus({ preventScroll: true }); }
    if (e.key === 'Tab') onClose();
  };
  return (
    <div ref={root} className="f-menu" role="menu" aria-label={label} onKeyDown={onKeyDown}>
      {heading && <span className="f-menu-heading">{heading}</span>}
      {items.map((item) => (
        <div key={item.id} role="none">
          {item.separator && <span className="f-menu-separator" role="separator" />}
          <button type="button" role="menuitem" className="f-menu-item" data-danger={item.destructive || undefined} disabled={item.disabled} onClick={() => { item.onSelect?.(); onClose(); }}>
            {item.icon && <Icon name={item.icon} />}
            <span>{item.label}</span>
            {item.shortcut && <kbd>{item.shortcut}</kbd>}
          </button>
        </div>
      ))}
    </div>
  );
}
