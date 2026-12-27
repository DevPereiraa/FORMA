import type { IconName } from '@/design-system/icons';
import { components } from '@/design-system/components/registry';
import { componentCategories, type ComponentStatus } from '@/types/component';
import type { Dictionary } from '@/locales';

export interface NavItem { path: string; label: string; status?: ComponentStatus; keywords?: string }
export interface NavGroup { id: string; label: string; icon: IconName; items: NavItem[]; subgroups?: { id: string; label: string; items: NavItem[] }[] }

const from = (base: string, labels: Record<string, string>): NavItem[] => Object.entries(labels).map(([id, label]) => ({ path: `${base}/${id}`, label }));

/** The complete site map in the current language. Drives the sidebar, search and page neighbors. */
export function buildNavigation(t: Dictionary): NavGroup[] {
  const groups = t.nav.groups;
  return [
    { id: 'general', label: groups.general, icon: 'Compass', items: [{ path: '/overview', label: t.nav.overview }] },
    { id: 'foundations', label: groups.foundations, icon: 'Ruler', items: from('/foundations', t.nav.foundations) },
    {
      id: 'components', label: groups.components, icon: 'Component', items: [{ path: '/components', label: t.nav.componentIndex }],
      subgroups: componentCategories.map((category) => ({
        id: `components-${category}`, label: t.categories[category],
        items: components.filter((c) => c.category === category).map((c) => ({ path: `/components/${c.id}`, label: t.components[c.id].label, status: c.status, keywords: c.name })),
      })),
    },
    { id: 'assets', label: groups.assets, icon: 'Sparkles', items: [{ path: '/icons', label: t.nav.icons }] },
    { id: 'patterns', label: groups.patterns, icon: 'Workflow', items: from('/patterns', t.nav.patterns) },
    { id: 'templates', label: groups.templates, icon: 'LayoutDashboard', items: [{ path: '/templates', label: t.nav.templateIndex }, ...from('/templates', t.nav.templates)] },
    { id: 'applications', label: groups.applications, icon: 'AppWindow', items: from('/applications', t.nav.applications).map((i) => ({ ...i, status: 'new' as const })) },
    { id: 'documentation', label: groups.documentation, icon: 'BookOpen', items: from('/docs', t.nav.documentation) },
    { id: 'system', label: groups.system, icon: 'History', items: [{ path: '/changelog', label: t.nav.changelog, status: 'updated' }] },
  ];
}

export const flatten = (nav: NavGroup[]) => nav.flatMap((g) => [...g.items, ...(g.subgroups?.flatMap((s) => s.items) ?? [])].map((item) => ({ ...item, group: g.label, groupId: g.id })));
