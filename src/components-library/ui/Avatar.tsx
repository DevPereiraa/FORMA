import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface AvatarProps {
  name: string;
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  variant?: 'initials' | 'icon';
  status?: 'none' | 'online' | 'busy' | 'offline';
  /** Decorative avatars sit next to a visible name and are hidden from assistive tech. */
  decorative?: boolean;
}

const tones = ['primary', 'secondary', 'warning', 'neutral'] as const;
/** The tone is derived from the name, so a person keeps the same color everywhere. */
const toneOf = (name: string) => tones[[...name].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length];
const initials = (name: string) => { const parts = name.split(' ').filter(Boolean); return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts.at(-1)![0] : '')).toUpperCase(); };

export function Avatar({ name, size = 'medium', variant = 'initials', status = 'none', decorative }: AvatarProps) {
  const tone = variant === 'icon' ? 'neutral' : toneOf(name);
  return (
    <span {...forma('avatar', { name, size, variant, status, tone })} className="f-avatar" role="img" aria-label={status === 'none' ? name : `${name}, ${status}`} aria-hidden={decorative || undefined}>
      {variant === 'icon' ? <Icon name="User" size="52%" /> : initials(name)}
      {status !== 'none' && <span className="f-avatar-status" data-status={status} />}
    </span>
  );
}
