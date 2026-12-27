import { useRef, type KeyboardEvent } from 'react';
import { Icon } from '@/components-library/ui';
import { selectionPath } from '@/components/canvas/CanvasBar';
import { selectionName } from '@/components/canvas/SelectionOverlay';
import { usePreferences, useT, type InspectorTab } from '@/contexts/PreferencesContext';
import { useStage, type Selection } from '@/contexts/StageContext';
import { useElementVersion } from '@/hooks/useElement';
import { ComponentPanel } from './ComponentPanel';
import { IconPanel } from './IconPanel';
import { SectionPanel } from './SectionPanel';
import { TokenPanel } from './TokenPanel';

const tabs: InspectorTab[] = ['properties', 'tokens', 'specs', 'code', 'usage'];

export function Inspector({ onClose }: { onClose?: () => void }) {
  const t = useT();
  const { prefs, update } = usePreferences();
  const { selection, select, section, scope } = useStage();
  const list = useRef<HTMLDivElement>(null);
  const tab = prefs.inspectorTab;
  useElementVersion(section?.component && !selection ? scope : null, { deep: true });

  // On a component page the live preview is the default subject.
  const fallback = !selection && section?.component ? scope?.querySelector<HTMLElement>(`[data-board="preview"] [data-forma="${section.component}"], [data-live-preview] [data-forma="${section.component}"]`) : null;
  const subject: Selection | null = selection ?? (fallback ? { kind: 'component', id: section!.component!, el: fallback } : null);
  const path = selectionPath(selection);
  const title = subject ? selectionName(subject) : section?.title ?? '';
  const eyebrow = !subject ? t.inspector.section : subject.kind === 'component' ? t.inspector.component : subject.kind === 'token' ? 'Token' : t.nav.icons;

  const onKeyDown = (e: KeyboardEvent) => {
    const delta = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!delta) return;
    const next = tabs[(tabs.indexOf(tab) + delta + tabs.length) % tabs.length];
    update({ inspectorTab: next });
    list.current?.querySelector<HTMLElement>(`[data-tab="${next}"]`)?.focus();
  };

  return (
    <aside className="x-inspector" aria-label={t.inspector.title}>
      <header className="x-inspector-head">
        <div><small>{eyebrow}</small><h2>{title}</h2></div>
        {selection && <button type="button" className="x-icon-button" aria-label={t.shortcuts.deselect} title={t.shortcuts.deselect} onClick={() => select(null)}><Icon name="X" size={15} /></button>}
        {onClose && !selection && <button type="button" className="x-icon-button" aria-label={t.common.close} onClick={onClose}><Icon name="PanelRight" size={15} /></button>}
      </header>
      {path.length > 1 && (
        <nav className="x-inspector-path" aria-label={t.inspector.path}>
          {path.map((s, i) => <span key={i}>{i > 0 && <Icon name="ChevronRight" size={11} />}<button type="button" aria-current={i === path.length - 1 || undefined} onClick={() => select(s)}>{selectionName(s)}</button></span>)}
        </nav>
      )}
      <div className="x-tabs" role="tablist" aria-label={t.inspector.title} ref={list} onKeyDown={onKeyDown}>
        {tabs.map((v) => <button key={v} type="button" role="tab" data-tab={v} aria-selected={tab === v} tabIndex={tab === v ? 0 : -1} onClick={() => update({ inspectorTab: v })}>{t.inspector.tabs[v]}</button>)}
      </div>
      <div className="x-inspector-body" role="tabpanel" aria-label={t.inspector.tabs[tab]}>
        {!subject ? <SectionPanel tab={tab} /> : subject.kind === 'component' ? <ComponentPanel id={subject.id} el={subject.el} tab={tab} /> : subject.kind === 'token' ? <TokenPanel name={subject.name} tab={tab} /> : <IconPanel name={subject.name} tab={tab} />}
      </div>
    </aside>
  );
}
