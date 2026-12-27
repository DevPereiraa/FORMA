import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@/components-library/ui';
import { TokenGlyph } from '@/components/inspector/parts';
import { useT } from '@/contexts/PreferencesContext';
import { components } from '@/design-system/components/registry';
import { iconKeywords, icons, type IconName } from '@/design-system/icons';
import { patterns } from '@/design-system/patterns';
import { tokens, type TokenCategory, type TokenName } from '@/design-system/tokens';
import { fmt } from '@/utils/format';
import { buildNavigation, flatten } from './structure';

type Kind = 'component' | 'page' | 'pattern' | 'token' | 'icon';
interface Entry { kind: Kind; title: string; detail: string; text: string; to: string; state?: { token?: TokenName; icon?: IconName }; icon?: IconName }

/** Foundation page that documents each token category. */
export const tokenPage: Record<TokenCategory, string> = {
  color: '/foundations/colors', typography: '/foundations/typography', spacing: '/foundations/spacing', size: '/foundations/spacing', radius: '/foundations/radius', border: '/foundations/radius', shadow: '/foundations/shadows', motion: '/foundations/motion', breakpoint: '/foundations/breakpoints',
};
const limits: Record<Kind, number> = { component: 6, page: 5, pattern: 4, token: 6, icon: 6 };
const kinds: Kind[] = ['component', 'page', 'pattern', 'token', 'icon'];

export function SearchPalette({ onClose }: { onClose: () => void }) {
  const t = useT();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  const index = useMemo<Entry[]>(() => {
    const entry = (e: Omit<Entry, 'text'> & { text?: string }): Entry => ({ ...e, text: `${e.title} ${e.detail} ${e.text ?? ''}`.toLowerCase() });
    return [
      ...components.map((c) => entry({ kind: 'component', title: c.name, detail: t.components[c.id].label, text: t.components[c.id].description, to: `/components/${c.id}`, icon: 'Component' })),
      ...flatten(buildNavigation(t)).filter((i) => !/^\/components\/./.test(i.path)).map((i) => entry({ kind: 'page', title: i.label, detail: i.group, to: i.path, icon: 'File' })),
      ...patterns.map((p) => entry({ kind: 'pattern', title: t.patternDocs[p.id].name, detail: t.nav.patterns[p.group], to: `/patterns/${p.group}?board=${p.id}`, icon: 'Workflow' })),
      ...tokens.map((k) => entry({ kind: 'token', title: k.name, detail: k.value.light, to: tokenPage[k.category], state: { token: k.name } })),
      ...icons.map((i) => entry({ kind: 'icon', title: i.name, detail: t.icons.categories[i.category], text: iconKeywords[i.name], to: '/icons', state: { icon: i.name }, icon: i.name })),
    ];
  }, [t]);

  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const score = (e: Entry) => { const title = e.title.toLowerCase(); return title === words.join(' ') ? 0 : title.startsWith(words[0]) ? 1 : title.includes(words[0]) ? 2 : 3; };
    if (!words.length) return index.filter((e) => e.kind === 'component').slice(0, 6).concat(index.filter((e) => e.kind === 'page').slice(0, 6));
    return kinds.flatMap((k) => index.filter((e) => e.kind === k && words.every((w) => e.text.includes(w))).sort((a, b) => score(a) - score(b)).slice(0, limits[k]));
  }, [index, query]);

  useEffect(() => { list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' }); }, [active]);

  const open = (e?: Entry) => { if (!e) return; onClose(); navigate(e.to, { state: e.state }); };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (results.length) setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length); }
    if (e.key === 'Enter') { e.preventDefault(); open(results[active]); }
    if (e.key === 'Tab') e.preventDefault();
  };
  return (
    <div className="x-scrim" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="x-palette" role="dialog" aria-modal="true" aria-label={t.search.title} onKeyDown={onKeyDown}>
        <label className="x-palette-input"><Icon name="Search" size={18} />
          <input autoFocus role="combobox" aria-expanded="true" aria-controls="search-results" aria-activedescendant={results[active] ? `result-${active}` : undefined} value={query} placeholder={t.search.placeholder} aria-label={t.search.title} onChange={(e) => { setQuery(e.target.value); setActive(0); }} />
          <button type="button" className="x-icon-button" aria-label={t.common.close} onClick={onClose}><Icon name="X" /></button>
        </label>
        <div className="x-palette-list" ref={list} id="search-results" role="listbox" aria-label={t.search.title}>
          {results.map((e, i) => (
            <div key={`${e.kind}-${e.title}-${e.to}`} role="presentation">
              {(i === 0 || results[i - 1].kind !== e.kind) && <h3>{t.search.groups[e.kind]}</h3>}
              <button type="button" tabIndex={-1} role="option" id={`result-${i}`} aria-selected={i === active} onPointerMove={() => setActive(i)} onClick={() => open(e)}>
                {e.state?.token ? <TokenGlyph name={e.state.token} /> : <Icon name={e.icon!} size={16} />}<span>{e.title}</span><small>{e.detail}</small>
              </button>
            </div>
          ))}
          {!results.length && <p className="x-note">{fmt(t.search.empty, { q: query })}</p>}
        </div>
        <footer><span><kbd>↑</kbd><kbd>↓</kbd>{t.search.hint}</span><span><kbd>↵</kbd>{t.search.select}</span><span><kbd>esc</kbd>{t.search.close}</span></footer>
      </div>
    </div>
  );
}
