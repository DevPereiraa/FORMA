import { useId, useRef, type ReactNode } from 'react';
import { forma } from '@/design-system/variants';
import { useFocusTrap } from './hooks';
import { IconButton } from './IconButton';
import { Overlay } from './Overlay';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: 'small' | 'medium' | 'large';
  footer?: ReactNode;
  children?: ReactNode;
}

export function Modal({ open, onClose, title, description, size = 'medium', footer, children }: ModalProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  if (!open) return null;
  return (
    <Overlay>
      <div {...forma('modal', { title, description, size, open })} className="f-modal-root">
        <div className="f-scrim" onClick={onClose} />
        <div ref={ref} className="f-modal" data-measure role="dialog" aria-modal="true" aria-labelledby={id} aria-describedby={description ? `${id}-d` : undefined} tabIndex={-1}>
          <header>
            <div><h2 id={id}>{title}</h2>{description && <p id={`${id}-d`}>{description}</p>}</div>
            <IconButton size="small" icon="X" label="Close" onClick={onClose} />
          </header>
          {children && <div className="f-modal-body">{children}</div>}
          {footer && <footer>{footer}</footer>}
        </div>
      </div>
    </Overlay>
  );
}
