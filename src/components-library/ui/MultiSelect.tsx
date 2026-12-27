import { useRef, useState, type KeyboardEvent } from 'react';
import { forma } from '@/design-system/variants';
import { FieldShell, fieldState, type FieldProps, type FieldState } from './Field';
import { useControlled, useDismiss } from './hooks';
import { Icon } from './Icon';
import type { SelectOption } from './Select';

export interface MultiSelectProps extends Omit<FieldProps, 'state'> {
  options: SelectOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
  state?: FieldState | 'open';
}

export function MultiSelect({ label, helperText, errorMessage, required, state = 'default', disabled, options, value, defaultValue = [], onChange, placeholder = 'Search options' }: MultiSelectProps) {
  const [selected, setSelected] = useControlled(value, defaultValue, onChange);
  const [query, setQuery] = useState('');
  const [openState, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrap = useRef<HTMLSpanElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const open = openState || state === 'open';
  useDismiss(wrap, openState, () => setOpen(false));

  const field = { label, helperText, errorMessage, required, disabled, state: state === 'open' ? ('focus' as const) : state };
  const visible = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const toggle = (v: string) => { setSelected(selected.includes(v) ? selected.filter((s) => s !== v) : [...selected, v]); setQuery(''); };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!openState) return setOpen(true);
      if (visible.length) setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length);
    } else if (e.key === 'Enter' && openState && visible[active]) { e.preventDefault(); toggle(visible[active].value); }
    else if (e.key === 'Backspace' && !query && selected.length) setSelected(selected.slice(0, -1));
    else if (e.key === 'Tab') setOpen(false);
  };

  const root = forma('multi-select', { label, helperText, errorMessage, required, placeholder, selected: selected.length, state: open ? 'open' : fieldState(field) });
  return (
    <FieldShell root={root} {...field}>
      {({ id, describedBy, invalid, disabled: off }) => (
        <span className="f-anchor" ref={wrap}>
          <span className="f-control f-control-tags" data-measure onClick={() => { if (!off) { input.current?.focus(); setOpen(true); } }}>
            {selected.map((v) => {
              const text = options.find((o) => o.value === v)?.label ?? v;
              return (
                <span key={v} className="f-chip">
                  {text}
                  <button type="button" disabled={off} aria-label={`Remove ${text}`} onClick={(e) => { e.stopPropagation(); toggle(v); }}><Icon name="X" size={12} /></button>
                </span>
              );
            })}
            <input ref={input} id={id} role="combobox" aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list" aria-invalid={invalid || undefined} aria-describedby={describedBy}
              aria-activedescendant={open && visible[active] ? `${id}-${visible[active].value}` : undefined}
              disabled={off} value={query} placeholder={selected.length ? '' : placeholder} onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }} onKeyDown={onKeyDown} />
            <Icon name="ChevronDown" className="f-chevron" />
          </span>
          {open && (
            <ul className="f-menu f-listbox" role="listbox" aria-multiselectable="true" id={`${id}-list`} aria-label={label ?? placeholder}>
              {visible.map((o, i) => (
                <li key={o.value} id={`${id}-${o.value}`} role="option" aria-selected={selected.includes(o.value)} className="f-menu-item" data-active={(openState && i === active) || undefined} onPointerMove={() => setActive(i)} onClick={() => toggle(o.value)}>
                  <span>{o.label}</span>
                  {selected.includes(o.value) && <Icon name="Check" />}
                </li>
              ))}
              {!visible.length && <li className="f-menu-empty">No matches for “{query}”</li>}
            </ul>
          )}
        </span>
      )}
    </FieldShell>
  );
}
