import { useId, useRef, type ReactNode } from 'react';
import { forma } from '@/design-system/variants';
import { useFocusTrap } from './hooks';
import { IconButton } from './IconButton';
import { Overlay } from './Overlay';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  placement?: 'right' | 'left' | 'bottom';
  size?: 'small' | 'medium';
  footer?: ReactNode;
  children?: ReactNode;
}

export function Drawer({ open, onClose, title, description, placement = 'right', size = 'small', footer, children }: DrawerProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  if (!open) return null;
  return (
    <Overlay>
      <div {...forma('drawer', { title, description, placement, size, open })} className="f-drawer-root">
        <div className="f-scrim" onClick={onClose} />
        <div ref={ref} className="f-drawer" data-measure data-placement={placement} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}>
          <header>
            <div><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>
            <IconButton size="small" icon="X" label="Close" onClick={onClose} />
          </header>
          <div className="f-drawer-body">{children}</div>
          {footer && <footer>{footer}</footer>}
        </div>
      </div>
    </Overlay>
  );
}
