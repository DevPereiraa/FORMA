import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import type { IconName } from '@/design-system/icons';
import type { TokenName } from '@/design-system/tokens';
import type { ComponentId } from '@/design-system/variants';

export type Selection =
  | { kind: 'component'; id: ComponentId; el: HTMLElement }
  | { kind: 'token'; name: TokenName; el?: HTMLElement }
  | { kind: 'icon'; name: IconName; el?: HTMLElement };

/** What the Inspector shows while nothing is selected. */
export interface SectionInfo {
  title: string;
  group: string;
  description: string;
  facts?: [label: string, value: string][];
  usage?: { title: string; items: string[] }[];
  /** On a component page, that component is the default subject. */
  component?: ComponentId;
}

/** Commands the active canvas exposes to the toolbar and to keyboard shortcuts. */
export interface CanvasApi {
  zoomBy: (factor: number) => void;
  zoomTo: (scale: number) => void;
  fit: () => void;
  focusBoard: (index: number) => void;
  stepBoard: (delta: number) => void;
  reveal: (el: HTMLElement) => void;
}

interface StageValue {
  selection: Selection | null;
  select: (selection: Selection | null) => void;
  /** Selects the closest inspectable ancestor of a DOM node. Returns false when there is none. */
  selectNode: (node: Element | null) => boolean;
  selectParent: () => void;
  section: SectionInfo | null;
  setSection: (info: SectionInfo | null) => void;
  /** Element that contains the rendered artboards. */
  scope: HTMLElement | null;
  setScope: (el: HTMLElement | null) => void;
  canvas: RefObject<CanvasApi | null>;
}
const Context = createContext<StageValue | null>(null);

const inspectable = '[data-forma],[data-token],[data-icon]';

export function toSelection(node: Element | null): Selection | null {
  const el = node?.closest<HTMLElement>(inspectable);
  if (!el) return null;
  if (el.dataset.token) return { kind: 'token', name: el.dataset.token as TokenName, el };
  if (el.dataset.icon) return { kind: 'icon', name: el.dataset.icon as IconName, el };
  return { kind: 'component', id: el.dataset.forma as ComponentId, el };
}

export function StageProvider({ children }: { children: ReactNode }) {
  const [selection, select] = useState<Selection | null>(null);
  const [section, setSection] = useState<SectionInfo | null>(null);
  const [scope, setScope] = useState<HTMLElement | null>(null);
  const canvas = useRef<CanvasApi | null>(null);

  const selectNode = useCallback((node: Element | null) => {
    const next = toSelection(node);
    if (next) select(next);
    return Boolean(next);
  }, []);
  const selectParent = useCallback(() => select((current) => toSelection(current?.el?.parentElement ?? null) ?? current), []);

  const value = useMemo(() => ({ selection, select, selectNode, selectParent, section, setSection, scope, setScope, canvas }), [selection, selectNode, selectParent, section, scope]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useStage() {
  const value = useContext(Context);
  if (!value) throw new Error('useStage must be used inside StageProvider');
  return value;
}
