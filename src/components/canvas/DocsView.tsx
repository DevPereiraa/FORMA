import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { OverlayRootContext } from '@/components-library/ui';
import { toSelection, useStage, type Selection } from '@/contexts/StageContext';
import { SelectionOverlay } from './SelectionOverlay';
import type { BoardDef } from './types';

/** Keeps a wide screen at its real width and scales it to the column. */
export function ScaledFrame({ width, height, children, inert }: { width: number; height?: number; children: ReactNode; inert?: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [root, setRoot] = useState<HTMLElement | null>(null);
  const [box, setBox] = useState({ scale: 1, height: height ?? 400 });
  useLayoutEffect(() => {
    const update = () => {
      const scale = Math.min(1, outer.current!.clientWidth / width);
      setBox({ scale, height: (height ?? inner.current!.offsetHeight) * scale });
    };
    const observer = new ResizeObserver(update);
    observer.observe(outer.current!); observer.observe(inner.current!);
    update();
    return () => observer.disconnect();
  }, [width, height]);
  return (
    <div ref={outer} className="x-scaled" style={{ height: box.height }}>
      <div ref={inner} className="x-scaled-inner" style={{ width, height, transform: `scale(${box.scale})` }} inert={inert}>
        <div className="x-board-surface" data-bleed data-fluid style={{ height }} ref={setRoot} lang="en">
          <OverlayRootContext.Provider value={root}>{children}</OverlayRootContext.Provider>
        </div>
      </div>
    </div>
  );
}

function FluidBoard({ children }: { children: ReactNode }) {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  return <div className="x-doc-board" ref={setRoot}><OverlayRootContext.Provider value={root}>{children}</OverlayRootContext.Provider></div>;
}

/** Scrollable documentation. Content inside `[data-inspectable]` can be selected without losing its own behavior. */
export function DocsPage({ children, wide }: { children: ReactNode; wide?: boolean }) {
  const { selectNode, setScope } = useStage();
  const scroller = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<Selection | null>(null);
  useEffect(() => { setScope(scroller.current); return () => setScope(null); }, [setScope]);

  const inspectable = (target: EventTarget) => ((target as Element).closest('[data-inspectable]') ? (target as Element) : null);
  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const next = toSelection(inspectable(e.target));
    setHovered((h) => (h?.el === next?.el ? h : next));
  };
  const onClickCapture = (e: MouseEvent) => selectNode(inspectable(e.target));
  return (
    <div ref={scroller} className="x-docs" tabIndex={-1} onPointerMove={onPointerMove} onPointerLeave={() => setHovered(null)} onClickCapture={onClickCapture}>
      <article className="x-docs-body" data-wide={wide || undefined}>{children}</article>
      <SelectionOverlay container={scroller} hovered={hovered} />
    </div>
  );
}

export function DocsBoards({ boards }: { boards: BoardDef[] }) {
  const [params] = useSearchParams();
  const requested = params.get('board');
  useEffect(() => { if (requested) document.getElementById(`board-${requested}`)?.scrollIntoView({ block: 'start' }); }, [requested]);
  return boards.filter((b) => b.docs !== 'hidden').map((b) => (
    <section key={b.id} id={`board-${b.id}`} className="x-section">
      <h2>{b.title}</h2>
      {b.note}
      <div data-inspectable>
        {b.docs === 'scaled' && b.width !== 'auto' ? <ScaledFrame width={b.width} height={b.height}>{b.content}</ScaledFrame> : <FluidBoard>{b.content}</FluidBoard>}
      </div>
    </section>
  ));
}
