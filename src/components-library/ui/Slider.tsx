import type { CSSProperties } from 'react';
import { forma } from '@/design-system/variants';
import { useControlled } from './hooks';

export interface SliderProps {
  label: string;
  /** A pair turns the slider into a range. */
  value?: number | [number, number];
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  variant?: 'single' | 'range';
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  format?: (value: number) => string;
  state?: 'default' | 'focus' | 'disabled';
}

export function Slider({ label, variant = 'single', value, defaultValue, onChange, min = 0, max = 100, step = 1, showValue = true, format = String, state = 'default' }: SliderProps) {
  const range = variant === 'range';
  const [raw, setRaw] = useControlled<number | [number, number]>(value, defaultValue ?? (range ? [min, max] : min), onChange);
  const pair: [number, number] = Array.isArray(raw) ? raw : range ? [min, raw] : [min, raw];
  const [low, high] = pair;
  const pct = (n: number) => ((n - min) / (max - min)) * 100;
  const track = { '--from': `${range ? pct(low) : 0}%`, '--to': `${pct(high)}%` } as CSSProperties;
  const common = { type: 'range', min, max, step, disabled: state === 'disabled' } as const;
  return (
    <div {...forma('slider', { label, variant, min, max, step, showValue, state, value: range ? `${low}–${high}` : high })} className="f-slider" data-state={state}>
      <div className="f-slider-head">
        <span className="f-slider-label">{label}</span>
        {showValue && <span className="f-slider-value">{range ? `${format(low)} – ${format(high)}` : format(high)}</span>}
      </div>
      <div className="f-slider-track" style={track} data-measure data-range={range || undefined}>
        {range && <input {...common} aria-label={`${label}, minimum`} aria-valuetext={format(low)} value={low} onChange={(e) => setRaw([Math.min(+e.target.value, high - step), high])} />}
        <input {...common} aria-label={range ? `${label}, maximum` : label} aria-valuetext={format(high)} value={high} onChange={(e) => setRaw(range ? [low, Math.max(+e.target.value, low + step)] : +e.target.value)} />
      </div>
    </div>
  );
}
