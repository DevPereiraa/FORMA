import { Link } from 'react-router-dom';
import { DocsPage, ScaledFrame } from '@/components/canvas/DocsView';
import { useSection } from '@/components/canvas/Workspace';
import { PageHeader } from '@/components/layout/PageParts';
import { useT } from '@/contexts/PreferencesContext';
import { templateIds } from '@/design-system/patterns';
import { templateViews } from './views';

/** Thumbnails are the templates themselves, scaled and inert. */
export default function TemplateGallery() {
  const t = useT();
  useSection({ title: t.templates.title, group: t.nav.groups.templates, description: t.templates.intro, facts: [[t.templates.title, String(templateIds.length)]] });
  return (
    <DocsPage wide>
      <PageHeader eyebrow={t.nav.groups.templates} title={t.templates.title} description={t.templates.intro} />
      <div className="g-grid">
        {templateIds.map((id) => {
          const { View } = templateViews[id];
          return <article key={id} className="g-item"><ScaledFrame width={1440} height={900} inert><div className="l-screen"><View /></div></ScaledFrame><h2><Link to={`/templates/${id}`}>{t.nav.templates[id]}</Link></h2><p>{t.templateDocs[id]}</p></article>;
        })}
      </div>
    </DocsPage>
  );
}
