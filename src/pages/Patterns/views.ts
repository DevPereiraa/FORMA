import type { ComponentType } from 'react';
import type { PatternId } from '@/design-system/patterns';
import { ConfirmationPattern } from './Confirmation';
import { EmptyPattern } from './Empty';
import { ErrorPattern } from './ErrorHandling';
import { FilteringPattern } from './Filtering';
import { LoginPattern } from './Login';
import { MultistepPattern } from './Multistep';
import { NavigationPattern } from './Navigation';
import { NotificationsPattern } from './Notifications';
import { ProfilePattern } from './Profile';
import { RegistrationPattern } from './Registration';
import { TablePattern } from './TableManagement';
import { UploadPattern } from './Upload';

const view = (View: ComponentType, file: string, options: { height?: number; bleed?: boolean } = {}) => ({ View, path: `/src/pages/Patterns/${file}.tsx`, ...options });

export const patternViews: Record<PatternId, { View: ComponentType; path: string; height?: number; bleed?: boolean }> = {
  login: view(LoginPattern, 'Login'), registration: view(RegistrationPattern, 'Registration'), filtering: view(FilteringPattern, 'Filtering'), table: view(TablePattern, 'TableManagement'), confirmation: view(ConfirmationPattern, 'Confirmation', { height: 420 }),
  multistep: view(MultistepPattern, 'Multistep'), empty: view(EmptyPattern, 'Empty'), error: view(ErrorPattern, 'ErrorHandling'), notifications: view(NotificationsPattern, 'Notifications', { height: 480 }), upload: view(UploadPattern, 'Upload'), profile: view(ProfilePattern, 'Profile'),
  navigation: view(NavigationPattern, 'Navigation', { bleed: true, height: 560 }),
};
