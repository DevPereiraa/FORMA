import { Alert, Card, Checkbox, Input, RadioGroup, Stack } from '@/components-library/ui';
import type { CheckoutState } from './useCheckout';

const group = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
const expiry = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d; };

export function PaymentStep({ state }: { state: CheckoutState }) {
  const { card, method } = state;
  return (
    <Stack gap={24}>
      <Alert variant="information" title="This is a demonstration" description="No payment is made. Use the test card 4242 4242 4242 4242 with any future date." />
      <Card title="Payment method"><RadioGroup label="Payment method" hideLabel variant="card" value={method} onChange={state.setMethod} options={[{ value: 'card', label: 'Credit or debit card', description: 'Charged when the order ships' }, { value: 'transfer', label: 'Bank transfer', description: 'The order ships after the payment is confirmed' }]} /></Card>
      {method === 'card' ? (
        <Card title="Card details">
          <form ref={card.form} noValidate onSubmit={(e) => { e.preventDefault(); card.submit(state.next); }}>
            <Stack gap={20}>
              <Input label="Card number" required inputMode="numeric" autoComplete="off" leadingIcon="CreditCard" placeholder="0000 0000 0000 0000" {...card.field('number')} onChange={(e) => card.set('number', group(e.target.value))} />
              <Input label="Name on card" required autoComplete="off" {...card.field('holder')} />
              <div className="l-two"><Input label="Expiry date" required inputMode="numeric" autoComplete="off" placeholder="MM/YY" {...card.field('expiry')} onChange={(e) => card.set('expiry', expiry(e.target.value))} /><Input label="Security code" required inputMode="numeric" autoComplete="off" placeholder="3 or 4 digits" {...card.field('cvc')} onChange={(e) => card.set('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))} /></div>
              <Checkbox label="Billing address is the delivery address" checked={state.sameBilling} onChange={state.setSameBilling} />
              {!state.sameBilling && <Input label="Billing address" required placeholder="Street, city and ZIP code" {...card.field('billing')} />}
              <button type="submit" hidden />
            </Stack>
          </form>
        </Card>
      ) : <Alert variant="warning" title="The transfer must arrive within 3 days" description="Bank details appear after you place the order." />}
    </Stack>
  );
}
