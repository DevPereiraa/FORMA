import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@/components-library/ui';
import { usePreferences, useT, type InspectorTab } from '@/contexts/PreferencesContext';
import { componentRegistry } from '@/design-system/components/registry';
import { generateCss, generateUsage, loadSource, matchToken, measure, readProps, tokenUses, type Specs, type TokenUse } from '@/design-system/specifications';
import type { ComponentId, ForcedProps } from '@/design-system/variants';
import { resolveToken, type TokenCategory, type TokenName } from '@/design-system/tokens';
import { useElementVersion } from '@/hooks/useElement';
import { cssToHex } from '@/utils/color';
import { Bullets, CodeBlock, Group, Row, Rows, TokenRow } from './parts';

const order: TokenCategory[] = ['color', 'typography', 'size', 'spacing', 'radius', 'border', 'shadow', 'motion'];

export function ComponentPanel({ id, el, tab }: { id: ComponentId; el: HTMLElement; tab: InspectorTab }) {
  const { theme } = usePreferences();
  useElementVersion(el);
  const props = readProps(el);
  const uses = tokenUses(id, props, theme);
  if (tab === 'tokens') return <TokensTab uses={uses} />;
  if (tab === 'code') return <CodeTab id={id} props={props} />;
  if (tab === 'usage') return <UsageTab id={id} />;
  if (!el.isConnected) return null;
  const specs = measure(el);
  if (tab === 'specs') return <SpecsTab specs={specs} uses={uses} />;
  return <PropertiesTab id={id} props={props} specs={specs} uses={uses} />;
}

/** Joins a measured value with the token it came from. */
function useMatches(specs: Specs, uses: TokenUse[]) {
  const { theme } = usePreferences();
  const base = uses.filter((u) => !u.state);
  const background = cssToHex(specs.background), text = cssToHex(specs.color), border = parseFloat(specs.borderWidth) ? cssToHex(specs.borderColor) : null;
  const type = base.find((u) => u.category === 'typography' && ['font', 'titleFont', 'valueFont', 'labelFont'].includes(u.slot));
  const shadow = base.find((u) => u.category === 'shadow')?.token;
  return {
    background, text, border,
    backgroundToken: matchToken(uses, 'color', background, ['bg', 'track', 'cardBg', 'menuBg']) ?? matchToken(uses, 'color', background),
    textToken: matchToken(uses, 'color', text, ['fg', 'title', 'label', 'value']) ?? matchToken(uses, 'color', text),
    borderToken: matchToken(uses, 'color', border, ['border', 'cardBorder']) ?? matchToken(uses, 'color', border),
    radiusToken: matchToken(base, 'radius', specs.radius), heightToken: matchToken(base, ['size', 'spacing'], `${specs.height}px`, ['height', 'size']), paddingToken: matchToken(base, 'spacing', `${specs.padding[3]}px`, ['paddingX', 'padding', 'cardPadding']),
    gapToken: matchToken(base, 'spacing', specs.gap, ['gap', 'labelGap']), typeToken: type?.token, shadowToken: specs.shadow === 'none' ? undefined : shadow, shadowValue: shadow && resolveToken(shadow, theme),
  };
}

function Measured({ label, value, token, swatch }: { label: string; value?: string | null; token?: TokenName; swatch?: string | null }) {
  if (!value) return null;
  return (
    <Row label={label}>
      <span className="x-measured">{swatch && <i className="x-swatch" style={{ ['--swatch' as string]: swatch }} />}<span>{token ?? value}{token && <small>{value}</small>}</span></span>
    </Row>
  );
}

