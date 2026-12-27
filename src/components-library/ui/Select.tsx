import { useRef, useState, type KeyboardEvent } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { FieldShell, fieldState, type FieldProps, type FieldState } from './Field';
import { useControlled, useDismiss } from './hooks';
import { Icon } from './Icon';

export interface SelectOption { value: string; label: string; disabled?: boolean }

export interface SelectProps extends Omit<FieldProps, 'state'> {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: 'small' | 'medium' | 'large';
  state?: FieldState | 'open';
  leadingIcon?: IconName;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
}

export function Select({
  label, helperText, errorMessage, required, state = 'default', disabled, options, value, defaultValue = '', onChange,
  placeholder = 'Select an option', size = 'medium', leadingIcon, ariaLabel,
}: SelectProps) {
  const [current, setCurrent] = useControlled(value, defaultValue, onChange);
  const [openState, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const wrap = useRef<HTMLSpanElement>(null);
  const open = openState || state === 'open';
  useDismiss(wrap, openState, () => setOpen(false));

  const field = { label, helperText, errorMessage, required, disabled, state: state === 'open' ? ('focus' as const) : state };
  const selected = options.find((o) => o.value === current);

  const show = () => { setOpen(true); setActive(Math.max(0, options.findIndex((o) => o.value === current))); };
  const choose = (o?: SelectOption) => { if (o && !o.disabled) { setCurrent(o.value); setOpen(false); } };
  const step = (from: number, delta: number) => {
    let next = from;
    do next = (next + delta + options.length) % options.length; while (options[next].disabled && next !== from);
    setActive(next);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (!openState) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); step(active, 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); step(active, -1); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
    else if (e.key === 'End') { e.preventDefault(); setActive(options.length - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(options[active]); }
    else if (e.key === 'Tab') setOpen(false);
    else if (e.key.length === 1) {
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit >= 0) setActive(hit);
    }
  };

  const root = forma('select', { size, label, helperText, errorMessage, required, placeholder, leadingIcon, value: current, state: open ? 'open' : fieldState(field) });
  return (
    <FieldShell root={root} {...field}>
      {({ id, describedBy, invalid, disabled: off }) => (
        <span className="f-anchor" ref={wrap}>
          <button
            type="button" id={id} className="f-control f-control-button" data-measure data-open={open || undefined} role="combobox" disabled={off}
            aria-expanded={open} aria-haspopup="listbox" aria-controls={`${id}-list`} aria-label={label ? undefined : ariaLabel ?? placeholder}
            aria-invalid={invalid || undefined} aria-describedby={describedBy}
            aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
            onClick={() => (openState ? setOpen(false) : show())} onKeyDown={onKeyDown}
          >
            {leadingIcon && <Icon name={leadingIcon} />}
            <span className="f-control-value" data-empty={!selected || undefined}>{selected?.label ?? placeholder}</span>
            <Icon name="ChevronDown" className="f-chevron" />
          </button>
          {open && (
            <ul className="f-menu f-listbox" role="listbox" id={`${id}-list`} aria-label={label ?? ariaLabel ?? placeholder}>
              {options.map((o, i) => (
                <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === current} aria-disabled={o.disabled || undefined}
                  className="f-menu-item" data-active={i === active || undefined} onPointerMove={() => setActive(i)} onClick={() => choose(o)}>
                  <span>{o.label}</span>
                  {o.value === current && <Icon name="Check" />}
                </li>
              ))}
            </ul>
          )}
        </span>
      )}
    </FieldShell>
  );
}
