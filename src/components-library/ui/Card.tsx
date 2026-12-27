import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import { forma } from '@/design-system/variants';

export interface CardProps {
  variant?: 'outlined' | 'elevated' | 'filled' | 'brand';
  padding?: 'none' | 'small' | 'medium' | 'large';
  title?: string;
  description?: string;
  /** Content aligned to the end of the header. */
  actions?: ReactNode;
  footer?: ReactNode;
  /** Makes the whole card a single action. */
  onClick?: () => void;
  interactive?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
}

export function Card({ variant = 'outlined', padding = 'medium', title, description, actions, footer, onClick, interactive, style, children }: CardProps) {
  const clickable = interactive ?? Boolean(onClick);
  const onKeyDown = (e: KeyboardEvent) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick?.(); } };
  return (
    <section {...forma('card', { variant, padding, title, description, interactive: clickable }, style)} className="f-card" data-variant={variant} data-interactive={clickable || undefined}
      {...(clickable ? { role: 'button', tabIndex: 0, onClick, onKeyDown } : {})}>
      {(title || actions) && (
        <header className="f-card-head">
          <div>
            {title && <h3 className="f-card-title">{title}</h3>}
            {description && <p className="f-card-description">{description}</p>}
          </div>
          {actions && <div className="f-card-actions">{actions}</div>}
        </header>
      )}
      {children}
      {footer && <footer className="f-card-foot">{footer}</footer>}
    </section>
  );
}
