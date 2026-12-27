import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface TagProps {
  variant?: 'neutral' | 'primary' | 'secondary';
  size?: 'small' | 'medium';
  icon?: IconName;
  /** Adds a remove control. */
  onRemove?: () => void;
  /** Turns the tag into a toggle. */
  onClick?: () => void;
  selected?: boolean;
  children: string;
}

export function Tag({ variant = 'neutral', size = 'medium', icon, onRemove, onClick, selected, children }: TagProps) {
  const root = { ...forma('tag', { variant: selected ? 'primary' : variant, size, icon, selected, removable: Boolean(onRemove) || undefined, children }), className: 'f-tag', 'data-variant': variant };
  const glyph = (selected || icon) && <Icon name={selected ? 'Check' : icon!} size={14} />;
  if (onClick) return <button type="button" {...root} aria-pressed={Boolean(selected)} onClick={onClick}>{glyph}{children}</button>;
  return (
    <span {...root}>
      {glyph}{children}
      {onRemove && <button type="button" className="f-tag-remove" aria-label={`Remove ${children}`} onClick={onRemove}><Icon name="X" size={12} /></button>}
    </span>
  );
}
