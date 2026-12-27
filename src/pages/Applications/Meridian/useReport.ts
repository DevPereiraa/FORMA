import { useMemo, useState } from 'react';
import { addDays, buckets, daysBetween, firstDay, lastDay, records, sum, type Channel, type Region } from '@/mocks/meridian';

export const presets = [{ value: '7', label: 'Last 7 days' }, { value: '28', label: 'Last 28 days' }, { value: '90', label: 'Last 90 days' }, { value: '180', label: 'Last 180 days' }];
const initial = { period: [addDays(lastDay, -27), lastDay], region: 'all', channels: [] as string[] };

/** Filters and the figures derived from them. Every screen of Meridian reads this. */
export function useReport() {
  const [filters, setFilters] = useState(initial);
  const [start, end] = filters.period;
  const days = daysBetween(start, end);
  const preset = end === lastDay && presets.some((p) => p.value === String(days)) ? String(days) : 'custom';
  const data = useMemo(() => {
    const scoped = records.filter((r) => (filters.region === 'all' || r.region === (filters.region as Region)) && (!filters.channels.length || filters.channels.includes(r.channel)));
    const between = (a: string, b: string) => scoped.filter((r) => r.date >= a && r.date <= b);
    const previousStart = addDays(start, -days);
    const hasPrevious = previousStart >= firstDay;
    const rows = between(start, end), before = hasPrevious ? between(previousStart, addDays(start, -1)) : [];
    const by = (channel: Channel) => ({ now: sum(rows.filter((r) => r.channel === channel)), before: sum(before.filter((r) => r.channel === channel)) });
    return { rows, totals: sum(rows), previous: hasPrevious ? sum(before) : null, series: buckets(start, end).map((b) => ({ ...b, now: sum(between(b.from, b.to)), before: hasPrevious ? sum(between(addDays(b.from, -days), addDays(b.to, -days))) : null })), by, scoped };
  }, [filters, start, end, days]);
  return {
    filters, days, preset, ...data,
    setPeriod: (period: string[]) => { if (period.length === 2) setFilters((f) => ({ ...f, period })); },
    setPreset: (n: string) => setFilters((f) => ({ ...f, period: [addDays(lastDay, 1 - Number(n)), lastDay] })),
    setRegion: (region: string) => setFilters((f) => ({ ...f, region })), setChannels: (list: string[]) => setFilters((f) => ({ ...f, channels: list })),
    reset: () => setFilters(initial), changed: filters !== initial && JSON.stringify(filters) !== JSON.stringify(initial),
  };
}
export type Report = ReturnType<typeof useReport>;

export const int = (v: number) => Math.round(v).toLocaleString('en-US');
export const money = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;
export const compact = (v: number) => (v >= 1000 ? `${Number((v / 1000).toFixed(1))}k` : String(Math.round(v)));
export const pct = (v: number, d = 1) => `${(v * 100).toFixed(d)}%`;
/** Change against the previous period, ready for a Stat. */
export function change(now: number, before?: number) {
  if (!before) return {};
  const v = (now - before) / before;
  return { delta: `${Math.abs(v * 100).toFixed(1)}%`, trend: (Math.abs(v) < 0.0005 ? 'flat' : v > 0 ? 'up' : 'down') as 'up' | 'down' | 'flat' };
}
