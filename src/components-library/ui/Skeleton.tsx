import { forma } from '@/design-system/variants';

export interface SkeletonProps {
  variant?: 'text' | 'rectangle' | 'circle';
  width?: number | string;
  height?: number | string;
  /** Lines rendered by the text variant. The last one is shorter. */
  lines?: number;
  animated?: boolean;
}

export function Skeleton({ variant = 'text', width = '100%', height, lines = 1, animated = true }: SkeletonProps) {
  const h = height ?? (variant === 'text' ? 12 : variant === 'circle' ? 40 : 96);
  const w = variant === 'circle' ? h : width;
  const count = variant === 'text' ? lines : 1;
  return (
    <span {...forma('skeleton', { variant, width: w, height: h, lines: variant === 'text' ? lines : undefined, animated }, { width: w })} className="f-skeleton" data-animated={animated || undefined} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <span key={i} style={{ height: h, width: count > 1 && i === count - 1 ? '62%' : '100%' }} />)}
    </span>
  );
}
