import { useRef, useState, type ChangeEvent } from 'react';

export type Errors<T> = Partial<Record<keyof T, string>>;

/** Text form state. Validates on submit, then live, and moves focus to the first invalid field. */
export function useForm<T extends Record<string, string>>(initial: T, validate: (values: T) => Errors<T>) {
  const [values, setValues] = useState(initial);
  const [submitted, setSubmitted] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const errors: Errors<T> = submitted ? validate(values) : {};
  const set = (name: keyof T, value: string) => setValues((v) => ({ ...v, [name]: value }));
  return {
    form, values, errors, set, setValues,
    /** Props for a text input. */
    field: (name: keyof T & string) => ({ name, value: values[name], errorMessage: errors[name], onChange: (e: ChangeEvent<HTMLInputElement>) => set(name, e.target.value) }),
    /** Props for a select-like control. */
    control: (name: keyof T & string) => ({ value: values[name], errorMessage: errors[name], onChange: (value: string) => set(name, value) }),
    reset: (next: T = initial) => { setValues(next); setSubmitted(false); },
    submit: (onValid: (values: T) => void) => {
      setSubmitted(true);
      if (!Object.values(validate(values)).some(Boolean)) { setSubmitted(false); onValid(values); return; }
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus({ preventScroll: true }));
    },
  };
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
