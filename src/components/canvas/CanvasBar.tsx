import { Icon } from '@/components-library/ui';
import { usePreferences, useT, type DeviceViewport, type PageViewport } from '@/contexts/PreferencesContext';
import { toSelection, useStage, type Selection } from '@/contexts/StageContext';
import { selectionName } from './SelectionOverlay';
import type { BoardDef, ViewportKind } from './types';
import { deviceViewports, pageViewports } from './viewports';

/** Selected element and its inspectable ancestors, outermost first. */
export function selectionPath(selection: Selection | null): Selection[] {
  const path: Selection[] = [];
  for (let s = selection; s; s = toSelection(s.el?.parentElement ?? null)) path.unshift(s);
  return path;
}

export function CanvasBar({ board, viewports, hint }: { board?: BoardDef; viewports?: ViewportKind; hint: string }) {
  const t = useT();
  const { selection, select } = useStage();
  const path = selectionPath(selection);
  return (
    <div className="x-canvas-bar">
      <nav className="x-trail" aria-label={t.inspector.path}>
        <button type="button" onClick={() => select(null)}><Icon name="Square" size={12} />{board?.title}</button>
        {path.map((s, i) => (
          <span key={i}>
            <Icon name="ChevronRight" size={12} />
            <button type="button" aria-current={i === path.length - 1 || undefined} onClick={() => select(s)}>{selectionName(s)}</button>
          </span>
        ))}
        {!path.length && <span className="x-hint">{hint}</span>}
      </nav>
      {viewports && <ViewportPicker kind={viewports} />}
    </div>
  );
}

export function ViewportPicker({ kind }: { kind: ViewportKind }) {
  const t = useT();
  const { prefs, update } = usePreferences();
  if (kind === 'page') {
    return (
      <div className="x-segment" role="group" aria-label={t.canvas.viewport}>
        <span className="x-segment-value">{pageViewports[prefs.pageViewport].width}</span>
        {(Object.keys(pageViewports) as PageViewport[]).map((v) => (
          <button key={v} type="button" aria-pressed={prefs.pageViewport === v} aria-label={`${t.canvas.viewports[v]}, ${pageViewports[v].width}`} title={`${t.canvas.viewports[v]} · ${pageViewports[v].width}px`} onClick={() => update({ pageViewport: v })}><Icon name={pageViewports[v].icon} size={15} /></button>
        ))}
      </div>
    );
  }
  return (
    <div className="x-segment" role="group" aria-label={t.canvas.viewport}>
      {(Object.keys(deviceViewports) as DeviceViewport[]).map((v) => {
        const { width, height } = deviceViewports[v];
        return <button key={v} type="button" className="x-segment-text" aria-pressed={prefs.deviceViewport === v} title={t.canvas.viewports[v]} aria-label={`${t.canvas.viewports[v]}, ${width} × ${height}`} onClick={() => update({ deviceViewport: v })}>{width}×{height}</button>;
      })}
    </div>
  );
}
