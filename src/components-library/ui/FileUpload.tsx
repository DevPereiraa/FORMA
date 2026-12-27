import { useEffect, useId, useRef, useState, type DragEvent } from 'react';
import { forma } from '@/design-system/variants';
import { Icon } from './Icon';
import { IconButton } from './IconButton';
import { ProgressBar } from './ProgressBar';

export interface UploadItem { name: string; size: number; progress: number; error?: string }

export interface FileUploadProps {
  label: string;
  helperText?: string;
  accept?: string;
  /** Megabytes. Larger files are rejected with a message. */
  maxSize?: number;
  multiple?: boolean;
  variant?: 'dropzone' | 'compact';
  state?: 'default' | 'dragging' | 'error' | 'disabled';
  errorMessage?: string;
  defaultFiles?: UploadItem[];
  onChange?: (files: UploadItem[]) => void;
}

const formatSize = (bytes: number) => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`);

export function FileUpload({ label, helperText, accept, maxSize = 10, multiple = true, variant = 'dropzone', state = 'default', errorMessage, defaultFiles = [], onChange }: FileUploadProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState(defaultFiles);
  const [dragging, setDragging] = useState(false);
  const off = state === 'disabled';
  const current = dragging ? 'dragging' : state;
  const notify = useRef(onChange);
  notify.current = onChange;
  useEffect(() => notify.current?.(files), [files]);

  // Uploads stay local: progress is simulated so the flow can be explored offline.
  const running = files.some((f) => !f.error && f.progress < 100);
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setFiles((list) => list.map((f) => (f.error ? f : { ...f, progress: Math.min(100, f.progress + 9) }))), 160);
    return () => clearInterval(timer);
  }, [running]);

  const add = (list: FileList | null) => {
    if (!list || off) return;
    const next = [...list].map((f) => ({ name: f.name, size: f.size, progress: 0, error: f.size > maxSize * 1e6 ? `File exceeds ${maxSize} MB` : undefined }));
    setFiles((prev) => (multiple ? [...prev, ...next] : next.slice(0, 1)));
  };
  const onDrop = (e: DragEvent) => { e.preventDefault(); setDragging(false); add(e.dataTransfer.files); };
  const failed = state === 'error';

  return (
    <div {...forma('file-upload', { label, helperText, variant, state: current, accept, maxSize, multiple, errorMessage })} className="f-upload" data-variant={variant} data-state={current}>
      <label className="f-upload-zone" data-measure htmlFor={id} onDragOver={(e) => { e.preventDefault(); if (!off) setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={onDrop}>
        <Icon name="Upload" size={20} />
        <span className="f-upload-text">
          <span className="f-upload-label">{label}</span>
          {helperText && <span className="f-upload-helper">{helperText}</span>}
        </span>
        <input ref={input} id={id} type="file" className="f-sr" accept={accept} multiple={multiple} disabled={off} onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
      </label>
      {failed && errorMessage && <span className="f-field-message" data-invalid role="alert"><Icon name="CircleAlert" size={14} />{errorMessage}</span>}
      {files.length > 0 && (
        <ul className="f-upload-files">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} data-error={f.error ? true : undefined}>
              <Icon name={f.error ? 'CircleAlert' : f.progress === 100 ? 'FileCheck' : 'File'} size={20} />
              <span className="f-upload-file">
                <span className="f-upload-name">{f.name}</span>
                <span className="f-upload-helper">{f.error ?? (f.progress === 100 ? `${formatSize(f.size)} · Uploaded` : `${formatSize(f.size)} · ${f.progress}%`)}</span>
                {!f.error && f.progress < 100 && <ProgressBar size="small" value={f.progress} ariaLabel={`Uploading ${f.name}`} />}
              </span>
              <IconButton size="small" icon="X" label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
