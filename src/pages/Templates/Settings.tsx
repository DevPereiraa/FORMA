import { useState, type ReactNode } from 'react';
import { Button, Checkbox, Dialog, Input, RadioGroup, Select, Stack, Switch, Text, useToasts } from '@/components-library/ui';
import { useForm } from '@/hooks/useForm';
import { countries } from '@/mocks/library';
import { WorkspaceShell } from './WorkspaceShell';

const Block = ({ title, text, children }: { title: string; text: string; children: ReactNode }) => <div className="l-setting"><Stack gap={4}><Text variant="heading.small">{title}</Text><Text variant="body.small" tone="secondary">{text}</Text></Stack><Stack gap={20}>{children}</Stack></div>;

export function SettingsTemplate() {
  const toasts = useToasts();
  const [dialog, setDialog] = useState(false);
  const form = useForm({ name: 'Northwind', country: 'portugal' }, (v) => ({ name: v.name.trim() ? undefined : 'Enter a workspace name' }));
  const saved = (title: string) => toasts.push({ variant: 'success', title });
  return (
    <WorkspaceShell active="settings" title="Settings" description="Changes in each section are saved separately.">
      <div style={{ maxWidth: 880 }}>
        <Block title="Workspace" text="How people outside see you.">
          <form ref={form.form} noValidate onSubmit={(e) => { e.preventDefault(); form.submit(() => saved('Workspace updated')); }}><Stack gap={20} align="flex-start"><div className="l-two" style={{ width: '100%' }}><Input label="Workspace name" required {...form.field('name')} /><Select label="Country" options={countries} {...form.control('country')} /></div><Button type="submit">Save workspace</Button></Stack></form>
        </Block>
        <Block title="Notifications" text="Saved as soon as you change them.">
          <Switch label="Project updates" description="When a project changes status" labelPosition="start" defaultChecked onChange={(on) => saved(`Project updates turned ${on ? 'on' : 'off'}`)} />
          <Switch label="Mentions" description="When someone writes your name" labelPosition="start" defaultChecked onChange={(on) => saved(`Mentions turned ${on ? 'on' : 'off'}`)} />
          <Switch label="Weekly summary" description="Every Monday at 9:00" labelPosition="start" onChange={(on) => saved(`Weekly summary turned ${on ? 'on' : 'off'}`)} />
        </Block>
        <Block title="Privacy" text="Who can find your projects.">
          <RadioGroup label="Default visibility" variant="card" defaultValue="team" onChange={() => saved('Default visibility updated')} options={[{ value: 'team', label: 'Team only', description: 'Members of the project team' }, { value: 'workspace', label: 'Workspace', description: 'Everyone at Northwind' }]} />
          <Checkbox label="Allow guests to comment" defaultChecked onChange={() => saved('Guest access updated')} />
        </Block>
        <Block title="Delete workspace" text="Removes all projects and members."><div><Button variant="destructive" onClick={() => setDialog(true)}>Delete workspace</Button></div></Block>
      </div>
      <Dialog open={dialog} onClose={() => setDialog(false)} onConfirm={() => { setDialog(false); toasts.push({ variant: 'neutral', title: 'Deletion scheduled', description: 'You have 7 days to cancel it.', actionLabel: 'Cancel deletion' }); }} variant="destructive" title="Delete the Northwind workspace?" description="12 projects and 14 members will lose access after 7 days." confirmLabel="Delete workspace" />
      {toasts.region}
    </WorkspaceShell>
  );
}
