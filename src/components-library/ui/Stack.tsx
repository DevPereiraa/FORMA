import type { CSSProperties, ElementType, ReactNode } from 'react';
import { cssVar, type SpacingStep } from '@/design-system/tokens';

export interface StackProps {
  as?: ElementType;
  direction?: 'column' | 'row';
  gap?: SpacingStep;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
  grow?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Layout primitive. Distributes children along one axis using spacing tokens. */
export function Stack({ as: Tag = 'div', direction = 'column', gap = 16, align, justify, wrap, grow, className, style, children }: StackProps) {
  return (
    <Tag
      className={className}
      style={{
        display: 'flex', flexDirection: direction, gap: cssVar(`spacing.${gap}`), alignItems: align, justifyContent: justify,
        flexWrap: wrap ? 'wrap' : undefined, flex: grow ? '1 1 0' : undefined, minWidth: 0, ...style,
      }}
    >
      {children}
    </Tag>
  );
}
