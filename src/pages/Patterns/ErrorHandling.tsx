import { useState } from 'react';
import { Alert, Button, Card, Input, Skeleton, Stack, Stat, Text } from '@/components-library/ui';
import { useForm } from '@/hooks/useForm';

export function ErrorPattern() {
  const [saved, setSaved] = useState(false);
  const [report, setReport] = useState<'failed' | 'loading' | 'ready'>('failed');
  const [offline, setOffline] = useState(true);
  const form = useForm({ domain: 'northwind' }, (v) => ({ domain: /^[a-z0-9-]+\.[a-z]{2,}$/.test(v.domain.trim()) ? undefined : 'Include the ending, such as northwind.com' }));
  return (
    <Stack gap={24}>
      {offline ? <Alert variant="warning" title="You are offline" description="Changes are kept on this device and sent when the connection returns." action={<Button variant="secondary" size="small" onClick={() => setOffline(false)}>Reconnect</Button>} /> : <Alert variant="success" title="Back online" description="Two pending changes were sent." dismissible />}
      <Card title="Custom domain" description="An error beside the field that caused it">
        <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); setSaved(false); form.submit(() => setSaved(true)); }}>
          <Stack gap={16} align="flex-start"><div style={{ width: '100%' }}><Input label="Domain" helperText="People reach your workspace at this address." {...form.field('domain')} /></div><Button type="submit">Connect domain</Button>{saved && <Text variant="label.medium" tone="success">{`${form.values.domain} is connected.`}</Text>}</Stack>
        </form>
      </Card>
      <Card title="Weekly report" description="An error that only affects this section" actions={report === 'ready' ? <Button variant="ghost" size="small" onClick={() => setReport('failed')}>Simulate failure</Button> : undefined}>
        {report === 'failed' && <Alert variant="danger" title="The report could not be generated" description="The data source took too long to answer." action={<Button variant="secondary" size="small" icon="RefreshCw" onClick={() => { setReport('loading'); setTimeout(() => setReport('ready'), 1100); }}>Try again</Button>} />}
        {report === 'loading' && <Skeleton lines={3} />}
        {report === 'ready' && <Stack direction="row" gap={40} wrap><Stat variant="plain" label="Visits" value="18,402" delta="6.1%" trend="up" /><Stat variant="plain" label="Conversions" value="1,204" delta="1.8%" trend="down" /></Stack>}
      </Card>
    </Stack>
  );
}
