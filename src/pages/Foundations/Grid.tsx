import { Link } from 'react-router-dom';
import { Bullets } from '@/components/inspector/parts';
import { Section } from '@/components/layout/PageParts';
import { useT } from '@/contexts/PreferencesContext';
import { grids } from '@/design-system/tokens';
import { FoundationPage } from './FoundationPage';

type Device = keyof typeof grids;
/** Column spans of a sample layout, per device. */
const layouts: Record<Device, number[]> = { desktop: [12, 3, 3, 3, 3, 8, 4], tablet: [8, 4, 4, 4, 4, 8, 8], mobile: [4, 2, 2, 2, 2, 4, 4] };
const heights = [64, 96, 96, 96, 96, 260, 260];

function GridDemo({ device }: { device: Device }) {
  const g = grids[device];
  const base = { gridTemplateColumns: `repeat(${g.columns}, minmax(0, 1fr))`, columnGap: g.gutter, paddingInline: g.margin };
  return (
    <div className="t-grid-demo">
      <div className="t-grid-columns" style={base}>{Array.from({ length: g.columns }, (_, i) => <i key={i}><small>{i + 1}</small></i>)}</div>
      <div className="t-grid-content" style={{ ...base, rowGap: g.gutter }}>{layouts[device].map((span, i) => <b key={i} style={{ gridColumn: `span ${span}`, height: heights[i] }}>{span}</b>)}</div>
    </div>
  );
}

export function Grid() {
  const t = useT();
  const g = t.foundations.grid;
  const devices = Object.keys(grids) as Device[];
  const fields = ['width', 'columns', 'gutter', 'margin', 'container'] as const;
  const specs = <div className="x-table-wrap"><table className="x-table"><thead><tr><th />{fields.map((f) => <th key={f}>{g[f]}</th>)}</tr></thead><tbody>{devices.map((d) => <tr key={d}><td><strong>{g.devices[d]}</strong></td>{fields.map((f) => <td key={f}><code>{grids[d][f]}{f === 'columns' ? '' : 'px'}</code></td>)}</tr>)}</tbody></table></div>;
  return (
    <FoundationPage id="grid" intro={g.intro} usage={[{ title: g.behavior, items: g.rules }]} worldWidth={2800} boards={[
      { id: 'specs', title: g.containers, width: 720, content: specs },
      { id: 'containers', title: g.container, width: 640, content: <div className="t-containers">{devices.map((d) => <div key={d}><span>{g.devices[d]}<code>{grids[d].container}px</code></span><i style={{ width: `${(grids[d].container / grids.desktop.container) * 100}%` }} /></div>)}</div> },
      ...devices.map((d) => ({ id: d, title: g.devices[d], width: grids[d].width, bleed: true, docs: 'scaled' as const, content: <GridDemo device={d} /> })),
    ]}>
      <Section title={g.behavior} action={<Link to="/foundations/breakpoints">{g.breakpointsLink}</Link>}><Bullets items={g.rules} /></Section>
    </FoundationPage>
  );
}
