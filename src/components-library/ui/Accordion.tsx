import { useId, useState, type ReactNode } from 'react';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';

export interface AccordionProps {
  items: { id: string; title: string; content: ReactNode }[];
  variant?: 'outlined' | 'plain';
  /** Lets more than one section stay open. */
  multiple?: boolean;
  defaultOpen?: string[];
}

export function Accordion({ items, variant = 'outlined', multiple = false, defaultOpen = [] }: AccordionProps) {
  const uid = useId();
  const [open, setOpen] = useState(defaultOpen);
  const toggle = (id: string) => setOpen((list) => (list.includes(id) ? list.filter((i) => i !== id) : multiple ? [...list, id] : [id]));
  return (
    <div {...forma('accordion', { variant, multiple, items: items.length })} className="f-accordion" data-variant={variant}>
      {items.map((item) => {
        const expanded = open.includes(item.id);
        return (
          <div key={item.id} className="f-accordion-item" data-open={expanded || undefined}>
            <h3><button type="button" id={`${uid}-${item.id}`} aria-expanded={expanded} aria-controls={`${uid}-${item.id}-panel`} onClick={() => toggle(item.id)}>{item.title}<Icon name="ChevronDown" /></button></h3>
            <div className="f-accordion-panel" id={`${uid}-${item.id}-panel`} role="region" aria-labelledby={`${uid}-${item.id}`} inert={!expanded}><div><div className="f-accordion-content">{item.content}</div></div></div>
          </div>
        );
      })}
    </div>
  );
}
