import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { forma } from '@/design-system/variants';
import { useDismiss } from './hooks';
import { Menu, type MenuItem } from './Menu';

export interface ContextMenuProps {
  label: string;
  items: MenuItem[];
  state?: 'default' | 'open';
  /** Region that reacts to right click, or to Shift + F10. */
  children: ReactNode;
}

export function ContextMenu({ label, items, state = 'default', children }: ContextMenuProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const close = () => setPoint(null);
  useDismiss(wrap, point !== null, close);
  const at = point ?? (state === 'open' ? { x: 48, y: 48 } : null);
  const onContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    const box = wrap.current!.getBoundingClientRect();
    // The canvas can be scaled, so pointer coordinates are converted to local pixels.
    const scale = box.width / wrap.current!.offsetWidth || 1;
    setPoint({ x: (e.clientX - box.left) / scale, y: (e.clientY - box.top) / scale });
  };
  const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) { e.preventDefault(); setPoint({ x: 24, y: 24 }); } };
  return (
    <div {...forma('context-menu', { label, state: at ? 'open' : 'default', items: items.length })} ref={wrap} className="f-context" tabIndex={0} aria-label={label} role="group" onContextMenu={onContextMenu} onKeyDown={onKeyDown}>
      {children}
      {at && <div className="f-context-menu" style={{ left: at.x, top: at.y }}><Menu label={label} items={items} autoFocus={point !== null} onClose={close} /></div>}
    </div>
  );
}
