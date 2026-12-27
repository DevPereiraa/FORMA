import type { AnchorHTMLAttributes } from 'react';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'default' | 'subtle';
  size?: 'small' | 'medium' | 'large';
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  external?: boolean;
}

/** Without `href` it renders a button, so in-app navigation keeps link styling and correct semantics. */
export function Link({ variant = 'default', size = 'medium', state = 'default', external, href, style, children, ...rest }: LinkProps) {
  const root = {
    ...forma('link', { variant, size, state, external, children: typeof children === 'string' ? children : undefined }, style),
    className: 'f-link', 'data-state': state, 'data-variant': variant,
  };
  const content = <>{children}{external && <Icon name="ArrowUpRight" size="1em" />}</>;
  if (!href || state === 'disabled')
    return <button type="button" {...root} disabled={state === 'disabled'} onClick={rest.onClick as never}>{content}</button>;
  return <a {...rest} {...root} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{content}</a>;
}
