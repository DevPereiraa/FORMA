export const patternGroups = ['forms', 'navigation', 'data', 'feedback', 'authentication', 'search'] as const;
export type PatternGroup = (typeof patternGroups)[number];

/** Patterns, the group each one belongs to and the artboard width it is designed for. */
export const patterns = [
  { id: 'multistep', group: 'forms', width: 640 },
  { id: 'upload', group: 'forms', width: 560 },
  { id: 'navigation', group: 'navigation', width: 1040 },
  { id: 'table', group: 'data', width: 960 },
  { id: 'profile', group: 'data', width: 640 },
  { id: 'confirmation', group: 'feedback', width: 640 },
  { id: 'empty', group: 'feedback', width: 640 },
  { id: 'error', group: 'feedback', width: 640 },
  { id: 'notifications', group: 'feedback', width: 640 },
  { id: 'login', group: 'authentication', width: 440 },
  { id: 'registration', group: 'authentication', width: 480 },
  { id: 'filtering', group: 'search', width: 960 },
] as const;
export type PatternId = (typeof patterns)[number]['id'];

export const templateIds = ['dashboard', 'settings', 'users', 'authentication', 'listing', 'detail', 'analytics', 'profile'] as const;
export type TemplateId = (typeof templateIds)[number];
export const applicationIds = ['analytics', 'checkout', 'finance'] as const;
export type ApplicationId = (typeof applicationIds)[number];
