import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useOverlayRoot } from './hooks';

/** Renders an overlay into the nearest overlay root, or into the page when there is none. */
export function Overlay({ children }: { children: ReactNode }) {
  const root = useOverlayRoot();
  return createPortal(<div className="f-overlay-layer" data-contained={root ? true : undefined}>{children}</div>, root ?? document.body);
}
