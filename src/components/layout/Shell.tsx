import { Suspense, useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import { Icon } from '@/components-library/ui';
import { selectionName } from '@/components/canvas/SelectionOverlay';
import { Inspector } from '@/components/inspector/Inspector';
import { NavRail, Sidebar } from '@/components/navigation/Sidebar';
import { SearchPalette } from '@/components/navigation/SearchPalette';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { useStage } from '@/contexts/StageContext';
import type { IconName } from '@/design-system/icons';
import type { TokenName } from '@/design-system/tokens';
import { useCompact, useMediaQuery } from '@/hooks/useMediaQuery';
import { useShortcuts } from '@/hooks/useShortcuts';
import { useViewMode } from '@/hooks/useViewMode';
import { ShortcutsDialog } from './ShortcutsDialog';
import { Topbar } from './Topbar';

export function Shell() {
  const t = useT();
  const location = useLocation();
  const navigationType = useNavigationType();
  const { prefs, update, toggleTheme } = usePreferences();
  const { selection, select, selectParent, canvas } = useStage();
  const { view, setView, available } = useViewMode();
  const compact = useCompact();
  const phone = useMediaQuery('(max-width: 767px)');
  const [panel, setPanel] = useState<'nav' | 'inspector' | null>(null);
  const [dialog, setDialog] = useState<'search' | 'shortcuts' | null>(null);

  const navOpen = compact ? panel === 'nav' : prefs.navOpen;
  const inspectorOpen = compact ? panel === 'inspector' : prefs.inspectorOpen;
  const toggleNav = () => (compact ? setPanel(panel === 'nav' ? null : 'nav') : update({ navOpen: !prefs.navOpen }));
  const toggleInspector = () => (compact ? setPanel(panel === 'inspector' ? null : 'inspector') : update({ inspectorOpen: !prefs.inspectorOpen }));

  useEffect(() => { update({ lastPath: location.pathname }); setPanel(null); }, [location.pathname, update]);

  // Search results can point at one token or icon inside the destination page.
  useEffect(() => {
    const state = location.state as { token?: TokenName; icon?: IconName } | null;
    if (!state?.token && !state?.icon || navigationType === 'POP') return;
    const timer = setTimeout(() => {
      const el = document.querySelector<HTMLElement>(state.token ? `[data-token="${state.token}"]` : `[data-icon="${state.icon}"]`) ?? undefined;
      if (el) { if (canvas.current) canvas.current.reveal(el); else el.scrollIntoView({ block: 'center' }); }
      select(state.token ? { kind: 'token', name: state.token, el } : { kind: 'icon', name: state.icon!, el });
    }, 80);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  useShortcuts({
    search: () => setDialog('search'), '/': () => setDialog('search'), '?': () => setDialog('shortcuts'), n: toggleNav, i: toggleInspector, t: toggleTheme, d: available ? () => setView(view === 'canvas' ? 'docs' : 'canvas') : undefined,
    v: () => update({ tool: 'inspect' }), h: () => update({ tool: 'hand' }), p: () => update({ tool: 'interact' }),
    '+': () => canvas.current?.zoomBy(1.25), '=': () => canvas.current?.zoomBy(1.25), '-': () => canvas.current?.zoomBy(0.8), '0': () => canvas.current?.zoomTo(1), '1': () => canvas.current?.fit(), '2': () => canvas.current?.stepBoard(0), '[': () => canvas.current?.stepBoard(-1), ']': () => canvas.current?.stepBoard(1),
    'shift+enter': selectParent, escape: () => (panel ? setPanel(null) : select(null)),
  }, !dialog);

  return (
    <div className="x-shell" data-nav={navOpen || undefined} data-inspector={inspectorOpen || undefined} data-compact={compact || undefined}>
      <a className="x-skip" href="#main">{t.mobile.stage}</a>
      <Topbar navOpen={navOpen} inspectorOpen={inspectorOpen} onNav={toggleNav} onInspector={toggleInspector} onSearch={() => setDialog('search')} onShortcuts={() => setDialog('shortcuts')} hasSelection={Boolean(selection)} />
      <div className="x-body">
        {!compact && !navOpen && <NavRail />}
        {navOpen && <div className="x-panel-left"><Sidebar /></div>}
        <main id="main" className="x-main" tabIndex={-1}><Suspense fallback={<div className="x-loading" role="status"><span className="x-loading-bar" /></div>}><Outlet /></Suspense></main>
        {inspectorOpen && <div className="x-panel-right"><Inspector onClose={compact ? () => setPanel(null) : undefined} /></div>}
        {compact && panel && !phone && <button type="button" className="x-backdrop" aria-label={t.common.close} onClick={() => setPanel(null)} />}
      </div>
      {phone && (
        <nav className="x-dock" aria-label={t.mobile.panels}>
          <DockButton icon="Menu" label={t.mobile.browse} active={panel === 'nav'} onClick={() => setPanel(panel === 'nav' ? null : 'nav')} />
          <DockButton icon={view === 'canvas' ? 'Grid3x3' : 'FileText'} label={view === 'canvas' ? t.mobile.stage : t.header.docs} active={!panel} onClick={() => setPanel(null)} />
          <DockButton icon="SlidersHorizontal" label={selection ? selectionName(selection) : t.mobile.inspect} active={panel === 'inspector'} dot={Boolean(selection)} onClick={() => setPanel(panel === 'inspector' ? null : 'inspector')} />
          <i className="x-dock-divider" aria-hidden="true" />
          <DockButton icon="Search" label={t.header.search} onClick={() => setDialog('search')} />
        </nav>
      )}
      {dialog === 'search' && <SearchPalette onClose={() => setDialog(null)} />}
      {dialog === 'shortcuts' && <ShortcutsDialog onClose={() => setDialog(null)} />}
    </div>
  );
}

/** Icon in the mobile dock. The active one opens to show its label. */
function DockButton({ icon, label, active, dot, onClick }: { icon: IconName; label: string; active?: boolean; dot?: boolean; onClick: () => void }) {
  return <button type="button" className="x-dock-item" aria-label={label} aria-pressed={active} onClick={onClick}><Icon name={icon} size={19} /><span><b>{label}</b></span>{dot && !active && <i className="x-nav-dot" />}</button>;
}
