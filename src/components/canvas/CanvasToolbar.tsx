import { useRef, useState } from 'react';
import { useDismiss } from '@/components-library/ui/hooks';
import { Icon } from '@/components-library/ui';
import { XTooltip } from '@/components/layout/XTooltip';
import { useT, type Tool } from '@/contexts/PreferencesContext';
import { useStage } from '@/contexts/StageContext';
import type { IconName } from '@/design-system/icons';
import type { BoardDef } from './types';

const tools: { value: Tool; icon: IconName; key: string }[] = [{ value: 'inspect', icon: 'MousePointer2', key: 'V' }, { value: 'hand', icon: 'Hand', key: 'H' }, { value: 'interact', icon: 'Play', key: 'P' }];

export function CanvasToolbar({ tool, onTool, zoom, boards, active }: { tool: Tool; onTool: (tool: Tool) => void; zoom: number; boards: BoardDef[]; active: number }) {
  const t = useT();
  const { canvas } = useStage();
  const [menu, setMenu] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(wrap, menu, () => setMenu(false));
  return (
    <div className="x-toolbar" role="toolbar" aria-label={t.canvas.tools}>
      <div className="x-toolbar-group">
        {tools.map(({ value, icon, key }) => (
          <XTooltip key={value} label={t.canvas[value]} shortcut={key}>
            <button type="button" className="x-tool" aria-pressed={tool === value} aria-label={t.canvas[value]} onClick={() => onTool(value)}><Icon name={icon} /><span>{t.canvas[value]}</span></button>
          </XTooltip>
        ))}
      </div>
      {boards.length > 1 && (
        <div className="x-toolbar-group" ref={wrap}>
          <button type="button" className="x-tool" aria-label={t.canvas.previousBoard} title={t.canvas.previousBoard} onClick={() => canvas.current?.stepBoard(-1)}><Icon name="ChevronLeft" /></button>
          <button type="button" className="x-tool x-tool-text" aria-haspopup="menu" aria-expanded={menu} aria-label={`${t.canvas.boards}: ${boards[active]?.title}`} onClick={() => setMenu(!menu)}>{active + 1}/{boards.length}</button>
          <button type="button" className="x-tool" aria-label={t.canvas.nextBoard} title={t.canvas.nextBoard} onClick={() => canvas.current?.stepBoard(1)}><Icon name="ChevronRight" /></button>
          {menu && (
            <div className="x-menu" role="menu" aria-label={t.canvas.boards}>
              {boards.map((b, i) => <button key={b.id} type="button" role="menuitem" aria-current={i === active || undefined} onClick={() => { canvas.current?.focusBoard(i); setMenu(false); }}><span>{i + 1}</span>{b.title}</button>)}
            </div>
          )}
        </div>
      )}
      <div className="x-toolbar-group">
        <XTooltip label={t.canvas.zoomOut} shortcut="−"><button type="button" className="x-tool" aria-label={t.canvas.zoomOut} onClick={() => canvas.current?.zoomBy(1 / 1.25)}><Icon name="Minus" /></button></XTooltip>
        <XTooltip label={t.shortcuts.actual} shortcut="0"><button type="button" className="x-tool x-tool-text" aria-label={`${t.canvas.zoom}: ${Math.round(zoom * 100)}%`} onClick={() => canvas.current?.zoomTo(1)}>{Math.round(zoom * 100)}%</button></XTooltip>
        <XTooltip label={t.canvas.zoomIn} shortcut="+"><button type="button" className="x-tool" aria-label={t.canvas.zoomIn} onClick={() => canvas.current?.zoomBy(1.25)}><Icon name="Plus" /></button></XTooltip>
        <XTooltip label={t.canvas.fit} shortcut="1"><button type="button" className="x-tool" aria-label={t.canvas.fit} onClick={() => canvas.current?.fit()}><Icon name="Maximize" /></button></XTooltip>
        <XTooltip label={t.canvas.center} shortcut="2"><button type="button" className="x-tool x-tool-center" aria-label={t.canvas.center} onClick={() => canvas.current?.focusBoard(active)}><Icon name="Target" /></button></XTooltip>
      </div>
    </div>
  );
}
