import { useRef } from 'react';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';
import { Icon } from './Icon';
import { Spinner } from './Spinner';

export interface SearchFieldProps {
  /** Accessible name. The placeholder never replaces it. */
  label: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'small' | 'medium' | 'large';
  state?: 'default' | 'hover' | 'focus' | 'disabled' | 'loading';
  shortcut?: string;
}

export function SearchField({ label, placeholder = 'Search', value, defaultValue = '', onChange, size = 'medium', state = 'default', shortcut }: SearchFieldProps) {
  const [text, setText] = useControlled(value, defaultValue, onChange);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div {...forma('search-field', { label, placeholder, size, state, shortcut })} className="f-field f-search" data-state={state} role="search">
      <span className="f-control" data-measure>
        <Icon name="Search" />
        <input ref={input} type="text" inputMode="search" aria-label={label} placeholder={placeholder} value={text} disabled={state === 'disabled'} onChange={(e) => setText(e.target.value)} />
        {state === 'loading' ? <Spinner size="small" variant="inherit" /> : text ? (
          <button type="button" className="f-control-action" aria-label="Clear search" onClick={() => { setText(''); input.current?.focus(); }}><Icon name="X" size={14} /></button>
        ) : shortcut && <kbd>{shortcut}</kbd>}
      </span>
    </div>
  );
}
