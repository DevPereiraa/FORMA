import { useState } from 'react';
import { Badge, Card, Chart, EmptyState, IconButton, ProgressBar, SearchField, Stack, Stat, Table, Text, Tooltip } from '@/components-library/ui';
import { channels, type Channel } from '@/mocks/meridian';
import { change, compact, int, money, pct, type Report } from './useReport';

const Help = ({ text }: { text: string }) => <Tooltip content={text} placement="left"><IconButton icon="Info" size="small" label={text} /></Tooltip>;
const Kpi = ({ label, value, now, before, help }: { label: string; value: string; now: number; before?: number; help: string }) => <Stat label={label} value={value} {...change(now, before)} helper={before ? 'vs previous period' : undefined} action={<Help text={help} />} />;
const comparison = [{ key: 'now', label: 'This period' }, { key: 'before', label: 'Previous period' }];

function useChannels(report: Report) {
  const list = report.filters.channels.length ? channels.filter((c) => report.filters.channels.includes(c)) : channels;
  return list.map((c) => { const { now, before } = report.by(c); return { id: c, visitors: now.visitors, customers: now.customers, conversion: now.customers / (now.visitors || 1), revenue: now.revenue, growth: before.revenue ? (now.revenue - before.revenue) / before.revenue : null }; });
}

export function ChannelTable({ report, onOpen }: { report: Report; onOpen: (c: Channel) => void }) {
  const [query, setQuery] = useState('');
  const rows = useChannels(report).filter((r) => r.id.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <Card title="Channels" description="Select a row for details" actions={<div style={{ width: 220 }}><SearchField label="Search channels" placeholder="Search channels" size="small" value={query} onChange={setQuery} /></div>}>
      <Table label="Channels" flush rows={rows} onRowClick={(r) => onOpen(r.id)} empty={<EmptyState variant="search" size="small" title="No channel with this name" description="Try search, social or email." />} columns={[
        { key: 'id', header: 'Channel', sortable: true, render: (r) => <Text variant="label.medium">{r.id}</Text> }, { key: 'visitors', header: 'Visitors', align: 'end', sortable: true, render: (r) => int(r.visitors) }, { key: 'customers', header: 'New customers', align: 'end', sortable: true, render: (r) => int(r.customers) },
        { key: 'conversion', header: 'Conversion', align: 'end', sortable: true, render: (r) => pct(r.conversion) }, { key: 'revenue', header: 'Revenue', align: 'end', sortable: true, render: (r) => money(r.revenue) },
        { key: 'growth', header: 'Growth', align: 'end', sortable: true, sortValue: (r) => r.growth ?? 0, render: (r) => (r.growth === null ? 'n/a' : <Badge size="small" variant={r.growth >= 0 ? 'success' : 'danger'} icon={r.growth >= 0 ? 'ArrowUp' : 'ArrowDown'}>{pct(Math.abs(r.growth))}</Badge>) },
      ]} />
    </Card>
  );
}

export function OverviewView({ report, onOpen }: { report: Report; onOpen: (c: Channel) => void }) {
  const { totals: now, previous: before, series } = report;
  const rate = now.customers / (now.visitors || 1), rateBefore = before ? before.customers / (before.visitors || 1) : undefined;
  return (
    <Stack gap={24}>
      <div className="l-four">
        <Kpi label="Revenue" value={money(now.revenue)} now={now.revenue} before={before?.revenue} help="New subscription revenue, before taxes" /><Kpi label="New customers" value={int(now.customers)} now={now.customers} before={before?.customers} help="Accounts that made a first payment" />
        <Kpi label="Visitors" value={int(now.visitors)} now={now.visitors} before={before?.visitors} help="Unique visitors on the public site" /><Kpi label="Conversion" value={pct(rate, 2)} now={rate} before={rateBefore} help="New customers divided by visitors" />
      </div>
      <div className="l-main-aside">
        <Card title="Revenue" description="Compared with the previous period"><Chart label="Revenue by date" variant="line" category="label" height={280} format={(v) => `$${compact(v)}`} series={before ? comparison : comparison.slice(0, 1)} data={series.map((s) => ({ label: s.label, now: Math.round(s.now.revenue), before: Math.round(s.before?.revenue ?? 0) }))} /></Card>
        <Card title="New customers" description="By channel"><Chart label="New customers by channel" variant="bar" category="id" height={280} series={[{ key: 'customers', label: 'New customers' }]} format={compact} data={useChannels(report).map((c) => ({ id: c.id, customers: Math.round(c.customers) }))} /></Card>
      </div>
      <ChannelTable report={report} onOpen={onOpen} />
    </Stack>
  );
}

