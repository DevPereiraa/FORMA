import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type MouseEvent, type PointerEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { toSelection, useStage, type Selection } from '@/contexts/StageContext';
import { Board } from './Board';
import { CanvasBar } from './CanvasBar';
import { CanvasToolbar } from './CanvasToolbar';
import { SelectionOverlay } from './SelectionOverlay';
import type { BoardDef, ViewportKind } from './types';
import { useCamera } from './useCamera';

interface CanvasProps {
  boards: BoardDef[];
  storageKey: string;
  /** Width at which artboards wrap to a new row. */
  worldWidth?: number;
  viewports?: ViewportKind;
}

const DRAG_THRESHOLD = 4;

const scrollsInside = (target: Element, dy: number) => {
  for (let el: Element | null = target; el && !el.matches('.x-board'); el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY) && (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0)) return true;
  }
  return false;
};

export function Canvas({ boards, storageKey, worldWidth, viewports }: CanvasProps) {
  const t = useT();
  const { prefs, update } = usePreferences();
  const { selection, select, selectNode, setScope, canvas } = useStage();
  const [params] = useSearchParams();
  const viewport = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const shield = useRef<HTMLDivElement>(null);
  const { zoom, board: activeBoard, controls } = useCamera(viewport, world, storageKey);
  const [hovered, setHovered] = useState<Selection | null>(null);
  const [spaceDown, setSpaceDown] = useState(false);
  const [dragging, setDragging] = useState(false);
  const tool = spaceDown ? 'hand' : prefs.tool;
  const live = tool === 'interact';

  useEffect(() => { setScope(world.current); return () => setScope(null); }, [setScope]);

  useEffect(() => {
    canvas.current = {
      zoomBy: (f) => controls.zoomAt(f, undefined, undefined, true), zoomTo: (k) => controls.zoomAt(k / controls.camera.current.k, undefined, undefined, true),
      fit: () => controls.fitAll(), focusBoard: (i) => controls.fitBoard(i), stepBoard: (d) => controls.fitBoard((activeBoard + d + controls.count()) % controls.count()), reveal: controls.reveal,
    };
    return () => { canvas.current = null; };
  }, [canvas, controls, activeBoard]);

  // First view: the board named in the URL, the last camera, or the first board.
  const requested = params.get('board');
  const target = requested ? boards.findIndex((b) => b.id === requested) : -1;
  const ready = useRef(false);
  useLayoutEffect(() => {
    const node = viewport.current!;
    let last = { w: 0, h: 0 };
    const observer = new ResizeObserver(() => {
      const w = node.clientWidth, h = node.clientHeight;
      if (!w || !h) return;
      if (!ready.current) {
        ready.current = true;
        if (target >= 0) controls.fitBoard(target, false);
        else if (!controls.restore()) controls.fitBoard(0, false);
      } else if (last.w) controls.pan((w - last.w) / 2, (h - last.h) / 2);
      last = { w, h };
    });
    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls]);
  useEffect(() => { if (ready.current && target >= 0) controls.fitBoard(target); }, [target, controls]);

  // Refit when the artboards change size through the viewport selector.
  const layout = boards.map((b) => b.width).join();
  const previousLayout = useRef(layout);
  useEffect(() => {
    if (previousLayout.current === layout) return;
    previousLayout.current = layout;
    controls.fitBoard(Math.min(activeBoard, boards.length - 1));
  }, [layout, controls, activeBoard, boards.length]);

  useEffect(() => {
    const node = viewport.current!;
    const onWheel = (e: WheelEvent) => {
      const unit = e.deltaMode === 1 ? 16 : 1;
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const r = node.getBoundingClientRect();
        controls.zoomAt(Math.exp(-Math.max(-60, Math.min(60, e.deltaY * unit)) * 0.006), e.clientX - r.left, e.clientY - r.top);
        return;
      }
      if (live && scrollsInside(e.target as Element, e.deltaY)) return;
      e.preventDefault();
      controls.pan(-(e.shiftKey ? e.deltaY : e.deltaX) * unit, e.shiftKey ? 0 : -e.deltaY * unit);
    };
    // Focus inside a board can scroll this clipped box. The camera is the only thing that may move it.
    const onScroll = () => node.scrollTo(0, 0);
    node.addEventListener('wheel', onWheel, { passive: false });
    node.addEventListener('scroll', onScroll);
    return () => { node.removeEventListener('wheel', onWheel); node.removeEventListener('scroll', onScroll); };
  }, [controls, live]);

  useEffect(() => {
    const typing = (e: KeyboardEvent) => (e.target as Element).closest('input, textarea, button, a, [role=menu], [role=listbox], [role=button]');
    const down = (e: KeyboardEvent) => { if (e.code === 'Space' && !typing(e)) { e.preventDefault(); setSpaceDown(true); } };
    const up = (e: KeyboardEvent) => { if (e.code === 'Space') setSpaceDown(false); };
    const blur = () => setSpaceDown(false);
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('blur', blur);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', blur); };
  }, []);

  /** Finds what is under the pointer, looking through the shield that blocks the content. */
  const hit = useCallback((x: number, y: number) => {
    const node = shield.current;
    if (node) node.style.pointerEvents = 'none';
    const found = document.elementsFromPoint(x, y).find((el) => world.current?.contains(el) && el !== world.current);
    if (node) node.style.pointerEvents = '';
    return found ?? null;
  }, []);

  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const onPointerDown = (e: PointerEvent) => {
    const onContent = live && (e.target as Element).closest('.x-board-surface');
    if (onContent && e.button !== 1) return;
    if (e.button > 1) return;
    if (e.button === 1) e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur?.();
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    drag.current = { x: e.clientX, y: e.clientY, moved: pointers.current.size > 1 };
  };
  const onPointerMove = (e: PointerEvent) => {
    const previous = pointers.current.get(e.pointerId);
    if (!previous || !drag.current) {
      if (tool === 'inspect' && e.pointerType !== 'touch') {
        const next = toSelection(hit(e.clientX, e.clientY));
        setHovered((h) => (h?.el === next?.el ? h : next));
      }
      return;
    }
    if (!drag.current.moved && Math.hypot(e.clientX - drag.current.x, e.clientY - drag.current.y) < DRAG_THRESHOLD) return;
    if (!drag.current.moved) { drag.current.moved = true; setDragging(true); setHovered(null); }
    if (pointers.current.size === 2) {
      const other = [...pointers.current].find(([id]) => id !== e.pointerId)![1];
      const box = viewport.current!.getBoundingClientRect();
      const factor = Math.hypot(e.clientX - other.x, e.clientY - other.y) / (Math.hypot(previous.x - other.x, previous.y - other.y) || 1);
      controls.zoomAt(factor, (e.clientX + other.x) / 2 - box.left, (e.clientY + other.y) / 2 - box.top);
      controls.pan((e.clientX - previous.x) / 2, (e.clientY - previous.y) / 2);
    } else controls.pan(e.clientX - previous.x, e.clientY - previous.y);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };
  const onPointerEnd = (e: PointerEvent) => {
    if (!pointers.current.delete(e.pointerId)) return;
    if (pointers.current.size) return;
    const click = drag.current && !drag.current.moved && e.type === 'pointerup' && e.button === 0;
    drag.current = null;
    setDragging(false);
    if (click && tool === 'inspect' && !selectNode(hit(e.clientX, e.clientY))) select(null);
    if (click && live) select(null);
  };
  const onClickCapture = (e: MouseEvent) => {
    if (live && e.altKey && (e.target as Element).closest('.x-board-surface')) { e.preventDefault(); e.stopPropagation(); selectNode(e.target as Element); }
  };
  const onFocusCapture = (e: FocusEvent) => {
    const el = e.target as HTMLElement;
    if (!world.current?.contains(el) || !el.matches(':focus-visible')) return;
    controls.reveal(el);
    if (tool === 'inspect') selectNode(el);
  };

  const hint = { inspect: t.canvas.inspectHint, hand: t.canvas.handHint, interact: t.canvas.interactHint }[tool];
  return (
    <div className="x-canvas" role="region" aria-label={t.canvas.label}>
      <CanvasBar board={boards[activeBoard]} viewports={viewports} hint={hint} />
      <div ref={viewport} className="x-viewport" data-tool={tool} data-dragging={dragging || undefined} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd} onPointerLeave={() => setHovered(null)} onClickCapture={onClickCapture} onFocusCapture={onFocusCapture}>
        <div ref={world} className="x-world" style={{ maxWidth: worldWidth }}>
          {boards.map((b, i) => <Board key={b.id} board={b} active={i === activeBoard} />)}
        </div>
        {!live && <div ref={shield} className="x-shield" />}
        <SelectionOverlay container={viewport} hovered={tool === 'inspect' && !dragging ? hovered : null} />
      </div>
      <CanvasToolbar tool={prefs.tool} onTool={(next) => { update({ tool: next }); if (next === 'interact' && selection?.kind === 'component') select(null); }} zoom={zoom} boards={boards} active={activeBoard} />
    </div>
  );
}
