import { forma } from '@/design-system/variants';
import { Avatar } from './Avatar';

export interface AvatarGroupProps {
  names: string[];
  max?: number;
  size?: 'small' | 'medium' | 'large';
}

export function AvatarGroup({ names, max = 4, size = 'medium' }: AvatarGroupProps) {
  const rest = names.length - max;
  return (
    <span {...forma('avatar-group', { size, max, people: names.length })} className="f-avatar-group" role="group" aria-label={names.join(', ')}>
      {names.slice(0, max).map((n) => <Avatar key={n} name={n} size={size} />)}
      {rest > 0 && <span className="f-avatar-more" aria-label={`${rest} more`}>+{rest}</span>}
    </span>
  );
}
