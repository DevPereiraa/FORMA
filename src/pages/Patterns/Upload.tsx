import { useState } from 'react';
import { Alert, Button, FileUpload, Input, Stack, Text, type UploadItem } from '@/components-library/ui';

const example: UploadItem[] = [{ name: 'signed-contract.pdf', size: 1_240_000, progress: 100 }, { name: 'floor-plan.png', size: 3_900_000, progress: 100 }];

export function UploadPattern() {
  const [files, setFiles] = useState(example);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  const ready = files.filter((f) => f.progress >= 100 && !f.error).length;
  const busy = files.some((f) => f.progress < 100 && !f.error);
  if (sent) return <Stack gap={20} align="flex-start"><Alert variant="success" title={`${ready} ${ready === 1 ? 'document' : 'documents'} sent for review`} description="You will hear from us within two business days." /><Button variant="secondary" onClick={() => { setSent(false); setFiles(example); setNote(''); }}>Send more documents</Button></Stack>;
  return (
    <Stack gap={24}>
      <Stack gap={4}><Text variant="heading.large">Send your documents</Text><Text tone="secondary">We need the signed contract and one floor plan.</Text></Stack>
      <FileUpload label="Documents" helperText="PDF or PNG, up to 10 MB each" accept=".pdf,.png" defaultFiles={example} onChange={setFiles} />
      <Input label="Note for the reviewer" value={note} onChange={(e) => setNote(e.target.value)} />
      <Stack direction="row" align="center" justify="space-between" gap={16} wrap><Text variant="body.small" tone="secondary">{busy ? 'Wait for the uploads to finish' : ready ? `${ready} ready to send` : 'Add at least one file'}</Text><Button state={busy || !ready ? 'disabled' : 'default'} onClick={() => setSent(true)}>Send documents</Button></Stack>
    </Stack>
  );
}
