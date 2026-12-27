import type { DeviceViewport, PageViewport } from '@/contexts/PreferencesContext';
import type { IconName } from '@/design-system/icons';

export const pageViewports: Record<PageViewport, { width: number; icon: IconName }> = {
  desktop: { width: 1440, icon: 'Monitor' }, laptop: { width: 1280, icon: 'Laptop' }, tablet: { width: 768, icon: 'Tablet' }, mobile: { width: 390, icon: 'Smartphone' },
};
export const deviceViewports: Record<DeviceViewport, { width: number; height: number }> = {
  compact: { width: 360, height: 640 }, android: { width: 360, height: 800 }, standard: { width: 393, height: 852 }, large: { width: 430, height: 932 },
};
