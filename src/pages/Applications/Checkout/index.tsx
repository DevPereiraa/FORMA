import { useState } from 'react';
import { Badge, Stack, Stepper, Text, TopNavigation, useToasts } from '@/components-library/ui';
import { CartStep } from './CartStep';
import { ConfirmationStep } from './ConfirmationStep';
import { PaymentStep } from './PaymentStep';
import { ReviewStep } from './ReviewStep';
import { ShippingStep } from './ShippingStep';
import { Summary } from './Summary';
import { stepIds, steps, useCheckout, type StepId } from './useCheckout';

const titles = { cart: 'Your cart', shipping: 'Where should we deliver?', payment: 'How would you like to pay?', review: 'Check your order', confirmation: '' };
const actions = ['Continue to shipping', 'Continue to payment', 'Review order', 'Place order'];

export function Checkout({ initialStep = 'cart' }: { initialStep?: StepId }) {
  const state = useCheckout(initialStep);
  const toasts = useToasts();
  const [terms, setTerms] = useState(false);
  const [tried, setTried] = useState(false);
  const [placing, setPlacing] = useState(false);
  const id = stepIds[state.step];
  const proceed = () => {
    if (id === 'payment' && state.method === 'card') return state.card.submit(state.next);
    if (id !== 'review') return state.next();
    setTried(true);
    if (!terms) return;
    setPlacing(true);
    setTimeout(() => { setPlacing(false); setTerms(false); setTried(false); state.next(); }, 1000);
  };
  const notify = (title: string, undo?: () => void) => toasts.push({ variant: 'success', title, actionLabel: undo && 'Undo', onAction: undo });
  return (
    <>
      <TopNavigation brand="Oak & Linen" brandIcon="Armchair" actions={<Badge icon="Lock">Secure checkout</Badge>} />
      <div className="k-body">
        {id === 'confirmation' ? <ConfirmationStep state={state} /> : (
          <Stack gap={32}>
            <Stepper label="Checkout steps" steps={steps} current={state.step} onStepClick={state.setStep} />
            <Text variant="heading.xlarge">{titles[id]}</Text>
            <div className="l-main-aside">
              {id === 'cart' ? <CartStep state={state} notify={notify} /> : id === 'shipping' ? <ShippingStep state={state} notify={notify} /> : id === 'payment' ? <PaymentStep state={state} /> : <ReviewStep state={state} terms={terms} setTerms={setTerms} invalid={tried && !terms} />}
              <Summary state={state} action={actions[state.step]} loading={placing} onContinue={proceed} />
            </div>
          </Stack>
        )}
      </div>
      {toasts.region}
    </>
  );
}
