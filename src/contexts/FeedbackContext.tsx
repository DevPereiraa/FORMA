import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { fmt } from '@/utils/format';
import { useT } from './PreferencesContext';

type Copy = (value: string, name?: string) => Promise<void>;
const Context = createContext<Copy>(async () => {});

async function writeClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    // Fallback for contexts where the async clipboard is not available.
    const area = document.createElement('textarea');
    area.value = value;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
}

/** Copies to the clipboard and announces it. */
export function FeedbackProvider({ children }: { children: ReactNode }) {
  const t = useT();
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copy = useCallback<Copy>(async (value, name) => {
    await writeClipboard(value);
    setMessage(name ? fmt(t.common.copiedValue, { v: name }) : t.common.copied);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 1800);
  }, [t]);
  return (
    <Context.Provider value={copy}>
      {children}
      <div className="x-flash" role="status" data-visible={message ? true : undefined}>{message}</div>
    </Context.Provider>
  );
}
export const useCopy = () => useContext(Context);
