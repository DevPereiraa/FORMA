import { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Icon } from '@/components-library/ui';
import { XTooltip } from '@/components/layout/XTooltip';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { fmt } from '@/utils/format';
import { buildNavigation, type NavItem } from './structure';

const matches = (item: NavItem, q: string) => `${item.label} ${item.keywords ?? ''}`.toLowerCase().includes(q);

function Items({ items }: { items: NavItem[] }) {
  const t = useT();
  return (
    <ul>
      {items.map((item) => {
        const mark = item.status === 'new' ? t.navUi.isNew : item.status === 'updated' ? t.navUi.isUpdated : null;
        return (
          <li key={item.path}>
            <NavLink to={item.path} end className="x-nav-item">
              <span>{item.label}</span>
              {mark && <i className="x-nav-dot" data-status={item.status} title={mark} role="img" aria-label={mark} />}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}

export function Sidebar() {
  const t = useT();
  const { pathname } = useLocation();
  const { prefs, update } = usePreferences();
  const [query, setQuery] = useState('');
  const nav = useMemo(() => buildNavigation(t), [t]);
  const q = query.trim().toLowerCase();

  // Opening a page expands the groups that contain it.
  useEffect(() => {
    const group = nav.find((g) => g.items.some((i) => i.path === pathname) || g.subgroups?.some((s) => s.items.some((i) => i.path === pathname)));
    const sub = group?.subgroups?.find((s) => s.items.some((i) => i.path === pathname));
    const ids = [group?.id, sub?.id].filter((id): id is string => Boolean(id));
    update((p) => (ids.every((id) => p.navGroups[id]) ? {} : { navGroups: { ...p.navGroups, ...Object.fromEntries(ids.map((id) => [id, true])) } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  useEffect(() => { document.querySelector('.x-nav-item.active')?.scrollIntoView({ block: 'nearest' }); }, [pathname]);

  const isOpen = (id: string) => Boolean(prefs.navGroups[id]);
  const toggle = (id: string) => update((p) => ({ navGroups: { ...p.navGroups, [id]: !p.navGroups[id] } }));
  const allIds = nav.flatMap((g) => [g.id, ...(g.subgroups?.map((s) => s.id) ?? [])]);
  const anyOpen = allIds.some(isOpen);

  const results = q ? nav.map((g) => ({ ...g, items: [...g.items, ...(g.subgroups?.flatMap((s) => s.items) ?? [])].filter((i) => matches(i, q)) })).filter((g) => g.items.length) : null;

  return (
    <div className="x-sidebar">
      <div className="x-nav-tools">
        <label className="x-field"><Icon name="Search" size={14} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.navUi.filter} aria-label={t.navUi.filter} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }} />
          {query && <button type="button" aria-label={t.common.clear} onClick={() => setQuery('')}><Icon name="X" size={13} /></button>}</label>
        <XTooltip side="bottom" label={anyOpen ? t.navUi.collapseAll : t.navUi.expandAll}>
          <button type="button" className="x-icon-button" aria-label={anyOpen ? t.navUi.collapseAll : t.navUi.expandAll} onClick={() => update({ navGroups: Object.fromEntries(allIds.map((id) => [id, !anyOpen])) })}><Icon name="ChevronsUpDown" size={15} /></button>
        </XTooltip>
      </div>
      <nav className="x-nav" aria-label={t.navUi.label}>
        {results ? (
          results.length ? results.map((g) => <section key={g.id} className="x-nav-group"><h2 className="x-nav-heading">{g.label}</h2><Items items={g.items} /></section>) : <p className="x-note">{fmt(t.navUi.noMatch, { q: query })}</p>
        ) : nav.map((g) => (
          <section key={g.id} className="x-nav-group">
            <button type="button" className="x-nav-toggle" aria-expanded={isOpen(g.id)} onClick={() => toggle(g.id)}><Icon name={g.icon} size={15} /><span>{g.label}</span><Icon name="ChevronRight" size={13} className="x-nav-chevron" /></button>
            {isOpen(g.id) && (
              <div className="x-nav-children">
                <Items items={g.items} />
                {g.subgroups?.map((s) => (
                  <div key={s.id} className="x-nav-sub">
                    <button type="button" className="x-nav-toggle" aria-expanded={isOpen(s.id)} onClick={() => toggle(s.id)}><span>{s.label}</span><small>{s.items.length}</small><Icon name="ChevronRight" size={12} className="x-nav-chevron" /></button>
                    {isOpen(s.id) && <Items items={s.items} />}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </nav>
    </div>
  );
}

/** Collapsed navigation: one icon per group, named by a tooltip. */
export function NavRail() {
  const t = useT();
  const { pathname } = useLocation();
  const { update } = usePreferences();
  const nav = useMemo(() => buildNavigation(t), [t]);
  return (
    <nav className="x-rail" aria-label={t.navUi.label}>
      {nav.map((g) => {
        const active = [...g.items, ...(g.subgroups?.flatMap((s) => s.items) ?? [])].some((i) => i.path === pathname);
        return (
          <XTooltip key={g.id} label={g.label} side="right">
            <button type="button" className="x-tool" aria-label={g.label} aria-current={active || undefined} onClick={() => update((p) => ({ navOpen: true, navGroups: { ...p.navGroups, [g.id]: true } }))}><Icon name={g.icon} size={17} /></button>
          </XTooltip>
        );
      })}
    </nav>
  );
}
