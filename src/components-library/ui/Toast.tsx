import { useCallback, useRef, useState } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface ToastProps {
  variant?: 'neutral' | 'success' | 'warning' | 'danger';
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

const glyphs: Record<string, IconName> = { neutral: 'Info', success: 'CircleCheck', warning: 'TriangleAlert', danger: 'CircleAlert' };

export function Toast({ variant = 'neutral', title, description, actionLabel, onAction, onDismiss }: ToastProps) {
  return (
    <div {...forma('toast', { variant, title, description, actionLabel })} className="f-toast" role={variant === 'danger' ? 'alert' : 'status'}>
      <Icon name={glyphs[variant]} size={20} className="f-toast-icon" />
      <div className="f-toast-body">
        <span className="f-toast-title">{title}</span>
        {description && <span className="f-toast-description">{description}</span>}
      </div>
      {actionLabel && <button type="button" className="f-toast-action" onClick={onAction}>{actionLabel}</button>}
      {onDismiss && <button type="button" className="f-toast-close" aria-label="Dismiss" onClick={onDismiss}><Icon name="X" /></button>}
    </div>
  );
}

type QueuedToast = Omit<ToastProps, 'onDismiss'> & { id: number };

/** Local toast queue. Render `region` inside the surface that owns the feedback. */
export function useToasts(duration = 4500) {
  const [items, setItems] = useState<QueuedToast[]>([]);
  const next = useRef(0);
  const dismiss = useCallback((id: number) => setItems((list) => list.filter((t) => t.id !== id)), []);
  const push = useCallback((toast: Omit<QueuedToast, 'id'>) => {
    const id = next.current++;
    setItems((list) => [...list.slice(-2), { ...toast, id }]);
    setTimeout(() => dismiss(id), duration);
  }, [dismiss, duration]);
  const region = (
    <div className="f-toast-region">
      {items.map(({ id, onAction, ...t }) => <Toast key={id} {...t} onAction={() => { onAction?.(); dismiss(id); }} onDismiss={() => dismiss(id)} />)}
    </div>
  );
  return { push, region };
}
