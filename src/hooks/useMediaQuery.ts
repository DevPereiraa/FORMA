import { useSyncExternalStore } from 'react';

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => { const m = window.matchMedia(query); m.addEventListener('change', notify); return () => m.removeEventListener('change', notify); },
    () => window.matchMedia(query).matches,
  );
}
/** Below this width the side panels open over the canvas. */
export const useCompact = () => useMediaQuery('(max-width: 1179px)');
