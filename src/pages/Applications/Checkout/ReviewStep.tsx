import { Button, Card, Checkbox, List, Stack, Text } from '@/components-library/ui';
import { usd } from '@/mocks/library';
import type { CheckoutState } from './useCheckout';

export function ReviewStep({ state, terms, setTerms, invalid }: { state: CheckoutState; terms: boolean; setTerms: (on: boolean) => void; invalid: boolean }) {
  const edit = (step: number, label: string) => <Button variant="link" size="small" onClick={() => state.setStep(step)}>{label}</Button>;
  return (
    <Stack gap={24}>
      <Card title="Delivery and payment"><List label="Delivery and payment" variant="divided" items={[
        { id: 'address', icon: 'MapPin', title: state.address.street, description: `${state.address.name}, ${state.address.city} ${state.address.zip}`, trailing: edit(1, 'Edit address') },
        { id: 'delivery', icon: 'Truck', title: state.delivery.label, description: state.delivery.description, trailing: edit(1, 'Edit delivery') },
        { id: 'payment', icon: state.method === 'card' ? 'CreditCard' : 'Landmark', title: state.method === 'card' ? `Card ending in ${state.last4 || '4242'}` : 'Bank transfer', description: state.method === 'card' ? state.card.values.holder : 'Details appear after you place the order', trailing: edit(2, 'Edit payment') },
      ]} /></Card>
      <Card title="Items" actions={edit(0, 'Edit cart')}><List label="Items" variant="divided" items={state.lines.map((l) => ({ id: l.id, icon: l.icon, title: l.name, description: `${l.detail}, quantity ${l.quantity}`, trailing: <Text variant="label.medium" tabular>{usd(l.price * l.quantity)}</Text> }))} /></Card>
      <Stack gap={4}><Checkbox label="I agree with the terms of sale and the return policy" checked={terms} onChange={setTerms} state={invalid ? 'error' : 'default'} />{invalid && <Text variant="caption" tone="danger">Accept the terms to place the order</Text>}</Stack>
    </Stack>
  );
}
