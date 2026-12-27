import { useMemo, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@/components-library/ui';
import { buildNavigation, flatten } from '@/components/navigation/structure';
import { useT } from '@/contexts/PreferencesContext';
import type { ComponentStatus } from '@/types/component';

export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return <header className="x-page-head"><small>{eyebrow}</small><h1>{title}</h1><p>{description}</p>{children}</header>;
}

export function Section({ id, title, note, action, children }: { id?: string; title: string; note?: string; action?: ReactNode; children: ReactNode }) {
  return <section id={id} className="x-section"><div className="x-section-head"><h2>{title}</h2>{action}</div>{note && <p className="x-section-note">{note}</p>}{children}</section>;
}

export function StatusPill({ status }: { status: ComponentStatus }) {
  return <span className="x-pill" data-status={status}>{useT().status[status]}</span>;
}

/** Links to the previous and next page of the same group. */
export function PageNeighbors() {
  const t = useT();
  const { pathname } = useLocation();
  const { previous, next } = useMemo(() => {
    const all = flatten(buildNavigation(t));
    const group = all.filter((i) => i.groupId === all.find((x) => x.path === pathname)?.groupId);
    const at = group.findIndex((i) => i.path === pathname);
    return { previous: group[at - 1], next: group[at + 1] };
  }, [t, pathname]);
  return (
    <nav className="x-neighbors" aria-label={`${t.common.previous} / ${t.common.next}`}>
      {previous ? <Link to={previous.path}><small><Icon name="ArrowLeft" size={12} />{t.common.previous}</small>{previous.label}</Link> : <span />}
      {next && <Link to={next.path} data-next><small>{t.common.next}<Icon name="ArrowRight" size={12} /></small>{next.label}</Link>}
    </nav>
  );
}
