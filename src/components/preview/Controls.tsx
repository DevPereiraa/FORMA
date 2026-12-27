import { useState } from 'react';
import { Icon } from '@/components-library/ui';
import { useT } from '@/contexts/PreferencesContext';
import { iconComponents, type IconName } from '@/design-system/icons';
import type { ComponentMeta } from '@/types/component';

export type PreviewValues = Record<string, string | number | boolean>;
interface ControlsProps { meta: ComponentMeta; values: PreviewValues; onChange: (values: PreviewValues) => void; onReset: () => void; floating?: boolean }

const iconNames = Object.keys(iconComponents).sort() as IconName[];

/** Temporary controls for the live preview. They never touch the component definition. */
export function Controls({ meta, values, onChange, onReset, floating }: ControlsProps) {
  const t = useT();
  const [open, setOpen] = useState(() => !floating || window.innerWidth > 1023);
  const set = (name: string, value: string | number | boolean) => onChange({ ...values, [name]: value });
  const body = (
    <div className="x-controls-body">
      {meta.props.filter((p) => p.kind !== 'custom').map((p) => {
        const id = `control-${p.name}`;
        const value = values[p.name];
        if (p.kind === 'boolean') return <label key={p.name} className="x-control x-control-inline" htmlFor={id}><span>{p.name}</span><input id={id} type="checkbox" className="x-check" checked={Boolean(value)} onChange={(e) => set(p.name, e.target.checked)} /></label>;
        return (
          <label key={p.name} className="x-control" htmlFor={id}>
            <span>{p.name}</span>
            {p.kind === 'enum' || p.kind === 'icon' ? (
              <span className="x-select"><select id={id} value={String(value ?? '')} onChange={(e) => set(p.name, e.target.value)}>{p.kind === 'icon' && <option value="">{t.common.none}</option>}{(p.kind === 'icon' ? iconNames : p.options!).map((o) => <option key={o} value={o}>{o}</option>)}</select><Icon name="ChevronDown" size={12} /></span>
            ) : <input id={id} className="x-input" type={p.kind === 'number' ? 'number' : 'text'} min={p.kind === 'number' ? 0 : undefined} value={String(value ?? '')} onChange={(e) => { if (p.kind !== 'number') set(p.name, e.target.value); else if (e.target.value !== '') set(p.name, Number(e.target.value)); }} />}
          </label>
        );
      })}
    </div>
  );
  return (
    <section className="x-controls" data-floating={floating || undefined} data-open={open || undefined} aria-label={t.component.controls}>
      <header>
        {floating ? <button type="button" className="x-controls-toggle" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="SlidersHorizontal" size={14} />{t.component.controls}<Icon name="ChevronDown" size={13} className="x-nav-chevron" /></button> : <h3>{t.component.controls}</h3>}
        {open && <button type="button" className="x-icon-button" aria-label={t.component.resetControls} title={t.component.resetControls} onClick={onReset}><Icon name="RotateCcw" size={14} /></button>}
      </header>
      {open && <>{body}<p className="x-note">{t.component.controlsHint}</p></>}
    </section>
  );
}
