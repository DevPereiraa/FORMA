import { useState } from 'react';
import { Button, Card, Input, RadioGroup, Select, Stack, Text } from '@/components-library/ui';
import { useForm } from '@/hooks/useForm';
import { deliveries, deliveryCountries } from '@/mocks/checkout';
import { usd } from '@/mocks/library';
import type { CheckoutState } from './useCheckout';

export function ShippingStep({ state, notify }: { state: CheckoutState; notify: (title: string) => void }) {
  const [adding, setAdding] = useState(false);
  const form = useForm({ name: 'Clara Winters', street: '', city: '', zip: '', country: 'United States' }, (v) => ({ name: v.name.trim() ? undefined : 'Enter who receives the order', street: v.street.trim() ? undefined : 'Enter the street and number', city: v.city.trim() ? undefined : 'Enter the city', zip: /^[A-Za-z0-9 -]{4,8}$/.test(v.zip.trim()) ? undefined : 'Enter a valid ZIP or postal code' }));
  return (
    <Stack gap={24}>
      <Card title="Delivery address" actions={!adding && <Button variant="ghost" size="small" icon="Plus" onClick={() => setAdding(true)}>New address</Button>}>
        {adding ? (
          <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); form.submit((v) => { state.addAddress(v); setAdding(false); form.reset(); notify('Address saved'); }); }}>
            <Stack gap={20}>
              <Input label="Full name" required autoComplete="name" {...form.field('name')} /><Input label="Street address" required autoComplete="street-address" {...form.field('street')} />
              <div className="l-two"><Input label="City" required autoComplete="address-level2" {...form.field('city')} /><Input label="ZIP or postal code" required autoComplete="postal-code" {...form.field('zip')} /></div>
              <Select label="Country" options={deliveryCountries} {...form.control('country')} />
              <Stack direction="row" gap={8} justify="flex-end"><Button variant="ghost" onClick={() => { setAdding(false); form.reset(); }}>Cancel</Button><Button type="submit" variant="secondary">Save address</Button></Stack>
            </Stack>
          </form>
        ) : <RadioGroup label="Saved addresses" hideLabel variant="card" value={state.addressId} onChange={state.setAddressId} options={state.saved.map((a) => ({ value: a.id, label: a.street, description: `${a.name}, ${a.city} ${a.zip}, ${a.country}` }))} />}
      </Card>
      <Card title="Delivery method"><RadioGroup label="Delivery method" hideLabel variant="card" value={state.deliveryId} onChange={state.setDeliveryId} options={deliveries.map((d) => ({ value: d.value, label: d.label, description: d.description, trailing: <Text variant="label.medium">{d.price ? usd(d.price) : 'Free'}</Text> }))} /></Card>
    </Stack>
  );
}
