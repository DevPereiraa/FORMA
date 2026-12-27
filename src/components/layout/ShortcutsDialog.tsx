import { useEffect, useRef } from 'react';
import { Icon } from '@/components-library/ui';
import { useT } from '@/contexts/PreferencesContext';

export function ShortcutsDialog({ onClose }: { onClose: () => void }) {
  const t = useT();
  const s = t.shortcuts;
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => { const previous = document.activeElement as HTMLElement | null; close.current?.focus(); return () => previous?.focus?.(); }, []);
  const rows: [string, string][] = [
    ['Ctrl / ⌘ + K', s.search], ['V', s.inspect], ['H', s.hand], ['P', s.interact], ['+', s.zoomIn], ['−', s.zoomOut], ['1', s.fit], ['0', s.actual], ['[  ]', s.boards], [`Ctrl / ⌘ + ${s.scroll}`, s.zoomWheel], [s.spaceDrag, s.pan],
    ['Shift + Enter', s.parent], ['Esc', s.deselect], ['N', s.nav], ['I', s.inspector], ['D', s.view], ['T', s.theme], ['?', s.help],
  ];
  return (
    <div className="x-scrim" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="x-dialog" role="dialog" aria-modal="true" aria-label={s.title} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } if (e.key === 'Tab') e.preventDefault(); }}>
        <header><h2>{s.title}</h2><button ref={close} type="button" className="x-icon-button" aria-label={t.common.close} onClick={onClose}><Icon name="X" /></button></header>
        <dl>{rows.map(([key, label]) => <div key={label}><dt>{label}</dt><dd><kbd>{key}</kbd></dd></div>)}</dl>
      </div>
    </div>
  );
}
