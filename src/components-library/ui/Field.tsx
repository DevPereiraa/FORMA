import { useId, type ReactNode } from 'react';
import { Icon } from './Icon';

export type FieldState = 'default' | 'hover' | 'focus' | 'error' | 'disabled';

export interface FieldProps {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  required?: boolean;
  state?: FieldState;
  disabled?: boolean;
}

interface FieldShellProps extends FieldProps {
  /** Token prefix of the component using the shell. */
  root: Record<string, unknown>;
  className?: string;
  /** Labels a group instead of a single control. */
  group?: boolean;
  counter?: ReactNode;
  children: (ids: { id: string; describedBy?: string; invalid: boolean; disabled: boolean }) => ReactNode;
}

export const fieldState = ({ state = 'default', errorMessage, disabled }: FieldProps): FieldState =>
  disabled ? 'disabled' : errorMessage && state === 'default' ? 'error' : state;

/** Internal anatomy shared by all fields: label, control, helper and error message. */
export function FieldShell({ root, className = '', label, helperText, errorMessage, required, state, disabled, group, counter, children }: FieldShellProps) {
  const id = useId();
  const current = fieldState({ state, errorMessage, disabled });
  const invalid = current === 'error';
  const message = invalid ? errorMessage : helperText;
  const Label = group ? 'span' : 'label';
  return (
    <div {...root} className={`f-field ${className}`} data-state={current}>
      {label && (
        <Label className="f-field-label" id={`${id}-label`} {...(group ? {} : { htmlFor: id })}>
          {label}
          {required && <span className="f-field-required" aria-hidden="true">*</span>}
        </Label>
      )}
      {children({ id, describedBy: message ? `${id}-message` : undefined, invalid, disabled: current === 'disabled' })}
      {(message || counter) && (
        <span className="f-field-foot">
          {message && (
            <span id={`${id}-message`} className="f-field-message" data-invalid={invalid || undefined} role={invalid ? 'alert' : undefined}>
              {invalid && <Icon name="CircleAlert" size={14} />}
              {message}
            </span>
          )}
          {counter}
        </span>
      )}
    </div>
  );
}
