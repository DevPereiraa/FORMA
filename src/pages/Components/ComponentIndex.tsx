import { useState, type CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import { previews } from '@/components-library/previews';
import { Icon } from '@/components-library/ui';
import { DocsPage } from '@/components/canvas/DocsView';
import { useSection } from '@/components/canvas/Workspace';
import { PageHeader, StatusPill } from '@/components/layout/PageParts';
import { useT } from '@/contexts/PreferencesContext';
import { components, initialProps } from '@/design-system/components/registry';
import { componentCategories, type ComponentCategory, type ComponentMeta } from '@/types/component';
import { fmt } from '@/utils/format';

export function ComponentCard({ meta }: { meta: ComponentMeta }) {
  const t = useT();
  const navigate = useNavigate();
  const props = initialProps(meta.id);
  const overlay = meta.category === 'overlays' || ['select', 'dropdown-menu', 'date-picker', 'tooltip'].includes(meta.id);
  if ('state' in props && overlay && meta.id !== 'tooltip') props.state = 'default';
  const width = Math.min(meta.cell.width, 620);
  return (
    <a href={`/components/${meta.id}`} className="x-card-link" onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); navigate(`/components/${meta.id}`); }}>
      <span className="x-card-stage" aria-hidden="true" inert><span style={{ width, '--shrink': Math.min(1, 232 / width) } as CSSProperties}>{previews[meta.id](props)}</span></span>
      <span className="x-card-text"><strong>{t.components[meta.id].label}</strong><code>{meta.name}</code></span>
      {(meta.status === 'new' || meta.status === 'updated') && <StatusPill status={meta.status} />}
    </a>
  );
}

export default function ComponentIndex() {
  const t = useT();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ComponentCategory | 'all'>('all');
  const q = query.trim().toLowerCase();
  const list = components.filter((c) => (category === 'all' || c.category === category) && `${c.name} ${t.components[c.id].label}`.toLowerCase().includes(q));
  useSection({ title: t.component.indexTitle, group: t.nav.groups.components, description: t.component.indexIntro, facts: [[t.overview.stats.components, String(components.length)]] });
  return (
    <DocsPage wide>
      <PageHeader eyebrow={t.nav.groups.components} title={t.component.indexTitle} description={t.component.indexIntro} />
      <div className="x-filterbar">
        <label className="x-field"><Icon name="Search" size={14} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.component.filterLabel} aria-label={t.component.filterLabel} /></label>
        <div className="x-chips" role="group" aria-label={t.common.category}>{(['all', ...componentCategories] as const).map((c) => <button key={c} type="button" className="x-chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c === 'all' ? t.common.all : t.categories[c]}</button>)}</div>
        <span className="x-count" role="status">{fmt(t.component.count, { n: list.length })}</span>
      </div>
      {componentCategories.map((c) => { const items = list.filter((x) => x.category === c); return items.length > 0 && <section key={c} className="x-section"><h2>{t.categories[c]}</h2><div className="x-cards">{items.map((m) => <ComponentCard key={m.id} meta={m} />)}</div></section>; })}
      {!list.length && <p className="x-note">{t.component.noMatch}</p>}
    </DocsPage>
  );
}
