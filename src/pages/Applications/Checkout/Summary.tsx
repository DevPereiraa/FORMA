import { Button, Card, Divider, Stack, Text } from '@/components-library/ui';
import { usd } from '@/mocks/library';
import type { CheckoutState } from './useCheckout';

const Line = ({ label, value, tone }: { label: string; value: string; tone?: 'success' }) => <Stack direction="row" justify="space-between"><Text tone="secondary">{label}</Text><Text tone={tone} tabular>{value}</Text></Stack>;

export function Summary({ state, action, loading, onContinue }: { state: CheckoutState; action: string; loading: boolean; onContinue: () => void }) {
  const count = state.lines.reduce((n, l) => n + l.quantity, 0);
  return (
    <Card title="Summary">
      <Stack gap={12}>
        <Line label={`${count} ${count === 1 ? 'item' : 'items'}`} value={usd(state.subtotal, 2)} />{state.promo && <Line label="Promo code" value={`−${usd(state.discount, 2)}`} tone="success" />}
        <Line label={state.delivery.label} value={state.delivery.price ? usd(state.delivery.price, 2) : 'Free'} /><Line label="Estimated tax" value={usd(state.tax, 2)} />
        <Divider />
        <Stack direction="row" justify="space-between" align="baseline"><Text variant="heading.small">Total</Text><Text variant="heading.medium" as="span" tabular>{usd(state.total, 2)}</Text></Stack>
        <Button size="large" fullWidth state={loading ? 'loading' : count ? 'default' : 'disabled'} onClick={onContinue}>{action}</Button>
        {state.step > 0 && <Button variant="ghost" fullWidth icon="ArrowLeft" onClick={() => state.setStep(state.step - 1)}>Back</Button>}
      </Stack>
    </Card>
  );
}
