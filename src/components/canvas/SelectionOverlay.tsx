import { useEffect, useRef, type RefObject } from 'react';
import { useStage, type Selection } from '@/contexts/StageContext';
import { componentRegistry } from '@/design-system/components/registry';
import { outlineTarget } from '@/design-system/specifications';
import { useElementVersion } from '@/hooks/useElement';

export const selectionName = (s: Selection) => (s.kind === 'component' ? componentRegistry[s.id].name : s.name);

interface Props { container: RefObject<HTMLElement | null>; hovered: Selection | null }

/** Outlines drawn over the content, in screen pixels, so they stay crisp at any zoom. */
export function SelectionOverlay({ container, hovered }: Props) {
  const { selection, select } = useStage();
  const selectedBox = useRef<HTMLDivElement>(null);
  const hoverBox = useRef<HTMLDivElement>(null);
  const el = selection?.el;
  const hoverEl = hovered && hovered.el !== el ? hovered.el : undefined;
  useElementVersion(el);

  useEffect(() => {
    if (!el && !hoverEl) return;
    let frame = 0;
    const place = (box: HTMLElement | null, target?: HTMLElement) => {
      const root = container.current;
      if (!box || !target || !root) return;
      const r = outlineTarget(target).getBoundingClientRect(), c = root.getBoundingClientRect();
      const x = r.left - c.left + root.scrollLeft, y = r.top - c.top + root.scrollTop;
      box.style.transform = `translate(${x}px, ${y}px)`;
      box.style.width = `${r.width}px`;
      box.style.height = `${r.height}px`;
      box.toggleAttribute('data-flip', y - root.scrollTop < 72);
    };
    const tick = () => {
      if (el && !el.isConnected) { select(null); return; }
      place(selectedBox.current, el);
      place(hoverBox.current, hoverEl);
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [container, el, hoverEl, select]);

  const size = el && outlineTarget(el);
  return (
    <div className="x-overlay" aria-hidden="true">
      {hoverEl && <div ref={hoverBox} className="x-outline" data-kind="hover"><span>{selectionName(hovered!)}</span></div>}
      {el && size && (
        <div ref={selectedBox} className="x-outline" data-kind="selected">
          <i /><i /><i /><i />
          <span>{selectionName(selection)}<small>{Math.round(size.offsetWidth)} × {Math.round(size.offsetHeight)}</small></span>
        </div>
      )}
    </div>
  );
}
