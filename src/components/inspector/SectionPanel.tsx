import { useMemo } from 'react';
import { usePreferences, useT, type InspectorTab } from '@/contexts/PreferencesContext';
import { useStage } from '@/contexts/StageContext';
import { componentRegistry } from '@/design-system/components/registry';
import { getToken, type TokenCategory, type TokenName } from '@/design-system/tokens';
import { readProps, tokenUses } from '@/design-system/specifications';
import type { ComponentId } from '@/design-system/variants';
import { useElementVersion } from '@/hooks/useElement';
import { fmt } from '@/utils/format';
import { Bullets, CodeBlock, Group, Row, Rows, TokenRow } from './parts';

/** Components rendered inside an element, counted from the DOM. */
export function scanComponents(root: HTMLElement | null) {
  const found = new Map<ComponentId, HTMLElement[]>();
  root?.querySelectorAll<HTMLElement>('[data-forma]').forEach((el) => {
    const id = el.dataset.forma as ComponentId;
    found.set(id, [...(found.get(id) ?? []), el]);
  });
  return [...found].sort((a, b) => b[1].length - a[1].length);
}

/** Shown while nothing is selected: what this section is and what it is made of. */
export function SectionPanel({ tab }: { tab: InspectorTab }) {
  const t = useT();
  const { theme } = usePreferences();
  const { section, scope, select, canvas } = useStage();
  const version = useElementVersion(scope, { deep: true });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const found = useMemo(() => scanComponents(scope), [scope, version]);
  const tokens = useMemo(() => {
    const all = new Set<TokenName>();
    found.forEach(([id, els]) => els.slice(0, 12).forEach((el) => tokenUses(id, readProps(el), theme).forEach((u) => all.add(u.token))));
    scope?.querySelectorAll<HTMLElement>('[data-token]').forEach((el) => all.add(el.dataset.token as TokenName));
    return [...all].sort();
  }, [found, scope, theme]);
  if (!section) return null;

  const pick = (id: ComponentId, el: HTMLElement) => { select({ kind: 'component', id, el }); if (canvas.current) canvas.current.reveal(el); else el.scrollIntoView({ block: 'center' }); };

  if (tab === 'tokens') {
    const categories = [...new Set(tokens.map((n) => getToken(n)!.category))] as TokenCategory[];
    return tokens.length ? categories.map((c) => <Group key={c} title={t.inspector.tokenGroups[c]}>{tokens.filter((n) => getToken(n)!.category === c).map((n) => <TokenRow key={n} name={n} />)}</Group>) : <p className="x-note">{t.inspector.nothingHint}</p>;
  }
  if (tab === 'code') {
    const names = found.map(([id]) => componentRegistry[id].name).sort();
    return names.length ? <CodeBlock language="tsx" title="TSX" code={`import {\n${names.map((n) => `  ${n},`).join('\n')}\n} from '@/components-library/ui';`} /> : <CodeBlock language="css" title="CSS" code={`@import '@/components-library/styles/index.css';`} />;
  }
  if (tab === 'specs') {
    const boards = [...(scope?.querySelectorAll<HTMLElement>('[data-board]') ?? [])];
    return <Group title={boards.length ? t.canvas.boards : t.inspector.dimensions}><Rows>{boards.length ? boards.map((b) => <Row key={b.dataset.board} label={b.getAttribute('aria-label') ?? ''} value={`${b.offsetWidth} × ${b.offsetHeight}`} />) : <Row label={t.inspector.width} value={`${scope?.clientWidth ?? 0}px`} />}</Rows></Group>;
  }
  if (tab === 'usage') return <><p className="x-lead">{section.description}</p>{section.usage?.map((u) => <Group key={u.title} title={u.title}><Bullets items={u.items} /></Group>)}</>;
  return (
    <>
      <div className="x-empty-hint"><strong>{t.inspector.nothing}</strong><span>{t.inspector.nothingHint}</span></div>
      <Group title={t.inspector.section}>
        <p className="x-lead">{section.description}</p>
        <Rows><Row label={t.common.category} value={section.group} mono={false} />{section.facts?.map(([l, v]) => <Row key={l} label={l} value={v} mono={false} />)}</Rows>
      </Group>
      {found.length > 0 && (
        <Group title={t.inspector.onArtboards}>
          <p className="x-note">{t.inspector.onArtboardsHint}</p>
          <ul className="x-layers">{found.map(([id, els]) => <li key={id}><button type="button" onClick={() => pick(id, els[0])}><span>{componentRegistry[id].name}</span><small aria-label={fmt(t.inspector.instances, { n: els.length })}>{els.length}</small></button></li>)}</ul>
        </Group>
      )}
    </>
  );
}
