import type { TextareaHTMLAttributes } from 'react';
import { forma } from '@/design-system/variants';
import { FieldShell, fieldState, type FieldProps } from './Field';
import { useControlled } from './hooks';

export interface TextareaProps extends FieldProps, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange' | 'required' | 'disabled'> {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Shows a character counter next to the helper text. */
  showCount?: boolean;
}

export function Textarea({ label, helperText, errorMessage, required, state, disabled, value, defaultValue = '', onChange, showCount, rows = 3, style, ...rest }: TextareaProps) {
  const [text, setText] = useControlled(value, defaultValue, onChange);
  const field = { label, helperText, errorMessage, required, state, disabled };
  const root = forma('textarea', { ...field, state: fieldState(field), disabled: undefined, placeholder: rest.placeholder, rows, maxLength: rest.maxLength, showCount }, style);
  const counter = showCount && <span className="f-field-counter">{text.length}{rest.maxLength ? ` / ${rest.maxLength}` : ''}</span>;
  return (
    <FieldShell root={root} {...field} counter={counter}>
      {({ id, describedBy, invalid, disabled: off }) => (
        <span className="f-control f-control-area" data-measure>
          <textarea {...rest} id={id} rows={rows} value={text} onChange={(e) => setText(e.target.value)} required={required} disabled={off} aria-invalid={invalid || undefined} aria-describedby={describedBy} />
        </span>
      )}
    </FieldShell>
  );
}
