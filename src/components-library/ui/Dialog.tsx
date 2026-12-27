import { useId, useRef } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Button } from './Button';
import { useFocusTrap } from './hooks';
import { Icon } from './Icon';
import { Overlay } from './Overlay';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'destructive' | 'success';
  icon?: IconName;
  loading?: boolean;
}

const glyphs: Record<string, IconName> = { default: 'Info', destructive: 'Trash2', success: 'CircleCheck' };

/** Interrupts to ask for one decision. For richer content use Modal. */
export function Dialog({ open, onClose, onConfirm, title, description, confirmLabel = 'Confirm', cancelLabel = 'Cancel', variant = 'default', icon, loading }: DialogProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);
  if (!open) return null;
  return (
    <Overlay>
      <div {...forma('dialog', { title, description, confirmLabel, cancelLabel, variant, icon, open })} className="f-modal-root">
        <div className="f-scrim" />
        <div ref={ref} className="f-dialog" data-measure role="alertdialog" aria-modal="true" aria-labelledby={id} aria-describedby={`${id}-d`} tabIndex={-1}>
          <span className="f-dialog-icon"><Icon name={icon ?? glyphs[variant]} size={20} /></span>
          <h2 id={id}>{title}</h2>
          <p id={`${id}-d`}>{description}</p>
          <div className="f-dialog-actions">
            <Button variant="secondary" fullWidth onClick={onClose}>{cancelLabel}</Button>
            <Button variant={variant === 'destructive' ? 'destructive' : 'primary'} fullWidth state={loading ? 'loading' : 'default'} onClick={onConfirm}>{confirmLabel}</Button>
          </div>
        </div>
      </div>
    </Overlay>
  );
}
