import type { ReactNode } from 'react';

/** Tooltip for the explorer chrome, with an optional shortcut. CSS only. */
export function XTooltip({ label, shortcut, side = 'top', children }: { label: string; shortcut?: string; side?: 'top' | 'bottom' | 'right'; children: ReactNode }) {
  return (
    <span className="x-tip" data-side={side}>
      {children}
      <span className="x-tip-bubble" aria-hidden="true">{label}{shortcut && <kbd>{shortcut}</kbd>}</span>
    </span>
  );
}
