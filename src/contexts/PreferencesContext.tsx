import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ThemeName } from '@/design-system/tokens';
import { dictionaries, languages, type Language } from '@/locales';
import { readStorage, writeStorage } from '@/utils/storage';

export type Tool = 'inspect' | 'hand' | 'interact';
export type ViewMode = 'canvas' | 'docs';
export type PageViewport = 'desktop' | 'laptop' | 'tablet' | 'mobile';
export type DeviceViewport = 'compact' | 'standard' | 'android' | 'large';
export type InspectorTab = 'properties' | 'tokens' | 'specs' | 'code' | 'usage';

export interface Preferences {
  /** Null until the user chooses one. The system preference applies meanwhile. */
  theme: ThemeName | null;
  language: Language;
  /** View mode by section, e.g. components → docs. */
  views: Record<string, ViewMode>;
  navGroups: Record<string, boolean>;
  navOpen: boolean;
  inspectorOpen: boolean;
  inspectorTab: InspectorTab;
  tool: Tool;
  pageViewport: PageViewport;
  deviceViewport: DeviceViewport;
  lastPath: string;
}

const defaults: Preferences = {
  theme: null, language: 'en', views: {}, navGroups: { general: true, foundations: true, components: true }, navOpen: true, inspectorOpen: true, inspectorTab: 'properties',
  tool: 'inspect', pageViewport: window.innerWidth < 768 ? 'mobile' : 'desktop', deviceViewport: 'standard', lastPath: '/overview',
};

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

interface PreferencesValue {
  prefs: Preferences;
  update: (patch: Partial<Preferences> | ((prev: Preferences) => Partial<Preferences>)) => void;
  theme: ThemeName;
  toggleTheme: () => void;
}
const Context = createContext<PreferencesValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState(() => readStorage('preferences', defaults));
  const [prefersDark, setPrefersDark] = useState(systemDark.matches);
  const theme: ThemeName = prefs.theme ?? (prefersDark ? 'dark' : 'light');

  const update = useCallback<PreferencesValue['update']>((patch) => setPrefs((p) => ({ ...p, ...(typeof patch === 'function' ? patch(p) : patch) })), []);
  const toggleTheme = useCallback(() => update({ theme: theme === 'dark' ? 'light' : 'dark' }), [theme, update]);

  useEffect(() => {
    const onChange = (e: MediaQueryListEvent) => setPrefersDark(e.matches);
    systemDark.addEventListener('change', onChange);
    return () => systemDark.removeEventListener('change', onChange);
  }, []);
  useEffect(() => writeStorage('preferences', prefs), [prefs]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { document.documentElement.lang = languages.find((l) => l.value === prefs.language)!.locale; }, [prefs.language]);

  const value = useMemo(() => ({ prefs, update, theme, toggleTheme }), [prefs, update, theme, toggleTheme]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function usePreferences() {
  const value = useContext(Context);
  if (!value) throw new Error('usePreferences must be used inside PreferencesProvider');
  return value;
}

/** Dictionary for the current language. */
export const useT = () => dictionaries[usePreferences().prefs.language] ?? dictionaries.en;

/** Locale-aware formatters for interface content. */
export function useFormat() {
  const { language } = usePreferences().prefs;
  return useMemo(() => {
    const { locale } = languages.find((l) => l.value === language)!;
    const parse = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
    return {
      date: (iso: string) => parse(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' }),
      shortDate: (iso: string) => parse(iso).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }),
      number: (n: number, digits = 0) => n.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }),
    };
  }, [language]);
}
