import { useState } from 'react';
import { Alert, Button, Checkbox, IconButton, Input, Link, Stack, Text } from '@/components-library/ui';
import { isEmail, useForm } from '@/hooks/useForm';

const PASSWORD = 'northwind';

export function LoginPattern() {
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'rejected' | 'done' | 'sent'>('idle');
  const form = useForm({ email: '', password: '' }, (v) => ({ email: isEmail(v.email) ? undefined : 'Enter an email such as name@company.com', password: v.password ? undefined : 'Enter your password' }));

  const submit = () => form.submit((v) => {
    setStatus('loading');
    setTimeout(() => setStatus(v.password === PASSWORD ? 'done' : 'rejected'), 700);
  });
  if (status === 'done') return (
    <Stack gap={20} align="flex-start">
      <Text variant="heading.large">Welcome back</Text>
      <Alert variant="success" title="You are signed in" description={`This session belongs to ${form.values.email}.`} />
      <Button variant="secondary" onClick={() => { form.reset(); setStatus('idle'); }}>Sign out</Button>
    </Stack>
  );
  return (
    <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <Stack gap={20}>
        <Stack gap={4}><Text variant="heading.large">Sign in to Northwind</Text><Text tone="secondary">Use your work account. The demo password is “{PASSWORD}”.</Text></Stack>
        {status === 'rejected' && <Alert variant="danger" title="Email or password is incorrect" description="Check both fields and try again." />}
        {status === 'sent' && <Alert variant="information" title="Check your inbox" description="If the account exists, a reset link is on its way." />}
        <Input label="Email" type="email" autoComplete="email" leadingIcon="Mail" placeholder="name@company.com" {...form.field('email')} />
        <Input label="Password" type={visible ? 'text' : 'password'} autoComplete="current-password" leadingIcon="Lock" {...form.field('password')} trailing={<IconButton icon={visible ? 'EyeOff' : 'Eye'} size="small" label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)} />} />
        <Stack direction="row" justify="space-between" align="center" wrap gap={8}><Checkbox label="Keep me signed in" defaultChecked /><Link href="#reset" onClick={(e) => { e.preventDefault(); setStatus('sent'); }}>Forgot password?</Link></Stack>
        <Button type="submit" size="large" fullWidth state={status === 'loading' ? 'loading' : 'default'}>Sign in</Button>
      </Stack>
    </form>
  );
}
