import { useParams } from 'react-router-dom';
import { Bullets } from '@/components/inspector/parts';
import { DocsPage } from '@/components/canvas/DocsView';
import { useSection } from '@/components/canvas/Workspace';
import { PageHeader, PageNeighbors, Section } from '@/components/layout/PageParts';
import { useT } from '@/contexts/PreferencesContext';
import type { DocBlock, DocPage } from '@/locales/en/documentation';
import NotFound from '../NotFound';

function Block({ block }: { block: DocBlock }) {
  const labels = useT().docLabels;
  if (block.kind === 'p') return <p className="d-text">{block.text}</p>;
  if (block.kind === 'ul') return <Bullets items={block.items} />;
  if (block.kind === 'table') return <div className="x-table-wrap"><table className="x-table"><thead><tr>{block.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{block.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{/^(<|(color|spacing|radius|typography|size|motion|shadow|breakpoint|button)[.\s])/.test(c) ? <code>{c}</code> : c}</td>)}</tr>)}</tbody></table></div>;
  return <div className="x-guides"><div><h3>{labels.do}</h3><Bullets kind="yes" items={block.yes} /></div><div><h3>{labels.dont}</h3><Bullets kind="no" items={block.no} /></div></div>;
}

export default function Documentation() {
  const { id = '' } = useParams();
  const page = (useT().documentation as Record<string, DocPage>)[id];
  return page ? <Page key={id} id={id} page={page} /> : <NotFound />;
}

function Page({ id, page }: { id: string; page: DocPage }) {
  const t = useT();
  const title = (t.nav.documentation as Record<string, string>)[id];
  useSection({ title, group: t.nav.groups.documentation, description: page.lead, facts: page.sections.map((s, i) => [String(i + 1), s.title]) });
  return (
    <DocsPage>
      <PageHeader eyebrow={t.nav.groups.documentation} title={title} description={page.lead} />
      {page.sections.length > 2 && <nav className="d-toc" aria-label={t.common.onThisPage}><strong>{t.common.onThisPage}</strong>{page.sections.map((s, i) => <a key={s.title} href={`#s${i + 1}`} onClick={(e) => { e.preventDefault(); document.getElementById(`s${i + 1}`)?.scrollIntoView({ behavior: 'smooth' }); }}>{s.title}</a>)}</nav>}
      {page.sections.map((s, i) => <Section key={s.title} id={`s${i + 1}`} title={s.title}><div className="d-blocks">{s.blocks.map((b, n) => <Block key={n} block={b} />)}</div></Section>)}
      <PageNeighbors />
    </DocsPage>
  );
}