export function AcquisitionView({ report }: { report: Report }) {
  const { totals: now, previous: before } = report;
  const ranked = [...useChannels(report)].sort((a, b) => b.visitors - a.visitors);
  const steps = [['Visitors', now.visitors], ['Trials started', now.trials], ['New customers', now.customers]] as const;
  // The three largest channels keep a fixed series each. A longer list is in the table.
  const lines = channels.filter((c) => ranked.slice(0, 3).some((r) => r.id === c));
  return (
    <Stack gap={24}>
      <div className="l-three"><Kpi label="Visitors" value={int(now.visitors)} now={now.visitors} before={before?.visitors} help="Unique visitors on the public site" /><Kpi label="Trials started" value={int(now.trials)} now={now.trials} before={before?.trials} help="Free trials, 14 days each" /><Kpi label="New customers" value={int(now.customers)} now={now.customers} before={before?.customers} help="Accounts that made a first payment" /></div>
      <div className="l-main-aside">
        <Card title="Visitors by channel" description="The three largest channels in this period"><Chart label="Visitors by channel and date" variant="line" category="label" height={300} format={compact} series={lines.map((c) => ({ key: c, label: c }))} data={report.series.map((s) => ({ label: s.label, ...Object.fromEntries(lines.map((c) => [c, report.rows.filter((r) => r.channel === c && r.date >= s.from && r.date <= s.to).reduce((n, r) => n + r.visitors, 0)])) }))} /></Card>
        <Card title="Funnel" description="Share of visitors who reach each step"><Stack gap={24}>{steps.map(([label, value]) => <ProgressBar key={label} label={label} value={(value / (now.visitors || 1)) * 100} showValue valueText={label === 'Visitors' ? int(value) : `${int(value)} (${pct(value / (now.visitors || 1))})`} />)}</Stack></Card>
      </div>
    </Stack>
  );
}

const reasons = [['Price', 38], ['Missing feature', 27], ['Project ended', 21], ['Moved to a competitor', 14]] as const;
export function RetentionView({ report }: { report: Report }) {
  const { totals: now, previous: before, series } = report;
  const kept = 1 - now.lost / (now.customers || 1), keptBefore = before ? 1 - before.lost / (before.customers || 1) : undefined;
  return (
    <Stack gap={24}>
      <div className="l-three"><Kpi label="Net new customers" value={int(now.customers - now.lost)} now={now.customers - now.lost} before={before ? before.customers - before.lost : undefined} help="New customers minus cancellations" /><Kpi label="Cancellations" value={int(now.lost)} now={now.lost} before={before?.lost} help="Subscriptions ended in the period" /><Kpi label="Net growth rate" value={pct(kept)} now={kept} before={keptBefore} help="Share of new customers not offset by cancellations" /></div>
      <div className="l-main-aside">
        <Card title="Customers gained and lost"><Chart label="Customers gained and lost by date" variant="bar" category="label" height={300} format={compact} series={[{ key: 'gained', label: 'Gained' }, { key: 'lost', label: 'Lost' }]} data={series.map((s) => ({ label: s.label, gained: Math.round(s.now.customers), lost: Math.round(s.now.lost) }))} /></Card>
        <Card title="Reasons for leaving" description="From 214 exit answers this year"><Stack gap={20}>{reasons.map(([label, value]) => <ProgressBar key={label} label={label} value={value} showValue />)}</Stack></Card>
      </div>
    </Stack>
  );
}
