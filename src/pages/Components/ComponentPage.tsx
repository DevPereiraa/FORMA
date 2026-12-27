import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { previews } from '@/components-library/previews';
import { Icon } from '@/components-library/ui';
import { Workspace } from '@/components/canvas/Workspace';
import type { BoardDef } from '@/components/canvas/types';
import { PageHeader, PageNeighbors, Section, StatusPill } from '@/components/layout/PageParts';
import { Controls, type PreviewValues } from '@/components/preview/Controls';
import { Specimens } from '@/components/preview/Specimens';
import { useFormat, useT } from '@/contexts/PreferencesContext';
import { componentRegistry, initialProps, isComponentId } from '@/design-system/components/registry';
import { usageCount } from '@/design-system/specifications/usage';
import { useViewMode } from '@/hooks/useViewMode';
import type { ComponentMeta } from '@/types/component';
import { fmt } from '@/utils/format';
import NotFound from '../NotFound';
import { ComponentReference } from './ComponentReference';

export default function ComponentPage() {
  const { id = '' } = useParams();
  return isComponentId(id) ? <Page key={id} meta={componentRegistry[id]} /> : <NotFound />;
}

function Page({ meta }: { meta: ComponentMeta }) {
  const t = useT();
  const format = useFormat();
  const { view } = useViewMode();
  const doc = t.components[meta.id];
  const [values, setValues] = useState<PreviewValues>(() => initialProps(meta.id));
  const [resets, setResets] = useState(0);
  const reset = () => { setValues(initialProps(meta.id)); setResets(resets + 1); };

  const width = Math.max(480, meta.cell.width + 160);
  const boards = useMemo<BoardDef[]>(() => [
    { id: 'preview', title: t.component.preview, width, docs: 'hidden', content: <div className="x-live" key={resets}><div style={{ width: meta.cell.width }}>{previews[meta.id](values)}</div></div> },
    ...meta.axes.map((axis): BoardDef => {
      const count = meta.props.find((p) => p.name === axis)!.options!.length;
      const cols = Math.min(meta.cell.cols, count);
      return { id: axis, title: t.component.axis[axis] ?? axis, width: cols * meta.cell.width + (cols - 1) * 32 + 64, content: <Specimens meta={meta} axis={axis} /> };
    }),
  ], [meta, resets, t, values, width]);

  const controls = <Controls meta={meta} values={values} onChange={setValues} onReset={reset} floating={view === 'canvas'} />;
  return (
    <>
      <Workspace
        info={{ title: meta.name, group: t.categories[meta.category], description: doc.description, component: meta.id }}
        boards={boards}
        worldWidth={Math.max(1500, ...boards.map((b) => (b.width as number)))}
        header={(
          <>
            <PageHeader eyebrow={t.categories[meta.category]} title={doc.label} description={doc.description}>
              <dl className="x-meta">
                <div><dt>{t.inspector.component}</dt><dd><code>{meta.name}</code></dd></div><div><dt>{t.common.status}</dt><dd><StatusPill status={meta.status} /></dd></div>
                <div><dt>{t.common.version}</dt><dd>{meta.version}</dd></div><div><dt>{t.common.updated}</dt><dd>{format.date(meta.updated)}</dd></div><div><dt>{t.common.usedIn}</dt><dd>{fmt(t.overview.uses, { n: usageCount[meta.id] })}</dd></div>
              </dl>
            </PageHeader>
            <Section title={t.component.preview}><div className="x-preview"><div className="x-live" data-live-preview data-inspectable key={resets}><div style={{ width: '100%', maxWidth: meta.cell.width }}>{previews[meta.id](values)}</div></div>{controls}</div></Section>
          </>
        )}
      >
        <ComponentReference meta={meta} values={values} />
        <Section title={t.common.related}><div className="x-related">{meta.related.map((r) => <Link key={r} to={`/components/${r}`}><strong>{componentRegistry[r].name}</strong><span>{t.components[r].description}</span><Icon name="ArrowRight" size={14} /></Link>)}</div></Section>
        <PageNeighbors />
      </Workspace>
      {view === 'canvas' && controls}
    </>
  );
}
