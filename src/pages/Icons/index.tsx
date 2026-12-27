import { useState, type CSSProperties } from 'react';
import { Icon } from '@/components-library/ui';
import { DocsPage } from '@/components/canvas/DocsView';
import { useSection } from '@/components/canvas/Workspace';
import { PageHeader } from '@/components/layout/PageParts';
import { useCopy } from '@/contexts/FeedbackContext';
import { useT } from '@/contexts/PreferencesContext';
import { useStage } from '@/contexts/StageContext';
import { iconCategories, iconKeywords, icons, type IconCategory } from '@/design-system/icons';
import { fmt } from '@/utils/format';

const sizes = [16, 20, 24, 32];
const strokes = [1.25, 1.5, 1.75, 2];

export default function Icons() {
  const t = useT();
  const copy = useCopy();
  const { selection } = useStage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<IconCategory | 'all'>('all');
  const [size, setSize] = useState(24);
  const [stroke, setStroke] = useState(1.75);
  const q = query.trim().toLowerCase().replace(/\s+/g, '');
  const list = icons.filter((i) => (category === 'all' || i.category === category) && `${i.name} ${iconKeywords[i.name] ?? ''} ${t.icons.categories[i.category]}`.toLowerCase().replace(/\s+/g, '').includes(q));
  const selected = selection?.kind === 'icon' ? selection.name : null;
  useSection({ title: t.icons.title, group: t.nav.groups.assets, description: t.icons.intro, facts: [[t.icons.title, String(icons.length)]], usage: [{ title: t.inspector.recommended, items: [t.icons.usage] }] });

  return (
    <DocsPage wide>
      <PageHeader eyebrow={t.nav.groups.assets} title={t.icons.title} description={t.icons.intro} />
      <div className="x-filterbar i-bar">
        <label className="x-field"><Icon name="Search" size={14} /><input value={query} placeholder={t.icons.searchPlaceholder} aria-label={t.icons.search} onChange={(e) => setQuery(e.target.value)} />{query && <button type="button" aria-label={t.common.clear} onClick={() => setQuery('')}><Icon name="X" size={13} /></button>}</label>
        <div className="i-option"><span>{t.icons.size}</span><div className="x-segment" role="group" aria-label={t.icons.size}>{sizes.map((s) => <button key={s} type="button" className="x-segment-text" aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>)}</div></div>
        <div className="i-option"><span>{t.icons.stroke}</span><div className="x-segment" role="group" aria-label={t.icons.stroke}>{strokes.map((s) => <button key={s} type="button" className="x-segment-text" aria-pressed={stroke === s} onClick={() => setStroke(s)}>{s}</button>)}</div></div>
        <span className="x-count" role="status">{fmt(t.icons.count, { n: list.length })}</span>
        <div className="x-chips" role="group" aria-label={t.icons.categoryLabel}>{(['all', ...iconCategories] as const).map((c) => <button key={c} type="button" className="x-chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c === 'all' ? t.common.all : t.icons.categories[c]}</button>)}</div>
      </div>
      {iconCategories.map((c) => {
        const items = list.filter((i) => i.category === c);
        return items.length > 0 && (
          <section key={c} className="x-section i-section">
            <h2>{t.icons.categories[c]}</h2>
            <div className="i-grid" data-inspectable style={{ '--icon-stroke': stroke } as CSSProperties}>
              {items.map(({ name }) => (
                <div key={name} className="i-cell" data-selected={selected === name || undefined}>
                  <button type="button" data-icon={name} aria-pressed={selected === name}><span><Icon name={name} size={size} strokeWidth={stroke} /></span><small>{name}</small></button>
                  <div className="i-copy">
                    <button type="button" aria-label={`${t.icons.copyName}: ${name}`} title={t.icons.copyName} onClick={(e) => { e.stopPropagation(); copy(name); }}><Icon name="Copy" size={13} /></button>
                    <button type="button" aria-label={`${t.icons.copyCode}: ${name}`} title={t.icons.copyCode} onClick={(e) => { e.stopPropagation(); copy(`<Icon name="${name}" size={${size}} />`, name); }}><Icon name="Code" size={13} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
      {!list.length && <p className="x-note i-empty">{fmt(t.icons.empty, { q: query })}</p>}
    </DocsPage>
  );
}
