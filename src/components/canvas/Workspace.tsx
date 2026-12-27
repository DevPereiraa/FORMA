import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useViewMode } from '@/hooks/useViewMode';
import { useStage, type SectionInfo } from '@/contexts/StageContext';
import { Canvas } from './Canvas';
import { DocsBoards, DocsPage } from './DocsView';
import type { BoardDef, ViewportKind } from './types';

interface WorkspaceProps {
  info: SectionInfo;
  boards: BoardDef[];
  /** Rendered above the boards in docs view. */
  header: ReactNode;
  /** Rendered below the boards in docs view. */
  children?: ReactNode;
  worldWidth?: number;
  viewports?: ViewportKind;
}

/** Publishes what the current page is about, for the Inspector. */
export function useSection(info: SectionInfo) {
  const { setSection, select } = useStage();
  const { pathname } = useLocation();
  const key = JSON.stringify(info);
  useEffect(() => { setSection(JSON.parse(key)); }, [key, setSection]);
  useEffect(() => () => select(null), [pathname, select]);
}

/** One definition of a page, shown either as artboards on a canvas or as documentation. */
export function Workspace({ info, boards, header, children, worldWidth, viewports }: WorkspaceProps) {
  const { pathname } = useLocation();
  const { view } = useViewMode();
  useSection(info);
  if (view === 'canvas') return <Canvas key={pathname} boards={boards} storageKey={pathname} worldWidth={worldWidth} viewports={viewports} />;
  return <DocsPage key={pathname}>{header}<DocsBoards boards={boards} />{children}</DocsPage>;
}
