import type { ReactNode } from 'react';

export interface BoardDef {
  id: string;
  title: string;
  /** Pixels, or `auto` to hug the content. */
  width: number | 'auto';
  height?: number;
  content: ReactNode;
  /** Text shown with the board in docs view. */
  note?: ReactNode;
  /** Docs view: `fluid` adapts to the page, `scaled` keeps the width and scales down, `hidden` leaves it out. */
  docs?: 'fluid' | 'scaled' | 'hidden';
  /** Removes the padding, for full screens. */
  bleed?: boolean;
  /** Phone-like corners. */
  device?: boolean;
}

export type ViewportKind = 'page' | 'device';
