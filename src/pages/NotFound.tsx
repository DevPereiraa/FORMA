import { Link } from 'react-router-dom';
import { DocsPage } from '@/components/canvas/DocsView';
import { useSection } from '@/components/canvas/Workspace';
import { useT } from '@/contexts/PreferencesContext';

export default function NotFound() {
  const t = useT().notFound;
  useSection({ title: '404', group: 'FORMA', description: t.text });
  return <DocsPage><div className="x-notfound"><small>404</small><h1>{t.title}</h1><p>{t.text}</p><Link className="x-button" data-primary to="/overview">{t.action}</Link></div></DocsPage>;
}
