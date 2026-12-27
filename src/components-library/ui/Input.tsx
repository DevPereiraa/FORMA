import type { InputHTMLAttributes, ReactNode } from 'react';
import type { IconName } from '@/design-system/icons';
import { forma } from '@/design-system/variants';
import { FieldShell, fieldState, type FieldProps } from './Field';
import { Icon } from './Icon';

export interface InputProps extends FieldProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'required' | 'disabled'> {
  size?: 'small' | 'medium' | 'large';
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  /** Interactive content after the value, such as a visibility toggle. */
  trailing?: ReactNode;
}

export function Input({ label, helperText, errorMessage, required, state, disabled, size = 'medium', leadingIcon, trailingIcon, trailing, style, ...rest }: InputProps) {
  const field = { label, helperText, errorMessage, required, state, disabled };
  const root = forma('input', { size, ...field, state: fieldState(field), disabled: undefined, placeholder: rest.placeholder, type: rest.type, leadingIcon, trailingIcon }, style);
  return (
    <FieldShell root={root} {...field}>
      {({ id, describedBy, invalid, disabled: off }) => (
        <span className="f-control" data-measure>
          {leadingIcon && <Icon name={leadingIcon} />}
          <input {...rest} id={id} required={required} disabled={off} aria-invalid={invalid || undefined} aria-describedby={describedBy} />
          {trailingIcon && <Icon name={trailingIcon} />}
          {trailing}
        </span>
      )}
    </FieldShell>
  );
}
