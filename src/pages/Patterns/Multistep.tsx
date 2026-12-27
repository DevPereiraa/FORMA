import { useState } from 'react';
import { Button, Card, EmptyState, Input, List, RadioGroup, Select, Stack, Stepper, Text } from '@/components-library/ui';
import { isEmail, useForm } from '@/hooks/useForm';
import { countries } from '@/mocks/library';

const steps = [{ value: 'company', label: 'Company' }, { value: 'contact', label: 'Contact' }, { value: 'plan', label: 'Plan' }, { value: 'review', label: 'Review' }];
const plans = [{ value: 'Starter', label: 'Starter', description: 'Up to 5 editors, $12 each' }, { value: 'Team', label: 'Team', description: 'Up to 50 editors, $19 each' }, { value: 'Company', label: 'Company', description: 'Unlimited editors, single sign-on' }];

export function MultistepPattern() {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState('Team');
  const company = useForm({ name: '', country: '' }, (v) => ({ name: v.name.trim() ? undefined : 'Enter the company name', country: v.country ? undefined : 'Choose a country' }));
  const contact = useForm({ person: '', email: '' }, (v) => ({ person: v.person.trim() ? undefined : 'Enter a contact name', email: isEmail(v.email) ? undefined : 'Enter an email such as name@company.com' }));
  const next = () => setStep((s) => s + 1);
  const advance = () => (step === 0 ? company.submit(next) : step === 1 ? contact.submit(next) : next());
  const restart = () => { company.reset(); contact.reset(); setPlan('Team'); setStep(0); };
  if (step === 4) return <EmptyState icon="CircleCheck" title="Workspace ready" description={`${company.values.name} is on the ${plan} plan. We sent the access link to ${contact.values.email}.`} action={<Button variant="secondary" onClick={restart}>Create another workspace</Button>} />;
  const country = countries.find((c) => c.value === company.values.country)?.label;
  return (
    <Stack gap={32}>
      <Stepper label="Create a workspace" steps={steps} current={step} onStepClick={setStep} />
      <form ref={step === 0 ? company.form : contact.form} noValidate onSubmit={(e) => { e.preventDefault(); advance(); }}>
        <Stack gap={24}>
          {step === 0 && <><Text variant="heading.medium">Tell us about the company</Text><Input label="Company name" required {...company.field('name')} /><Select label="Country" required placeholder="Choose a country" options={countries} {...company.control('country')} /></>}
          {step === 1 && <><Text variant="heading.medium">Who should we talk to?</Text><Input label="Contact name" required autoComplete="name" {...contact.field('person')} /><Input label="Contact email" required type="email" autoComplete="email" helperText="Invoices are sent to this address." {...contact.field('email')} /></>}
          {step === 2 && <RadioGroup label="Choose a plan" variant="card" options={plans} value={plan} onChange={setPlan} />}
          {step === 3 && <><Text variant="heading.medium">Review and create</Text><Card padding="small"><List label="Summary" variant="divided" items={[
            { id: 'company', title: company.values.name, description: `Company, ${country}`, trailing: <Button variant="link" size="small" onClick={() => setStep(0)}>Edit company</Button> },
            { id: 'contact', title: contact.values.person, description: contact.values.email, trailing: <Button variant="link" size="small" onClick={() => setStep(1)}>Edit contact</Button> },
            { id: 'plan', title: plan, description: plans.find((p) => p.value === plan)!.description, trailing: <Button variant="link" size="small" onClick={() => setStep(2)}>Edit plan</Button> },
          ]} /></Card></>}
          <Stack direction="row" justify="space-between">{step > 0 ? <Button variant="ghost" icon="ArrowLeft" onClick={() => setStep(step - 1)}>Back</Button> : <span />}<Button type="submit">{step === 3 ? 'Create workspace' : 'Continue'}</Button></Stack>
        </Stack>
      </form>
    </Stack>
  );
}
