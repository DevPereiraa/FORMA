import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface TimelineProps {
  label: string;
  size?: 'small' | 'medium';
  items: { id: string; title: string; description?: string; time: string; status?: 'complete' | 'current' | 'upcoming' | 'danger'; icon?: IconName }[];
}

const glyphs: Record<string, IconName> = { complete: 'Check', current: 'Clock', upcoming: 'Minus', danger: 'X' };

export function Timeline({ label, items, size = 'medium' }: TimelineProps) {
  return (
    <ol {...forma('timeline', { label, size, items: items.length })} className="f-timeline" aria-label={label}>
      {items.map(({ id, title, description, time, status = 'upcoming', icon }) => (
        <li key={id} data-status={status}>
          <span className="f-timeline-marker">{size === 'medium' && <Icon name={icon ?? glyphs[status]} size={12} strokeWidth={2.25} />}</span>
          <span className="f-timeline-body">
            <span className="f-timeline-head"><span className="f-timeline-title">{title}</span><time>{time}</time></span>
            {description && <span className="f-timeline-description">{description}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
