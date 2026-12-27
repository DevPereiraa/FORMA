import { ScaledFrame } from '@/components/canvas/DocsView';
import type { ApplicationId } from '@/design-system/patterns';
import { applicationScreens } from './screens';

/** The product itself, scaled and inert. */
export function ApplicationThumb({ id }: { id: ApplicationId }) {
  const phone = id === 'finance';
  return <span className="p-thumb" data-phone={phone || undefined} aria-hidden="true"><ScaledFrame inert width={phone ? 393 : 1280} height={phone ? 852 : 900}>{applicationScreens[id][0].content}</ScaledFrame></span>;
}
