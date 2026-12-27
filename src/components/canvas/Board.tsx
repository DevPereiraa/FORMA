import { useState } from 'react';
import { OverlayRootContext } from '@/components-library/ui';
import { useT } from '@/contexts/PreferencesContext';
import type { BoardDef } from './types';

/** An artboard. Provides the container for responsive queries and the root for overlays. */
export function Board({ board, active }: { board: BoardDef; active: boolean }) {
  const t = useT();
  const [root, setRoot] = useState<HTMLElement | null>(null);
  return (
    <section data-board={board.id} className="x-board" data-active={active || undefined} data-device={board.device || undefined} style={{ width: board.width === 'auto' ? 'max-content' : board.width }} aria-label={board.title}>
      <header className="x-board-label">
        <span>{board.title}</span>
        {board.width !== 'auto' && <small>{board.width}{board.height ? ` × ${board.height}` : ''}</small>}
      </header>
      <div className="x-board-surface" data-bleed={board.bleed || undefined} data-fluid={board.width !== 'auto' || undefined} style={{ height: board.height }} ref={setRoot} lang={board.bleed ? 'en' : undefined}>
        <OverlayRootContext.Provider value={root}>{board.content}</OverlayRootContext.Provider>
      </div>
      <span className="x-sr">{t.canvas.readOnly}</span>
    </section>
  );
}
