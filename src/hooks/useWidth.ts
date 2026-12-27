import { useLayoutEffect, useRef, useState } from 'react';

/** Layout width of an element in its own pixels, unaffected by canvas zoom. */
export function useWidth<T extends HTMLElement>(initial = 1280) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(initial);
  useLayoutEffect(() => {
    const el = ref.current!;
    const read = () => setWidth(el.clientWidth);
    const observer = new ResizeObserver(read);
    observer.observe(el);
    read();
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}
