import { Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { forma } from '@/design-system/variants';

export interface ChartSeries { key: string; label: string }

export interface ChartProps {
  /** Describes what the chart shows to assistive technology. */
  label: string;
  variant?: 'line' | 'area' | 'bar';
  data: Record<string, string | number>[];
  /** Key of the category axis. */
  category: string;
  /** Up to three series, colored in fixed order. */
  series: ChartSeries[];
  height?: number;
  format?: (value: number) => string;
}

const color = (i: number) => `var(--chart-series${i + 1})`;

export function Chart({ label, variant = 'line', data, category, series, height = 240, format = (v) => v.toLocaleString('en-US') }: ChartProps) {
  const axis = { stroke: 'transparent', tick: { fill: 'var(--chart-axis)', fontSize: 12 }, tickLine: false } as const;
  const frame = { data, margin: { top: 8, right: 12, bottom: 0, left: 0 }, accessibilityLayer: true } as const;
  const shared = (
    <>
      <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
      <XAxis dataKey={category} {...axis} tickMargin={8} minTickGap={24} />
      <YAxis {...axis} width={48} tickFormatter={format} tickCount={5} />
      <Tooltip
        isAnimationActive={false}
        cursor={variant === 'bar' ? { fill: 'var(--chart-grid)', fillOpacity: 0.45 } : { stroke: 'var(--chart-axis)', strokeWidth: 1 }}
        content={({ active, payload, label: name }) => active && payload?.length ? (
          <div className="f-chart-tooltip">
            <strong>{name}</strong>
            {payload.map((p) => (
              <span key={String(p.dataKey)}>
                <i style={{ background: color(series.findIndex((s) => s.key === p.dataKey)) }} />
                {series.find((s) => s.key === p.dataKey)?.label}
                <b>{format(Number(p.value))}</b>
              </span>
            ))}
          </div>
        ) : null}
      />
    </>
  );
  const dot = { r: 4, stroke: 'var(--color-surface-primary)', strokeWidth: 2 };
  const line = { type: 'monotone', strokeWidth: 2, dot: false, isAnimationActive: false } as const;
  return (
    <figure {...forma('chart', { label, variant, category, series: series.map((s) => s.label).join(', '), points: data.length, height })} className="f-chart" aria-label={label}>
      {series.length > 1 && (
        <figcaption className="f-chart-legend">
          {series.map((s, i) => <span key={s.key}><i style={{ background: color(i) }} />{s.label}</span>)}
        </figcaption>
      )}
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 480, height }}>
          {variant === 'bar' ? (
            <BarChart {...frame} barGap={2} maxBarSize={24}>{shared}{series.map((s, i) => <Bar key={s.key} dataKey={s.key} fill={color(i)} radius={[4, 4, 0, 0]} isAnimationActive={false} />)}</BarChart>
          ) : variant === 'area' ? (
            <AreaChart {...frame}>{shared}{series.map((s, i) => <Area key={s.key} dataKey={s.key} {...line} stroke={color(i)} fill={color(i)} fillOpacity={0.1} activeDot={{ ...dot, fill: color(i) }} />)}</AreaChart>
          ) : (
            <LineChart {...frame}>{shared}{series.map((s, i) => <Line key={s.key} dataKey={s.key} {...line} stroke={color(i)} activeDot={{ ...dot, fill: color(i) }} />)}</LineChart>
          )}
        </ResponsiveContainer>
      </div>
      <table className="f-sr">
        <caption>{label}</caption>
        <thead><tr><th>{category}</th>{series.map((s) => <th key={s.key}>{s.label}</th>)}</tr></thead>
        <tbody>{data.map((row, i) => <tr key={i}><td>{row[category]}</td>{series.map((s) => <td key={s.key}>{format(Number(row[s.key]))}</td>)}</tr>)}</tbody>
      </table>
    </figure>
  );
}
