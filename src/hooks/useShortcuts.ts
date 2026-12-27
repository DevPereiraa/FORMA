import { useEffect, useRef } from 'react';

const blocked = 'input, textarea, select, [contenteditable], [role=combobox], [role=listbox], [role=menu], [role=tablist]';

/** Global single-key shortcuts. Ignored while typing or operating a widget that uses the keyboard. */
export function useShortcuts(map: Record<string, (() => void) | undefined>, enabled = true) {
  const latest = useRef(map);
  latest.current = map;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const command = e.ctrlKey || e.metaKey;
      if (command && e.key.toLowerCase() === 'k') { e.preventDefault(); latest.current.search?.(); return; }
      if (!enabled || command || e.altKey || e.defaultPrevented) return;
      if (e.target instanceof Element && e.target.closest(blocked)) return;
      const key = e.shiftKey && e.key === 'Enter' ? 'shift+enter' : e.key.toLowerCase();
      const action = latest.current[key];
      if (action) { e.preventDefault(); action(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled]);
}
