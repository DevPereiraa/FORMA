import { useRef, useState, type KeyboardEvent } from 'react';
import { forma } from '@/design-system/variants';
import { FieldShell, fieldState, type FieldProps, type FieldState } from './Field';
import { useControlled, useDismiss } from './hooks';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

export type DateRange = [start: string, end: string];

export interface DatePickerProps extends Omit<FieldProps, 'state'> {
  /** ISO dates. Single mode uses the first entry only. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  variant?: 'single' | 'range';
  placeholder?: string;
  size?: 'small' | 'medium' | 'large';
  state?: FieldState | 'open';
  /** Side of the field the calendar aligns to. */
  align?: 'start' | 'end';
  ariaLabel?: string;
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const pretty = (s: string) => parse(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const shift = (d: Date, days: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
const weekdays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function DatePicker({
  label, helperText, errorMessage, required, state = 'default', disabled, value, defaultValue = [], onChange,
  variant = 'single', placeholder, size = 'medium', align = 'start', ariaLabel,
}: DatePickerProps) {
  const [dates, setDates] = useControlled(value, defaultValue, onChange);
  const [draft, setDraft] = useState<string | null>(null);
  const [openState, setOpen] = useState(false);
  const [cursor, setCursor] = useState(() => (dates[0] ? parse(dates[0]) : new Date(2026, 10, 12)));
  const wrap = useRef<HTMLSpanElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const open = openState || state === 'open';
  const close = () => { setOpen(false); setDraft(null); };
  useDismiss(wrap, openState, close);

  const field = { label, helperText, errorMessage, required, disabled, state: state === 'open' ? ('focus' as const) : state };
  const hint = placeholder ?? (variant === 'range' ? 'Select a date range' : 'Select a date');
  const text = dates.length ? dates.map(pretty).join(' – ') : hint;

  const choose = (day: string) => {
    if (variant === 'single') { setDates([day]); close(); return; }
    if (!draft) { setDraft(day); return; }
    setDates([draft, day].sort()); close();
  };
  const move = (next: Date) => {
    setCursor(next);
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${iso(next)}"]`)?.focus({ preventScroll: true }));
  };
  const onGridKey = (e: KeyboardEvent) => {
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (delta) { e.preventDefault(); move(shift(cursor, delta)); }
    if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); move(new Date(cursor.getFullYear(), cursor.getMonth() + (e.key === 'PageUp' ? -1 : 1), 1)); }
  };

  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const days = Array.from({ length: 42 }, (_, i) => shift(first, i - first.getDay()));
  const [from, to] = draft ? [draft, draft] : dates;
  const root = forma('date-picker', { variant, size, label, helperText, errorMessage, required, placeholder: hint, value: dates.join(' – '), state: open ? 'open' : fieldState(field) });

  return (
    <FieldShell root={root} {...field}>
      {({ id, describedBy, invalid, disabled: off }) => (
        <span className="f-anchor" ref={wrap}>
          <button type="button" id={id} className="f-control f-control-button" data-measure data-open={open || undefined} disabled={off} aria-haspopup="dialog" aria-expanded={open}
            aria-label={label ? undefined : `${ariaLabel ?? 'Date'}: ${text}`} aria-invalid={invalid || undefined} aria-describedby={describedBy} onClick={() => (openState ? close() : setOpen(true))}>
            <Icon name="Calendar" />
            <span className="f-control-value" data-empty={!dates.length || undefined}>{text}</span>
          </button>
          {open && (
            <div className="f-menu f-calendar" role="dialog" aria-label="Choose date" data-align={align}>
              <div className="f-calendar-head">
                <IconButton size="small" icon="ChevronLeft" label="Previous month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))} />
                <strong aria-live="polite">{cursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong>
                <IconButton size="small" icon="ChevronRight" label="Next month" onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))} />
              </div>
              <div className="f-calendar-grid" ref={grid} onKeyDown={onGridKey}>
                {weekdays.map((d) => <span key={d} className="f-calendar-weekday">{d}</span>)}
                {days.map((d) => {
                  const key = iso(d);
                  const edge = key === from || key === to;
                  return (
                    <button key={key} type="button" data-day={key} data-outside={d.getMonth() !== cursor.getMonth() || undefined} data-edge={edge || undefined}
                      data-within={(from && to && key > from && key < to) || undefined} aria-pressed={edge} aria-label={pretty(key)} tabIndex={key === iso(cursor) ? 0 : -1} onClick={() => choose(key)}>
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
              {variant === 'range' && <p className="f-calendar-hint">{draft ? 'Select an end date' : 'Select a start date'}</p>}
            </div>
          )}
        </span>
      )}
    </FieldShell>
  );
}
