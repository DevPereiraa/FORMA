import { Icon } from '@/components-library/ui';
import { useT, type InspectorTab } from '@/contexts/PreferencesContext';
import { iconKeywords, icons, type IconName } from '@/design-system/icons';
import { Bullets, CodeBlock, Group, Row, Rows, TokenRow } from './parts';

export function IconPanel({ name, tab }: { name: IconName; tab: InspectorTab }) {
  const t = useT();
  const category = icons.find((i) => i.name === name)!.category;
  if (tab === 'code') return <div className="x-stack"><CodeBlock language="tsx" title="FORMA" code={`import { Icon } from '@/components-library/ui';\n\n<Icon name="${name}" size={16} />`} /><CodeBlock language="tsx" title="Lucide React" code={`import { ${name} } from 'lucide-react';\n\n<${name} size={16} strokeWidth={1.75} />`} /></div>;
  if (tab === 'tokens') return <Group title={t.inspector.tokenGroups.size}><TokenRow name="size.icon.small" /><TokenRow name="size.icon.medium" /><TokenRow name="size.icon.large" /></Group>;
  if (tab === 'usage') return <><p className="x-lead">{t.icons.usage}</p><Group title={t.inspector.accessibility}><Bullets items={t.components['icon-button'].a11y} /></Group></>;
  return (
    <>
      <div className="x-token-preview" data-kind="icon"><Icon name={name} size={72} strokeWidth={1.25} /></div>
      <Group title={t.nav.icons}><Rows><Row label={t.common.name} value={name} copy /><Row label={t.common.category} value={t.icons.categories[category]} mono={false} /><Row label={t.inspector.strokeWidth} value="1.75" /><Row label="Grid" value="24 × 24" /><Row label={t.inspector.keywords} value={iconKeywords[name]} /></Rows></Group>
      <Group title={t.inspector.sizes}><div className="x-icon-sizes">{[14, 16, 20, 24, 32].map((s) => <span key={s}><Icon name={name} size={s} /><small>{s}</small></span>)}</div></Group>
    </>
  );
}
