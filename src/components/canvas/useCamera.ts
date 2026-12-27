import { useCallback, useMemo, useRef, useState, type RefObject } from 'react';
import { readStorage, writeStorage } from '@/utils/storage';

export const MIN_ZOOM = 0.1;
export const MAX_ZOOM = 4;
const clamp = (k: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, k));

interface Rect { x: number; y: number; width: number; height: number }
/** Stored as zoom plus the world point at the center, so it survives window resizes. */
interface SavedCamera { k: number; cx: number; cy: number }

let saved = readStorage<Record<string, SavedCamera>>('cameras', {});
let saveTimer: ReturnType<typeof setTimeout> | undefined;

const INSET = { top: 84, right: 48, bottom: 96, left: 48 };

/** Owns pan and zoom. Writes the transform straight to the DOM so dragging never re-renders the artboards. */
export function useCamera(viewport: RefObject<HTMLElement | null>, world: RefObject<HTMLElement | null>, storageKey: string) {
  const camera = useRef({ x: 0, y: 0, k: 1 });
  const [state, setState] = useState({ zoom: 1, board: 0 });
  const frame = useRef(0);

  const boards = useCallback(() => [...(world.current?.querySelectorAll<HTMLElement>(':scope > [data-board]') ?? [])], [world]);

  const settle = useCallback(() => {
    const v = viewport.current;
    if (!v) return;
    const { x, y, k } = camera.current;
    const cx = (v.clientWidth / 2 - x) / k, cy = (v.clientHeight / 2 - y) / k;
    let board = 0, best = Infinity;
    boards().forEach((b, i) => {
      const dx = Math.max(b.offsetLeft - cx, 0, cx - b.offsetLeft - b.offsetWidth), dy = Math.max(b.offsetTop - cy, 0, cy - b.offsetTop - b.offsetHeight);
      const d = Math.hypot(dx, dy);
      if (d < best) { best = d; board = i; }
    });
    setState((s) => (s.zoom === k && s.board === board ? s : { zoom: k, board }));
    saved = { ...saved, [storageKey]: { k, cx, cy } };
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => writeStorage('cameras', saved), 300);
  }, [boards, storageKey, viewport]);

  const apply = useCallback((next: { x: number; y: number; k: number }, animate = false) => {
    camera.current = next;
    const w = world.current, v = viewport.current;
    if (!w || !v) return;
    w.toggleAttribute('data-animate', animate);
    w.style.transform = `translate(${next.x}px, ${next.y}px) scale(${next.k})`;
    v.style.setProperty('--grid', `${24 * next.k * (next.k < 0.5 ? 2 : 1)}px`);
    v.style.setProperty('--grid-x', `${next.x}px`);
    v.style.setProperty('--grid-y', `${next.y}px`);
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(settle);
  }, [settle, viewport, world]);

  const controls = useMemo(() => {
    const size = () => ({ w: viewport.current?.clientWidth ?? 0, h: viewport.current?.clientHeight ?? 0 });
    const pan = (dx: number, dy: number) => apply({ ...camera.current, x: camera.current.x + dx, y: camera.current.y + dy });
    const zoomAt = (factor: number, px = size().w / 2, py = size().h / 2, animate = false) => {
      const { x, y, k } = camera.current;
      const next = clamp(k * factor), r = next / k;
      apply({ k: next, x: px - (px - x) * r, y: py - (py - y) * r }, animate);
    };
    /** Shows the whole rect. With `readable`, tall content keeps a legible zoom and aligns to its top. */
    // On phones the floating dock sits below the toolbar.
    const bottom = () => INSET.bottom + (window.innerWidth < 768 ? 64 : 0);
    const fitRect = (r: Rect, { readable = false, animate = true, max = 1 } = {}) => {
      const { w, h } = size();
      if (!w || !r.width) return;
      const side = w < 700 ? 16 : INSET.left;
      const kw = (w - side * 2) / r.width, kh = (h - INSET.top - bottom()) / r.height;
      let k = Math.min(kw, kh, max);
      if (readable) k = Math.max(k, Math.min(kw, 0.64));
      k = clamp(k);
      const free = h - INSET.top - bottom() - r.height * k;
      apply({ k, x: (w - r.width * k) / 2 - r.x * k, y: INSET.top + Math.max(0, free / 2) - r.y * k }, animate);
    };
    const rectOf = (b: HTMLElement): Rect => ({ x: b.offsetLeft, y: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight });
    const fitAll = (animate = true) => { const w = world.current; if (w) fitRect({ x: 0, y: 0, width: w.offsetWidth, height: w.offsetHeight }, { animate }); };
    const fitBoard = (i: number, animate = true) => { const b = boards()[i]; if (b) fitRect(rectOf(b), { readable: true, animate }); };
    const restore = () => {
      const s = saved[storageKey], { w, h } = size();
      if (!s) return false;
      apply({ k: clamp(s.k), x: w / 2 - s.cx * s.k, y: h / 2 - s.cy * s.k });
      return true;
    };
    /** Pans just enough to bring an element into view. */
    const reveal = (el: HTMLElement) => {
      const v = viewport.current!.getBoundingClientRect(), r = el.getBoundingClientRect();
      const inside = r.left >= v.left && r.right <= v.right && r.top >= v.top + 48 && r.bottom <= v.bottom - 72;
      if (!inside) apply({ ...camera.current, x: camera.current.x + v.left + v.width / 2 - r.left - r.width / 2, y: camera.current.y + v.top + v.height / 2 - r.top - r.height / 2 }, true);
    };
    return { camera, pan, zoomAt, fitAll, fitBoard, restore, reveal, count: () => boards().length };
  }, [apply, boards, storageKey, viewport, world]);

  return { ...state, controls };
}
