import { useState } from 'react';
import { Button, Checkbox, EmptyState, Input, List, ProgressBar, Stack, Text } from '@/components-library/ui';
import { isEmail, useForm } from '@/hooks/useForm';

const rules: [string, (v: string) => boolean][] = [['At least 10 characters', (v) => v.length >= 10], ['One number', (v) => /\d/.test(v)], ['One uppercase letter', (v) => /[A-Z]/.test(v)]];
const levels = [['None', 'danger'], ['Weak', 'danger'], ['Fair', 'warning'], ['Strong', 'success']] as const;

export function RegistrationPattern() {
  const [terms, setTerms] = useState(false);
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const form = useForm({ name: '', email: '', password: '' }, (v) => ({
    name: v.name.trim() ? undefined : 'Enter your full name', email: isEmail(v.email) ? undefined : 'Enter an email such as name@company.com', password: rules.every(([, ok]) => ok(v.password)) ? undefined : 'The password does not meet every requirement',
  }));
  const met = rules.filter(([, ok]) => ok(form.values.password)).length;
  if (done) return <EmptyState icon="Mail" title={`Confirm your email, ${form.values.name.trim().split(' ')[0]}`} description={`We sent a link to ${form.values.email}. It expires in 24 hours.`} action={<Button variant="secondary" onClick={() => { form.reset(); setTerms(false); setTried(false); setDone(false); }}>Use another email</Button>} />;
  return (
    <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); setTried(true); form.submit(() => terms && setDone(true)); }}>
      <Stack gap={20}>
        <Stack gap={4}><Text variant="heading.large">Create your account</Text><Text tone="secondary">Free for 14 days. No card needed.</Text></Stack>
        <Input label="Full name" required autoComplete="name" {...form.field('name')} />
        <Input label="Work email" required type="email" autoComplete="email" {...form.field('email')} />
        <Stack gap={12}>
          <Input label="Password" required type="password" autoComplete="new-password" {...form.field('password')} />
          <ProgressBar label="Password strength" value={met} max={3} size="small" showValue valueText={levels[met][0]} variant={levels[met][1]} />
          <List label="Password requirements" items={rules.map(([title, ok]) => ({ id: title, title, icon: ok(form.values.password) ? 'CircleCheck' : 'Minus' }))} />
        </Stack>
        <Stack gap={4}><Checkbox label="I accept the terms and the privacy policy" checked={terms} onChange={setTerms} state={tried && !terms ? 'error' : 'default'} />{tried && !terms && <Text variant="caption" tone="danger">Accept the terms to continue</Text>}</Stack>
        <Button type="submit" size="large" fullWidth>Create account</Button>
      </Stack>
    </form>
  );
}
