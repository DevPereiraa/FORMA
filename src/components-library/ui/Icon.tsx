import type { SVGProps } from 'react';
import { iconComponents, type IconName } from '@/design-system/icons';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name' | 'ref'> {
  name: IconName;
  size?: number | string;
  strokeWidth?: number;
}

/** Renders a system icon by name. Decorative by default: label the control, not the icon. */
export function Icon({ name, size = 16, strokeWidth = 1.75, ...rest }: IconProps) {
  const Glyph = iconComponents[name];
  return <Glyph aria-hidden="true" size={size} strokeWidth={strokeWidth} {...rest} />;
}
