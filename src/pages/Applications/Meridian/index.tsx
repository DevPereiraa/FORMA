import { useState } from 'react';
import { Avatar, Badge, Button, Card, Chart, Drawer, DropdownMenu, IconButton, List, SidebarNavigation, Stack, Stat, Switch, Tabs, Text, TopNavigation, useToasts, type SidebarItem } from '@/components-library/ui';
import { useWidth } from '@/hooks/useWidth';
import type { Channel } from '@/mocks/meridian';
import { Filters } from './Filters';
import { AcquisitionView, ChannelTable, OverviewView, RetentionView } from './Views';
import { change, compact, int, money, pct, useReport } from './useReport';

export type MeridianTab = 'overview' | 'acquisition' | 'retention';
const items: SidebarItem[] = [{ value: 'growth', label: 'Growth report', icon: 'ChartLine' }, { value: 'channels', label: 'Channels', icon: 'Megaphone' }, { value: 'alerts', label: 'Alerts', icon: 'Bell' }];
const alerts = [['Revenue drops more than 10%', 'Compared with the previous week'], ['Conversion below 3%', 'Checked every morning'], ['Cancellations above average', 'Compared with the last 90 days']];

export function Meridian({ initialTab = 'overview' }: { initialTab?: MeridianTab }) {
  const [ref, width] = useWidth<HTMLDivElement>(1440);
  const report = useReport();
  const toasts = useToasts();
  const [area, setArea] = useState('growth');
  const [tab, setTab] = useState<string>(initialTab);
  const [channel, setChannel] = useState<Channel | null>(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState([true, true, false]);
  const stacked = width < 640;
  const go = (v: string) => { setArea(v); setMenu(false); };
  const detail = channel && report.by(channel);

  const exportCsv = () => {
    const csv = ['date,visitors,customers,revenue', ...report.series.map((s) => [s.from, s.now.visitors, Math.round(s.now.customers), Math.round(s.now.revenue)].join(','))].join('\n');
    void navigator.clipboard?.writeText(csv);
    toasts.push({ variant: 'success', title: 'Data copied as CSV', description: `${report.series.length} rows` });
  };
  const account = <DropdownMenu label="Account" heading="Sara Lindqvist" placement="bottom-end" trigger={<Button variant="ghost" icon="ChevronDown" iconPosition="end">Sara</Button>} items={[{ id: 'alerts', label: 'Manage alerts', icon: 'Bell', onSelect: () => setArea('alerts') }, { id: 'reset', label: 'Reset filters', icon: 'RotateCcw', onSelect: report.reset }]} />;
  const title = { growth: 'Growth report', channels: 'Channels', alerts: 'Alerts' }[area]!;
  return (
    <div ref={ref} className="l-shell" data-stacked={stacked || undefined}>
      {stacked ? <TopNavigation brand="Meridian" brandIcon="Compass" actions={<IconButton icon="Menu" label="Open menu" onClick={() => setMenu(true)} />} />
        : <SidebarNavigation label="Meridian" variant={width < 1100 ? 'collapsed' : 'expanded'} value={area} onChange={go} groups={[{ items }]} header={width < 1100 ? <Avatar name="Meridian" decorative /> : <Stack direction="row" gap={12} align="center"><Avatar name="Meridian" decorative /><Text variant="heading.xsmall">Meridian</Text></Stack>} />}
      <div className="l-page">
        <div className="l-title">
          <Stack gap={4}><Text variant="heading.xlarge">{title}</Text><Text tone="secondary">{area === 'alerts' ? 'Messages sent when a number leaves its usual range.' : `${report.days} days, ${report.filters.region === 'all' ? 'all regions' : report.filters.region}`}</Text></Stack>
          {area !== 'alerts' && <Stack direction="row" gap={8}><Button variant="secondary" icon="Copy" onClick={exportCsv}>Copy data</Button>{!stacked && account}</Stack>}
        </div>
        {area === 'alerts' ? <Card padding="large"><Stack gap={24}>{alerts.map(([label, description], i) => <Switch key={label} label={label} description={description} labelPosition="start" checked={active[i]} onChange={(on) => { setActive(active.map((a, n) => (n === i ? on : a))); toasts.push({ variant: 'success', title: `Alert turned ${on ? 'on' : 'off'}` }); }} />)}</Stack></Card> : (
          <Stack gap={24}>
            <Filters report={report} />
            {area === 'channels' ? <ChannelTable report={report} onOpen={setChannel} /> : (
              <>
                <Tabs label="Report sections" value={tab} onChange={setTab} items={[{ value: 'overview', label: 'Overview' }, { value: 'acquisition', label: 'Acquisition' }, { value: 'retention', label: 'Retention' }]} />
                {tab === 'overview' ? <OverviewView report={report} onOpen={setChannel} /> : tab === 'acquisition' ? <AcquisitionView report={report} /> : <RetentionView report={report} />}
              </>
            )}
          </Stack>
        )}
      </div>
      <Drawer open={Boolean(detail)} onClose={() => setChannel(null)} title={channel ?? ''} description={`${report.days} days compared with the previous ${report.days}`}>
        {detail && channel && (
          <Stack gap={24}>
            <div className="l-two" style={{ gridTemplateColumns: '1fr 1fr' }}><Stat variant="plain" label="Revenue" value={money(detail.now.revenue)} {...change(detail.now.revenue, detail.before.revenue)} /><Stat variant="plain" label="New customers" value={int(detail.now.customers)} {...change(detail.now.customers, detail.before.customers)} /></div>
            <Chart label={`Visitors from ${channel}`} variant="area" category="label" height={200} format={compact} series={[{ key: 'visitors', label: 'Visitors' }]} data={report.series.map((s) => ({ label: s.label, visitors: report.rows.filter((r) => r.channel === channel && r.date >= s.from && r.date <= s.to).reduce((n, r) => n + r.visitors, 0) }))} />
            <List label="Channel details" variant="divided" items={[{ id: 'v', title: 'Visitors', trailing: <Text variant="label.medium">{int(detail.now.visitors)}</Text> }, { id: 'c', title: 'Conversion', trailing: <Text variant="label.medium">{pct(detail.now.customers / (detail.now.visitors || 1))}</Text> }, { id: 's', title: 'Status', trailing: <Badge size="small" dot variant="success">Tracking</Badge> }]} />
          </Stack>
        )}
      </Drawer>
      <Drawer open={menu} onClose={() => setMenu(false)} title="Menu" placement="left"><List label="Meridian" items={items.map((i) => ({ id: i.value, title: i.label, icon: i.icon, onClick: () => go(i.value) }))} /></Drawer>
      {toasts.region}
    </div>
  );
}
