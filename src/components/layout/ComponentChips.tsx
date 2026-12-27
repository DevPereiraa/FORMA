import { Link } from 'react-router-dom';
import { componentRegistry } from '@/design-system/components/registry';
import type { ComponentId } from '@/design-system/variants';

/** Links to the library page of each component. */
export const ComponentChips = ({ ids }: { ids: ComponentId[] }) => <div className="x-chips">{ids.map((id) => <Link key={id} className="x-chip" to={`/components/${id}`}>{componentRegistry[id].name}</Link>)}</div>;
