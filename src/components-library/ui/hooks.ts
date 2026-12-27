import { createContext, useCallback, useContext, useEffect, useRef, useState, type RefObject } from 'react';

/** Supports both controlled and uncontrolled usage of a value. */
export function useControlled<T>(value: T | undefined, defaultValue: T, onChange?: (value: T) => void) {
  const [inner, setInner] = useState(defaultValue);
  const current = value === undefined ? inner : value;
  const set = useCallback((next: T) => { setInner(next); onChange?.(next); }, [onChange]);
  return [current, set] as const;
}

/** Calls `close` on an outside press or on Escape while `open`. */
export function useDismiss(ref: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  const latest = useRef(close);
  latest.current = close;
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) latest.current(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') latest.current(); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open, ref]);
}

/** Element overlays portal into. Artboards provide one so overlays stay inside them. */
export const OverlayRootContext = createContext<HTMLElement | null>(null);
export const useOverlayRoot = () => useContext(OverlayRootContext);

const focusable = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

/** Moves focus into an overlay when it opens, keeps Tab inside and restores focus on close. */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, open: boolean, onClose?: () => void) {
  const initiallyOpen = useRef(open);
  const latest = useRef(onClose);
  latest.current = onClose;
  useEffect(() => {
    if (!open) { initiallyOpen.current = false; return; }
    const node = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    // Overlays rendered open on first paint (documentation previews) must not steal focus.
    if (!initiallyOpen.current) (node?.querySelector<HTMLElement>(focusable) ?? node)?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (!node?.contains(document.activeElement)) return;
      if (e.key === 'Escape') { e.stopPropagation(); latest.current?.(); }
      if (e.key !== 'Tab') return;
      const items = [...node.querySelectorAll<HTMLElement>(focusable)];
      const edge = e.shiftKey ? items[0] : items.at(-1);
      if (document.activeElement === edge) { e.preventDefault(); (e.shiftKey ? items.at(-1) : items[0])?.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      if (node?.contains(document.activeElement)) previous?.focus({ preventScroll: true });
    };
  }, [open, ref]);
}
