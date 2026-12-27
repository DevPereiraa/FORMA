import type { CSSProperties } from 'react';
import { previews } from '@/components-library/previews';
import { initialProps } from '@/design-system/components/registry';
import type { ComponentMeta } from '@/types/component';

/** One cell per value of an enum prop, everything else at its preview default. */
export function Specimens({ meta, axis }: { meta: ComponentMeta; axis: string }) {
  const options = meta.props.find((p) => p.name === axis)!.options!;
  const base = initialProps(meta.id);
  // Outside the state board, components rest in their default state unless they only make sense open.
  const opens = ['placement'].includes(axis) || meta.category === 'overlays';
  if (axis !== 'state' && 'state' in base && !opens) base.state = 'default';
  return (
    <div className="x-specimens" style={{ '--cell': `${meta.cell.width}px`, '--cols': Math.min(meta.cell.cols, options.length) } as CSSProperties}>
      {options.map((value) => (
        <figure key={value}>
          <figcaption>{value}</figcaption>
          <div>{previews[meta.id]({ ...base, [axis]: value })}</div>
        </figure>
      ))}
    </div>
  );
}