function PropertiesTab({ id, props, specs, uses }: { id: ComponentId; props: ForcedProps; specs: Specs; uses: TokenUse[] }) {
  const t = useT();
  const { pathname } = useLocation();
  const meta = componentRegistry[id];
  const m = useMatches(specs, uses);
  const main = ['variant', 'size', 'state'];
  const rest = Object.entries(props).filter(([k]) => !main.includes(k));
  const show = (v: unknown) => (typeof v === 'boolean' ? String(v) : String(v));
  return (
    <>
      <Group title={t.inspector.component}>
        <Rows>
          <Row label={t.common.name} value={meta.name} copy />
          <Row label={t.common.category} value={t.categories[meta.category]} mono={false} />
          <Row label={t.inspector.variant} value={props.variant as string} />
          <Row label={t.inspector.size} value={props.size as string} />
          <Row label={t.inspector.state} value={(props.state as string) ?? 'default'} />
        </Rows>
        {pathname !== `/components/${id}` && <Link className="x-button x-button-block" to={`/components/${id}`}><Icon name="Component" size={14} />{t.inspector.openInLibrary}</Link>}
      </Group>
      <Group title={t.inspector.dimensions}><Rows><Row label={t.inspector.width} value={`${specs.width}px`} /><Measured label={t.inspector.height} value={`${specs.height}px`} token={m.heightToken} /></Rows></Group>
      <Group title={t.inspector.spacing}><Rows><Measured label={t.inspector.paddingX} value={`${specs.padding[3]}px`} token={m.paddingToken} /><Row label={t.inspector.padding} value={specs.paddingText} /><Measured label={t.inspector.gap} value={specs.gap} token={m.gapToken} /></Rows></Group>
      <Group title={t.inspector.typography}><Rows><Measured label={t.inspector.typography} value={`${specs.fontWeight} ${specs.fontSize} / ${specs.lineHeight}`} token={m.typeToken} /><Row label={t.inspector.fontFamily} value={specs.fontFamily} /></Rows></Group>
      <Group title={t.inspector.colors}><Rows>
        <Measured label={t.inspector.background} value={m.background} token={m.backgroundToken} swatch={specs.background} /><Measured label={t.inspector.text} value={m.text} token={m.textToken} swatch={specs.color} />
        <Measured label={t.inspector.borderColor} value={m.border} token={m.borderToken} swatch={specs.borderColor} />
      </Rows></Group>
      <Group title={`${t.inspector.borders} · ${t.inspector.radii} · ${t.inspector.shadows}`}><Rows><Row label={t.inspector.borderWidth} value={specs.borderWidth} /><Measured label={t.inspector.radius} value={specs.radius} token={m.radiusToken} /><Row label={t.inspector.shadow} value={m.shadowToken ?? (specs.shadow === 'none' ? t.common.none : specs.shadow)} /></Rows></Group>
      {rest.length > 0 && <Group title={t.inspector.props}><Rows>{rest.map(([k, v]) => <Row key={k} label={k} value={show(v)} />)}</Rows></Group>}
    </>
  );
}

export function TokensTab({ uses }: { uses: TokenUse[] }) {
  const t = useT();
  const base = uses.filter((u) => !u.state), states = uses.filter((u) => u.state);
  if (!uses.length) return <p className="x-note">{t.inspector.noPropTokens}</p>;
  return (
    <>
      {order.map((category) => {
        const list = base.filter((u) => u.category === category);
        return list.length > 0 && <Group key={category} title={t.inspector.tokenGroups[category]}>{list.map((u) => <TokenRow key={u.slot} name={u.token} label={u.slot} />)}</Group>;
      })}
      {states.length > 0 && <Group title={t.inspector.interactionStates}>{states.map((u) => <TokenRow key={`${u.slot}:${u.state}`} name={u.token} label={`${u.slot} : ${u.state}`} />)}</Group>}
    </>
  );
}

