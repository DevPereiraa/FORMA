import { useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@/components-library/ui';
import { useDismiss } from '@/components-library/ui/hooks';
import { buildNavigation, flatten } from '@/components/navigation/structure';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { useViewMode } from '@/hooks/useViewMode';
import { languages } from '@/locales';
import { Logo } from './Logo';
import { XTooltip } from './XTooltip';

interface TopbarProps { navOpen: boolean; inspectorOpen: boolean; onNav: () => void; onInspector: () => void; onSearch: () => void; onShortcuts: () => void; hasSelection: boolean }

export function Topbar({ navOpen, inspectorOpen, onNav, onInspector, onSearch, onShortcuts, hasSelection }: TopbarProps) {
  const t = useT();
  const { pathname } = useLocation();
  const { theme, toggleTheme } = usePreferences();
  const { view, setView, available } = useViewMode();
  const page = useMemo(() => flatten(buildNavigation(t)).find((i) => i.path === pathname), [t, pathname]);
  const themeLabel = theme === 'dark' ? t.header.toLight : t.header.toDark;
  return (
    <header className="x-topbar">
      <div className="x-topbar-brand">
        <Link to="/overview" aria-label={`FORMA, ${t.nav.overview}`}><Logo /></Link>
        <XTooltip label={t.header.toggleNav} shortcut="N" side="bottom"><button type="button" className="x-icon-button x-only-desktop" aria-label={t.header.toggleNav} aria-expanded={navOpen} onClick={onNav}><Icon name="PanelLeft" /></button></XTooltip>
      </div>
      <nav className="x-location" aria-label={t.header.breadcrumb}>{page && <><span>{page.group}</span><Icon name="ChevronRight" size={12} /><strong aria-current="page">{page.label}</strong></>}</nav>
      {available && (
        <div className="x-segment" role="group" aria-label={t.header.view}>
          {(['canvas', 'docs'] as const).map((v) => <button key={v} type="button" className="x-segment-text" aria-label={t.header[v]} aria-pressed={view === v} onClick={() => setView(v)}><Icon name={v === 'canvas' ? 'Grid3x3' : 'FileText'} size={14} /><span>{t.header[v]}</span></button>)}
        </div>
      )}
      <button type="button" className="x-search-trigger" onClick={onSearch} aria-label={t.search.title}><Icon name="Search" size={14} /><span>{t.header.search}</span><kbd>Ctrl K</kbd></button>
      <div className="x-topbar-actions">
        <LanguageMenu />
        <XTooltip label={themeLabel} shortcut="T" side="bottom"><button type="button" className="x-icon-button" aria-label={themeLabel} onClick={toggleTheme}><Icon name={theme === 'dark' ? 'Sun' : 'Moon'} /></button></XTooltip>
        <XTooltip label={t.header.shortcuts} shortcut="?" side="bottom"><button type="button" className="x-icon-button x-only-desktop" aria-label={t.header.shortcuts} onClick={onShortcuts}><Icon name="CircleQuestionMark" /></button></XTooltip>
        <XTooltip label={t.header.toggleInspector} shortcut="I" side="bottom"><button type="button" className="x-icon-button x-only-desktop" aria-label={t.header.toggleInspector} aria-expanded={inspectorOpen} onClick={onInspector}><Icon name="PanelRight" />{hasSelection && !inspectorOpen && <i className="x-nav-dot" />}</button></XTooltip>
      </div>
    </header>
  );
}

function LanguageMenu() {
  const t = useT();
  const { prefs, update } = usePreferences();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  useDismiss(wrap, open, () => setOpen(false));
  const current = languages.find((l) => l.value === prefs.language)!;
  return (
    <div className="x-language" ref={wrap}>
      <button type="button" className="x-language-trigger" aria-haspopup="menu" aria-expanded={open} aria-label={`${t.header.language}: ${current.label}`} onClick={() => setOpen(!open)}><Icon name="Globe" size={15} />{current.short}</button>
      {open && <div className="x-menu" role="menu" aria-label={t.header.language}>{languages.map((l) => <button key={l.value} type="button" role="menuitemradio" aria-checked={l.value === prefs.language} aria-current={l.value === prefs.language || undefined} lang={l.locale} onClick={() => { update({ language: l.value }); setOpen(false); }}><span>{l.short}</span>{l.label}</button>)}</div>}
    </div>
  );
}
