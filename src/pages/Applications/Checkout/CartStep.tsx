import { useState } from 'react';
import { Alert, Button, Card, EmptyState, IconButton, Input, List, Stack, Text } from '@/components-library/ui';
import { usd } from '@/mocks/library';
import { PROMO } from '@/mocks/checkout';
import type { CheckoutState } from './useCheckout';

export function CartStep({ state, notify }: { state: CheckoutState; notify: (title: string, undo?: () => void) => void }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const { lines, setQuantity } = state;
  if (!lines.length) return <Card padding="large"><EmptyState icon="ShoppingBag" title="Your cart is empty" description="Bring back the pieces you were looking at." action={<Button variant="secondary" onClick={state.restart}>Restore items</Button>} /></Card>;
  const apply = () => { const ok = code.trim().toUpperCase() === PROMO.code; setError(ok ? '' : 'This code is not valid'); state.setPromo(ok); };
  return (
    <Stack gap={24}>
      <Card>
        <List label="Cart items" variant="divided" items={lines.map((l) => ({
          id: l.id, title: l.name, description: `${l.detail}, ${usd(l.price)}`, icon: l.icon,
          trailing: (
            <Stack direction="row" align="center" gap={4}>
              <IconButton icon="Minus" size="small" label={`Remove one ${l.name}`} state={l.quantity === 1 ? 'disabled' : 'default'} onClick={() => setQuantity(l.id, l.quantity - 1)} /><Text variant="label.medium" tabular style={{ minWidth: 20, textAlign: 'center' }}>{l.quantity}</Text>
              <IconButton icon="Plus" size="small" label={`Add one ${l.name}`} state={l.quantity === 9 ? 'disabled' : 'default'} onClick={() => setQuantity(l.id, l.quantity + 1)} /><IconButton icon="Trash2" size="small" label={`Remove ${l.name} from cart`} onClick={() => { setQuantity(l.id, 0); notify(`${l.name} removed`, () => setQuantity(l.id, l.quantity)); }} />
            </Stack>
          ),
        }))} />
      </Card>
      <Card title="Promo code">
        {state.promo ? <Alert variant="success" title={`${PROMO.code} applied`} description="10% off every item in this order." action={<Button variant="link" size="small" onClick={() => { state.setPromo(false); setCode(''); }}>Remove code</Button>} />
          : <form onSubmit={(e) => { e.preventDefault(); apply(); }}><div className="k-promo"><Input label="Code" helperText={`Try ${PROMO.code}`} errorMessage={error || undefined} value={code} onChange={(e) => { setCode(e.target.value); setError(''); }} /><Button type="submit" variant="secondary">Apply code</Button></div></form>}
      </Card>
    </Stack>
  );
}
