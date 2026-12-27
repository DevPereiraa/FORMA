import { cloneElement, useId, useState, type ReactElement } from 'react';
import { forma } from '@/design-system/variants';

export interface TooltipProps {
  content: string;
  placement?: 'top' | 'right' | 'bottom' | 'left';
  state?: 'default' | 'visible';
  children: ReactElement<{ 'aria-describedby'?: string }>;
}

export function Tooltip({ content, placement = 'top', state = 'default', children }: TooltipProps) {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const open = hovered || state === 'visible';
  return (
    <span className="f-tooltip-anchor" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}
      onKeyDown={(e) => { if (e.key === 'Escape') setHovered(false); }}>
      {cloneElement(children, { 'aria-describedby': open ? id : undefined })}
      {open && <span {...forma('tooltip', { content, placement, state })} id={id} role="tooltip" className="f-tooltip" data-placement={placement}>{content}</span>}
    </span>
  );
}
