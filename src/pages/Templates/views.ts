import type { ComponentType } from 'react';
import type { TemplateId } from '@/design-system/patterns';
import { AnalyticsTemplate } from './Analytics';
import { AuthenticationTemplate } from './Authentication';
import { DashboardTemplate } from './Dashboard';
import { DetailTemplate } from './Detail';
import { ListingTemplate } from './Listing';
import { ProfileTemplate } from './Profile';
import { SettingsTemplate } from './Settings';
import { UsersTemplate } from './Users';

const view = (View: ComponentType, file: string) => ({ View, path: `/src/pages/Templates/${file}.tsx` });
export const templateViews: Record<TemplateId, { View: ComponentType; path: string }> = {
  dashboard: view(DashboardTemplate, 'Dashboard'), settings: view(SettingsTemplate, 'Settings'), users: view(UsersTemplate, 'Users'), authentication: view(AuthenticationTemplate, 'Authentication'), listing: view(ListingTemplate, 'Listing'), detail: view(DetailTemplate, 'Detail'), analytics: view(AnalyticsTemplate, 'Analytics'), profile: view(ProfileTemplate, 'Profile'),
};
