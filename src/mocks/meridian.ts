/** Daily figures for Meridian, generated once from fixed weights so every filter works on the same data. */
export const channels = ['Search', 'Referral', 'Social', 'Email', 'Partners'] as const;
export const regions = ['Europe', 'Americas', 'Asia Pacific'] as const;
export type Channel = (typeof channels)[number];
export type Region = (typeof regions)[number];
export interface DayRecord { date: string; channel: Channel; region: Region; visitors: number; trials: number; customers: number; revenue: number; lost: number }

const traffic: Record<Channel, number> = { Search: 420, Referral: 210, Social: 260, Email: 120, Partners: 90 };
const conversion: Record<Channel, number> = { Search: 0.034, Referral: 0.046, Social: 0.016, Email: 0.061, Partners: 0.052 };
const share: Record<Region, number> = { Europe: 0.42, Americas: 0.37, 'Asia Pacific': 0.21 };
const DAYS = 400;
export const lastDay = '2026-12-14';

export const toIso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromIso = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (iso: string, n: number) => { const d = fromIso(iso); d.setDate(d.getDate() + n); return toIso(d); };

let seed = 7;
const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

export const firstDay = addDays(lastDay, 1 - DAYS);
export const records: DayRecord[] = Array.from({ length: DAYS }, (_, i) => i).flatMap((i) => {
  const date = addDays(firstDay, i);
  const weekday = fromIso(date).getDay();
  const week = weekday === 0 || weekday === 6 ? 0.62 : 1.08;
  const growth = 0.72 + (i / DAYS) * 0.5 + Math.sin(i / 31) * 0.07;
  return channels.flatMap((channel) => regions.map((region) => {
    const visitors = Math.round(traffic[channel] * share[region] * week * growth * (0.84 + random() * 0.32));
    const customers = visitors * conversion[channel] * (0.85 + random() * 0.3) * (0.9 + (i / DAYS) * 0.2);
    return { date, channel, region, visitors, trials: customers * 2.7, customers, revenue: customers * (58 + random() * 14), lost: customers * (0.46 - (i / DAYS) * 0.12) * (0.9 + random() * 0.2) };
  }));
});

export type Totals = Record<'visitors' | 'trials' | 'customers' | 'revenue' | 'lost', number>;
export const sum = (rows: DayRecord[]): Totals => rows.reduce((t, r) => ({ visitors: t.visitors + r.visitors, trials: t.trials + r.trials, customers: t.customers + r.customers, revenue: t.revenue + r.revenue, lost: t.lost + r.lost }), { visitors: 0, trials: 0, customers: 0, revenue: 0, lost: 0 });
export const daysBetween = (a: string, b: string) => Math.round((fromIso(b).getTime() - fromIso(a).getTime()) / 864e5) + 1;

/** Splits a period into days, weeks or months, depending on its length. */
export function buckets(start: string, end: string) {
  const days = daysBetween(start, end);
  const list: { label: string; from: string; to: string }[] = [];
  const short = (iso: string) => fromIso(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  if (days > 120) {
    for (let at = start; at <= end;) {
      const d = fromIso(at), to = toIso(new Date(d.getFullYear(), d.getMonth() + 1, 0));
      list.push({ label: d.toLocaleDateString('en-US', { month: 'short' }), from: at, to: to < end ? to : end });
      at = addDays(to, 1);
    }
    return list;
  }
  const step = days > 31 ? 7 : 1;
  for (let at = start; at <= end; at = addDays(at, step)) { const to = addDays(at, step - 1); list.push({ label: short(at), from: at, to: to < end ? to : end }); }
  return list;
}
