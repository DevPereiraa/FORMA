import { useEffect, useReducer } from 'react';

/** Re-renders when an element changes size, attributes or content, so inspected values stay live. */
export function useElementVersion(el: HTMLElement | null | undefined, options: { deep?: boolean } = {}) {
  const [version, bump] = useReducer((n: number) => n + 1, 0);
  const { deep = false } = options;
  useEffect(() => {
    if (!el) return;
    let frame = 0;
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(bump); };
    const size = new ResizeObserver(schedule);
    size.observe(el);
    const tree = new MutationObserver(schedule);
    tree.observe(el, { attributes: true, attributeFilter: ['data-forma-props', 'data-state', 'style', 'class'], childList: true, subtree: deep });
    return () => { cancelAnimationFrame(frame); size.disconnect(); tree.disconnect(); };
  }, [el, deep]);
  return version;
}
