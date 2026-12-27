import { useState } from 'react';
import { ButtonGroup, Card, Chart, ProgressBar, Stack, Stat, Table } from '@/components-library/ui';
import { sources, topPages, visits, visitSeries } from '@/mocks/templates';
import { WorkspaceShell } from './WorkspaceShell';

export function AnalyticsTemplate() {
  const [period, setPeriod] = useState('7');
  const data = visits[period];
  const total = data.reduce((s, d) => s + d.current, 0), before = data.reduce((s, d) => s + d.previous, 0);
  const share = period === '7' ? 1 : 3.8;
  return (
    <WorkspaceShell active="analytics" title="Analytics" description="How people find and use the public site." actions={<ButtonGroup label="Period" value={period} onChange={setPeriod} items={[{ value: '7', label: '7 days' }, { value: '28', label: '28 days' }]} />}>
      <Stack gap={24}>
        <Card title="Visits" description="Compared with the previous period"><Stack gap={20}><Stat variant="plain" size="large" label="Total visits" value={total.toLocaleString('en-US')} delta={`${(((total - before) / before) * 100).toFixed(1)}%`} trend="up" helper={`from ${before.toLocaleString('en-US')}`} /><Chart label="Visits per period" data={data} category="day" series={visitSeries} height={300} format={(v) => (v >= 1000 ? `${v / 1000}k` : String(v))} /></Stack></Card>
        <div className="l-main-aside">
          <Card title="Most visited pages" padding="none"><Table flush label="Most visited pages" rows={topPages.map((p) => ({ ...p, views: Math.round(p.views * share) }))} columns={[{ key: 'id', header: 'Page', sortable: true }, { key: 'views', header: 'Views', align: 'end', sortable: true, render: (r) => r.views.toLocaleString('en-US') }, { key: 'time', header: 'Average time', align: 'end' }, { key: 'exit', header: 'Exit rate', align: 'end', sortable: true, render: (r) => `${r.exit}%` }]} /></Card>
          <Card title="Traffic sources"><Stack gap={20}>{sources.map(([label, value]) => <ProgressBar key={label} label={label} value={value} showValue />)}</Stack></Card>
        </div>
      </Stack>
    </WorkspaceShell>
  );
}