function SpecsTab({ specs, uses }: { specs: Specs; uses: TokenUse[] }) {
  const t = useT();
  const m = useMatches(specs, uses);
  const [pt, pr, pb, pl] = specs.padding, [mt, mr, mb, ml] = specs.margin;
  const i = t.inspector;
  return (
    <>
      <Group title={i.boxModel}>
        <div className="x-box" data-kind="margin"><b>{i.margin}</b><span data-s="t">{mt}</span><span data-s="r">{mr}</span><span data-s="b">{mb}</span><span data-s="l">{ml}</span>
          <div className="x-box" data-kind="padding"><b>{i.padding}</b><span data-s="t">{pt}</span><span data-s="r">{pr}</span><span data-s="b">{pb}</span><span data-s="l">{pl}</span>
            <div className="x-box" data-kind="content">{specs.width} × {specs.height}</div>
          </div>
        </div>
        <p className="x-note">{i.measured}</p>
      </Group>
      <Group title={i.dimensions}><Rows>
        <Row label={i.width} value={`${specs.width}px`} copy /><Row label={i.height} value={`${specs.height}px`} copy /><Row label={i.padding} value={specs.paddingText} copy /><Row label={i.margin} value={specs.marginText} copy /><Row label={i.gap} value={specs.gap} copy /><Row label={i.radius} value={specs.radius} copy />
        <Row label={i.border} value={parseFloat(specs.borderWidth) ? `${specs.borderWidth} ${specs.borderStyle} ${cssToHex(specs.borderColor) ?? 'transparent'}` : t.common.none} copy />
      </Rows></Group>
      <Group title={i.typography}><Rows><Row label={i.fontFamily} value={specs.fontFamily} copy /><Row label={i.fontSize} value={specs.fontSize} copy /><Row label={i.fontWeight} value={specs.fontWeight} copy /><Row label={i.lineHeight} value={specs.lineHeight} copy /><Row label={i.letterSpacing} value={specs.letterSpacing} copy /></Rows></Group>
      <Group title={i.shadows}>{specs.shadow === 'none' ? <p className="x-note">{t.common.none}</p> : <Rows><Row label={i.shadow} value={m.shadowToken ?? specs.shadow} copy={specs.shadow} /></Rows>}</Group>
    </>
  );
}

export function CodeTab({ id, props }: { id: ComponentId; props: ForcedProps }) {
  const t = useT();
  const [mode, setMode] = useState<'usage' | 'source' | 'css'>('usage');
  const [source, setSource] = useState('');
  useEffect(() => { if (mode === 'source') { let live = true; loadSource(id).then((s) => { if (live) setSource(s); }); return () => { live = false; }; } }, [id, mode]);
  const labels = { usage: t.inspector.codeUsage, source: t.inspector.codeSource, css: t.inspector.codeCss };
  return (
    <div className="x-stack">
      <div className="x-segment x-segment-block" role="group" aria-label={t.component.code}>{(['usage', 'source', 'css'] as const).map((m) => <button key={m} type="button" className="x-segment-text" aria-pressed={mode === m} onClick={() => setMode(m)}>{labels[m]}</button>)}</div>
      <p className="x-note">{t.inspector.codeHint[mode]}</p>
      <CodeBlock language={mode === 'css' ? 'css' : 'tsx'} title={mode === 'css' ? 'CSS' : 'TSX'} code={mode === 'usage' ? generateUsage(id, props) : mode === 'css' ? generateCss(id, props) : source} />
    </div>
  );
}

export function UsageTab({ id }: { id: ComponentId }) {
  const t = useT();
  const doc = t.components[id];
  const { keyboard, related } = componentRegistry[id];
  return (
    <>
      <p className="x-lead">{doc.description}</p>
      <Group title={t.inspector.when}><Bullets kind="yes" items={doc.when} /></Group>
      <Group title={t.inspector.avoid}><Bullets kind="no" items={doc.avoid} /></Group>
      <Group title={t.inspector.best}><Bullets items={doc.best} /></Group>
      <Group title={t.inspector.accessibility}><Bullets items={doc.a11y} /></Group>
      {keyboard.length > 0 && <Group title={t.inspector.keyboard}><Rows>{keyboard.map(([k, a], i) => <div className="x-row x-row-key" key={i}><dt><kbd>{k}</kbd></dt><dd>{t.keyActions[a]}</dd></div>)}</Rows></Group>}
      <Group title={t.common.related}><div className="x-chips">{related.map((r) => <Link key={r} className="x-chip" to={`/components/${r}`}>{componentRegistry[r].name}</Link>)}</div></Group>
    </>
  );
}
