import { Button, Card, EmptyState, List, Stack, Text, Timeline } from '@/components-library/ui';
import { usd } from '@/mocks/library';
import type { CheckoutState } from './useCheckout';

export function ConfirmationStep({ state }: { state: CheckoutState }) {
  return (
    <div className="l-center" style={{ maxWidth: 880 }}>
      <Stack gap={24}>
        <EmptyState icon="CircleCheck" title="Thank you, Clara" description="Order OL-20418 is confirmed. This is a fictional order, so nothing will be charged or shipped." action={<Button variant="secondary" onClick={state.restart}>Start a new order</Button>} />
        <div className="l-two">
          <Card title="What happens next"><Timeline label="Order progress" items={[{ id: '1', title: 'Order placed', description: state.method === 'card' ? 'Payment approved' : 'Waiting for the transfer', time: 'December 14', status: 'complete' }, { id: '2', title: 'Preparing your items', description: 'Checked and packed by hand', time: 'December 15', status: 'current' }, { id: '3', title: state.delivery.label, description: `${state.address.street}, ${state.address.city}`, time: state.delivery.description.split(',')[0], status: 'upcoming' }]} /></Card>
          <Card title="Order summary"><List label="Order summary" variant="divided" items={[...state.lines.map((l) => ({ id: l.id, title: l.name, description: `Quantity ${l.quantity}`, trailing: <Text variant="label.medium" tabular>{usd(l.price * l.quantity)}</Text> })), { id: 'total', title: 'Total, with delivery and tax', trailing: <Text variant="heading.small" tabular>{usd(state.total, 2)}</Text> }]} /></Card>
        </div>
      </Stack>
    </div>
  );
}
