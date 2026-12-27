import { useEffect, useState } from 'react';
import { CodeTab } from '@/components/inspector/ComponentPanel';
import { Bullets, TokenRow } from '@/components/inspector/parts';
import { Section } from '@/components/layout/PageParts';
import type { PreviewValues } from '@/components/preview/Controls';
import { usePreferences, useT } from '@/contexts/PreferencesContext';
import { measure, tokenUses, type Specs } from '@/design-system/specifications';
import { cssToHex } from '@/utils/color';
import type { ComponentMeta } from '@/types/component';

/** Everything written about a component: API, specs, tokens, guidance, accessibility and code. */
export function ComponentReference({ meta, values }: { meta: ComponentMeta; values: PreviewValues }) {
  const t = useT();
  const { theme } = usePreferences();
  const doc = t.components[meta.id];
  const i = t.inspector;
  const [specs, setSpecs] = useState<Specs | null>(null);
  useEffect(() => {
    // Waits for transitions between states before measuring.
    const timer = setTimeout(() => { const el = document.querySelector<HTMLElement>(`[data-live-preview] [data-forma="${meta.id}"]`); setSpecs(el ? measure(el) : null); }, 260);
    return () => clearTimeout(timer);
  }, [meta.id, values, theme]);
  const uses = tokenUses(meta.id, values, theme);
  const unique = uses.filter((u, n) => uses.findIndex((x) => x.token === u.token) === n);

  return (
    <>
      <Section title={t.component.api}>
        <div className="x-table-wrap"><table className="x-table"><thead><tr><th>{t.common.name}</th><th>{t.common.type}</th><th>{t.common.default}</th><th>{t.common.description}</th></tr></thead>
          <tbody>{meta.props.map((p) => <tr key={p.name}><td><code>{p.name}</code>{p.required && <small className="x-required">{t.common.required}</small>}</td><td><code data-soft>{p.type}</code></td><td>{p.default !== undefined ? <code data-soft>{String(p.default)}</code> : '—'}</td><td>{t.props[p.name]}</td></tr>)}</tbody></table></div>
      </Section>
      <Section title={t.component.specifications} note={t.component.specsHint}>
        {specs && <dl className="x-specs">{([[i.height, `${specs.height}px`], [i.width, `${specs.width}px`], [i.padding, specs.paddingText], [i.gap, specs.gap], [i.radius, specs.radius], [i.borderWidth, specs.borderWidth], [i.fontSize, specs.fontSize], [i.fontWeight, specs.fontWeight], [i.background, cssToHex(specs.background) ?? t.common.none], [i.text, cssToHex(specs.color)], [i.borderColor, parseFloat(specs.borderWidth) ? cssToHex(specs.borderColor) ?? t.common.none : t.common.none], [i.shadow, specs.shadow === 'none' ? t.common.none : uses.find((u) => u.category === 'shadow')?.token ?? specs.shadow]] as [string, string][]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      </Section>
      <Section title={t.component.tokens}><div className="x-token-grid">{unique.map((u) => <TokenRow key={u.slot + u.state} name={u.token} label={u.state ? `${u.slot} : ${u.state}` : u.slot} />)}</div></Section>
      <Section title={t.component.guidelines}>
        <div className="x-guides"><div><h3>{i.when}</h3><Bullets kind="yes" items={doc.when} /></div><div><h3>{i.avoid}</h3><Bullets kind="no" items={doc.avoid} /></div></div>
        <h3 className="x-subhead">{i.best}</h3><Bullets items={doc.best} />
      </Section>
      <Section title={t.component.accessibility}>
        <Bullets items={doc.a11y} />
        {meta.keyboard.length > 0 && <><h3 className="x-subhead">{i.keyboard}</h3><div className="x-table-wrap"><table className="x-table"><tbody>{meta.keyboard.map(([k, a], n) => <tr key={n}><td><kbd>{k}</kbd></td><td>{t.keyActions[a]}</td></tr>)}</tbody></table></div></>}
      </Section>
      <Section title={t.component.code}><CodeTab id={meta.id} props={values} /></Section>
    </>
  );
}
