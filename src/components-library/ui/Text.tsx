import type { CSSProperties, ElementType, ReactNode } from 'react';
import { forma, type TextVariant } from '@/design-system/variants';

export interface TextProps {
  variant?: TextVariant;
  tone?: 'primary' | 'secondary' | 'tertiary' | 'brand' | 'success' | 'danger' | 'onPrimary';
  as?: ElementType;
  truncate?: boolean;
  tabular?: boolean;
  id?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

const defaultTag = (variant: string): ElementType => {
  if (variant === 'display' || variant === 'heading.xxlarge') return 'h1';
  if (variant === 'heading.xlarge' || variant === 'heading.large') return 'h2';
  if (variant.startsWith('heading')) return 'h3';
  if (variant === 'body.large' || variant === 'body.medium') return 'p';
  return 'span';
};

export function Text({ variant = 'body.medium', tone = 'primary', as, truncate, tabular, id, style, children }: TextProps) {
  const Tag = as ?? defaultTag(variant);
  const root = forma('text', { variant, tone, truncate, tabular, children: typeof children === 'string' ? children : undefined }, style);
  return (
    <Tag id={id} className="f-text" data-truncate={truncate || undefined} data-tabular={tabular || undefined} data-overline={variant === 'overline' || undefined} {...root}>
      {children}
    </Tag>
  );
}
