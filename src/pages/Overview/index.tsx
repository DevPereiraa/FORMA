import { Link } from 'react-router-dom';
import { Icon } from '@/components-library/ui';
import { DocsPage } from '@/components/canvas/DocsView';
import { useSection } from '@/components/canvas/Workspace';
import { Logo, LogoMark } from '@/components/layout/Logo';
import { Section, StatusPill } from '@/components/layout/PageParts';
import { useFormat, useT } from '@/contexts/PreferencesContext';
import { currentRelease } from '@/design-system/changelog';
import { components, componentRegistry } from '@/design-system/components/registry';
import { icons, type IconName } from '@/design-system/icons';
import { applicationIds, patterns } from '@/design-system/patterns';
import { mostUsed, usageCount } from '@/design-system/specifications/usage';
import { tokens } from '@/design-system/tokens';
import { fmt } from '@/utils/format';
import { ReleaseItems } from '../Changelog/ReleaseItems';
import { ApplicationThumb } from '../Applications/ApplicationThumb';
import { Architecture } from './Architecture';

const quick: { id: 'foundations' | 'components' | 'icons' | 'patterns' | 'templates' | 'applications'; to: string; icon: IconName }[] = [
  { id: 'foundations', to: '/foundations/colors', icon: 'Ruler' }, { id: 'components', to: '/components', icon: 'Component' }, { id: 'icons', to: '/icons', icon: 'Sparkles' },
  { id: 'patterns', to: '/patterns/forms', icon: 'Workflow' }, { id: 'templates', to: '/templates', icon: 'LayoutDashboard' }, { id: 'applications', to: '/applications/analytics', icon: 'AppWindow' },
];

export default function Overview() {
  const t = useT();
  const format = useFormat();
  const o = t.overview;
  const stats = [[o.stats.components, components.length, '/components'], [o.stats.tokens, tokens.length, '/foundations/colors'], [o.stats.icons, icons.length, '/icons'], [o.stats.patterns, patterns.length, '/patterns/forms']] as const;
  useSection({ title: 'FORMA', group: t.nav.groups.general, description: o.description, facts: [[t.common.version, currentRelease.version], ...stats.map(([l, n]): [string, string] => [l, String(n)])] });
  const recent = [...components].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 6);
  const top = usageCount[mostUsed[0].id];

  return (
    <DocsPage wide>
      <header className="o-hero">
        <div className="o-hero-text">
          <div className="o-hero-brand"><Logo size={20} /><span>{t.appTagline}</span></div>
          <h1>{o.lead}</h1>
          <p>{o.description}</p>
          <div className="o-actions"><Link className="x-button" data-primary to="/components">{o.explore}</Link><Link className="x-button" to="/applications/checkout">{o.openApp}</Link></div>
          <small>{t.common.version} {currentRelease.version}. {fmt(o.lastUpdate, { d: format.date(currentRelease.date) })}</small>
        </div>
        <div className="o-hero-mark" aria-hidden="true"><LogoMark size={260} /></div>
      </header>
      <dl className="o-stats">{stats.map(([label, n, to]) => <div key={label}><dt>{label}</dt><dd><Link to={to}>{format.number(n)}</Link></dd></div>)}</dl>

      <Section title={o.quick}>
        <div className="o-quick">{quick.map((q) => <Link key={q.id} to={q.to}><Icon name={q.icon} size={18} /><strong>{q.id === 'icons' ? t.nav.icons : t.nav.groups[q.id]}</strong><span>{o.quickItems[q.id]}</span></Link>)}</div>
      </Section>
      <Section title={o.architecture} note={o.architectureText}><Architecture /></Section>
      <Section title={o.products}>
        <div className="o-products">{applicationIds.map((id) => <Link key={id} to={`/applications/${id}`}><ApplicationThumb id={id} /><strong>{t.nav.applications[id]}</strong><span>{t.applicationDocs[id].description}</span></Link>)}</div>
      </Section>
      <div className="o-columns">
        <Section title={o.recent}>
          <ul className="o-list">{recent.map((c) => <li key={c.id}><Link to={`/components/${c.id}`}><span>{t.components[c.id].label}</span><StatusPill status={c.status} /><time dateTime={c.updated}>{format.shortDate(c.updated)}</time></Link></li>)}</ul>
        </Section>
        <Section title={o.mostUsed} note={o.mostUsedHint}>
          <ul className="o-list">{mostUsed.slice(0, 6).map((c) => <li key={c.id}><Link to={`/components/${c.id}`}><span>{componentRegistry[c.id].name}</span><i className="o-bar" aria-hidden="true"><b style={{ width: `${(usageCount[c.id] / top) * 100}%` }} /></i><small>{fmt(o.uses, { n: usageCount[c.id] })}</small></Link></li>)}</ul>
        </Section>
      </div>
      <div className="o-columns">
        <Section title={o.latest} action={<Link to="/changelog">{o.seeChangelog}<Icon name="ArrowRight" size={14} /></Link>}><ReleaseItems version={currentRelease.version} /></Section>
        <Section title={o.introduction}><p className="o-intro">{o.introText}</p><Link className="x-button" to="/docs/introduction">{o.readIntro}</Link></Section>
      </div>
    </DocsPage>
  );
}
