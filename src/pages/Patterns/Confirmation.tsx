import { useState } from 'react';
import { Badge, Button, Card, Dialog, EmptyState, Stack, Text, useToasts } from '@/components-library/ui';

export function ConfirmationPattern() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const toasts = useToasts();
  const confirm = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); setOpen(false); setDeleted(true); toasts.push({ variant: 'success', title: 'Project deleted' }); }, 900);
  };
  return (
    <>
      {deleted ? <EmptyState icon="Folder" title="No projects in this workspace" description="Create a project to start again." action={<Button icon="Plus" onClick={() => setDeleted(false)}>Create project</Button>} /> : (
        <Card title="Annual report site" description="Brand team, updated yesterday" actions={<Badge variant="warning" size="small">Review</Badge>}>
          <Stack gap={16} align="flex-start"><Text tone="secondary">Deleting a project removes 48 files and every comment. People with a link lose access immediately.</Text><Button variant="destructive" icon="Trash2" onClick={() => setOpen(true)}>Delete project</Button></Stack>
        </Card>
      )}
      <Dialog open={open} loading={loading} onClose={() => setOpen(false)} onConfirm={confirm} variant="destructive" icon="Trash2" title="Delete “Annual report site”?" description="48 files and 112 comments will be removed for everyone. You cannot undo this." confirmLabel="Delete project" cancelLabel="Keep project" />
      {toasts.region}
    </>
  );
}
