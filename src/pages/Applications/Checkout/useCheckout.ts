import { useState } from 'react';
import { useForm } from '@/hooks/useForm';
import { addresses, deliveries, products, PROMO, TAX, type Address } from '@/mocks/checkout';

export const stepIds = ['cart', 'shipping', 'payment', 'review', 'confirmation'] as const;
export type StepId = (typeof stepIds)[number];
export const steps = [{ value: 'cart', label: 'Cart' }, { value: 'shipping', label: 'Shipping' }, { value: 'payment', label: 'Payment' }, { value: 'review', label: 'Review' }];
const digits = (v: string) => v.replace(/\D/g, '');

/** Cart, choices and totals of one checkout session. */
export function useCheckout(initialStep: StepId) {
  const [step, setStep] = useState(stepIds.indexOf(initialStep));
  const [quantities, setQuantities] = useState<Record<string, number>>({ lounge: 1, lamp: 2, linen: 1 });
  const [promo, setPromo] = useState(false);
  const [saved, setSaved] = useState(addresses);
  const [addressId, setAddressId] = useState(addresses[0].id);
  const [deliveryId, setDeliveryId] = useState('standard');
  const [method, setMethod] = useState('card');
  const [sameBilling, setSameBilling] = useState(true);
  // Boards that open on a later step start with a card already typed.
  const past = stepIds.indexOf(initialStep) > 2;
  const card = useForm({ holder: past ? 'Clara Winters' : '', number: past ? '4242 4242 4242 4242' : '', expiry: past ? '08/29' : '', cvc: past ? '123' : '', billing: '' }, (v) => {
    const [month, year] = v.expiry.split('/').map(Number);
    return {
      holder: v.holder.trim() ? undefined : 'Enter the name printed on the card', number: digits(v.number).length === 16 ? undefined : 'Enter the 16 digits of the card',
      expiry: !/^\d{2}\/\d{2}$/.test(v.expiry) || month < 1 || month > 12 ? 'Use the format MM/YY' : year * 100 + month < 2612 ? 'This card has expired' : undefined, cvc: /^\d{3,4}$/.test(v.cvc) ? undefined : 'Enter 3 or 4 digits', billing: sameBilling || v.billing.trim() ? undefined : 'Enter the billing address',
    };
  });
  const lines = products.filter((p) => quantities[p.id]).map((p) => ({ ...p, quantity: quantities[p.id] }));
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const discount = promo ? subtotal * PROMO.rate : 0;
  const delivery = deliveries.find((d) => d.value === deliveryId)!;
  const tax = (subtotal - discount) * TAX;
  return {
    step, setStep, next: () => setStep((s) => s + 1), lines, promo, setPromo, saved, addressId, setAddressId, deliveryId, setDeliveryId, delivery, method, setMethod, card, sameBilling, setSameBilling,
    setQuantity: (id: string, n: number) => setQuantities((q) => ({ ...q, [id]: Math.max(0, Math.min(9, n)) })),
    addAddress: (a: Omit<Address, 'id'>) => { const id = `address-${saved.length + 1}`; setSaved([...saved, { ...a, id }]); setAddressId(id); },
    address: saved.find((a) => a.id === addressId)!, subtotal, discount, tax, total: subtotal - discount + delivery.price + tax, last4: digits(card.values.number).slice(-4),
    restart: () => { setQuantities({ lounge: 1, lamp: 2, linen: 1 }); setPromo(false); card.reset({ holder: '', number: '', expiry: '', cvc: '', billing: '' }); setSameBilling(true); setMethod('card'); setDeliveryId('standard'); setStep(0); },
  };
}
export type CheckoutState = ReturnType<typeof useCheckout>;
