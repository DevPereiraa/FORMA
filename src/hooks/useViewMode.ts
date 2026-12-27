import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { usePreferences, type ViewMode } from '@/contexts/PreferencesContext';

/** Default view of each section that has artboards. Other sections are documents only. */
const sections: Record<string, ViewMode> = { foundations: 'docs', components: 'canvas', patterns: 'canvas', templates: 'canvas', applications: 'canvas' };
const indexPages = ['/components', '/templates'];

export function useViewMode() {
  const { pathname } = useLocation();
  const { prefs, update } = usePreferences();
  const section = pathname.split('/')[1] ?? '';
  const available = section in sections && !indexPages.includes(pathname.replace(/\/$/, ''));
  const view: ViewMode = available ? prefs.views[section] ?? sections[section] : 'docs';
  const setView = useCallback((next: ViewMode) => update((p) => ({ views: { ...p.views, [section]: next } })), [section, update]);
  return { view, setView, available };
}
