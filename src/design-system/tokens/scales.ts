export const spacingScale = [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80] as const;
export type SpacingStep = (typeof spacingScale)[number];

export const radiusScale = {
  none: 0, xsmall: 4, small: 6, medium: 8, large: 12, xlarge: 16, xxlarge: 24, full: 999,
} as const;

export const borderWidths = { thin: 1, thick: 2 } as const;

export const sizes = {
  'control.small': 32, 'control.medium': 40, 'control.large': 48,
  'icon.small': 14, 'icon.medium': 16, 'icon.large': 20,
  'avatar.small': 24, 'avatar.medium': 32, 'avatar.large': 40, 'avatar.xlarge': 56,
  'track.small': 4, 'track.medium': 8,
  'overlay.small': 400, 'overlay.medium': 520, 'overlay.large': 720,
} as const;

export const shadowLevels = {
  0: ['none', 'none'],
  1: ['0 1px 2px rgba(17, 19, 24, 0.06)', '0 1px 2px rgba(0, 0, 0, 0.4)'],
  2: ['0 1px 2px rgba(17, 19, 24, 0.06), 0 4px 10px -2px rgba(17, 19, 24, 0.07)', '0 1px 2px rgba(0, 0, 0, 0.4), 0 4px 12px -2px rgba(0, 0, 0, 0.44)'],
  3: ['0 2px 4px rgba(17, 19, 24, 0.05), 0 12px 24px -6px rgba(17, 19, 24, 0.12)', '0 2px 4px rgba(0, 0, 0, 0.36), 0 14px 28px -6px rgba(0, 0, 0, 0.56)'],
  4: ['0 4px 8px rgba(17, 19, 24, 0.05), 0 28px 56px -12px rgba(17, 19, 24, 0.22)', '0 4px 8px rgba(0, 0, 0, 0.4), 0 32px 64px -12px rgba(0, 0, 0, 0.72)'],
} as const;

export const durations = { instant: 80, fast: 140, normal: 220, slow: 360, slower: 560 } as const;

export const easings = {
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  enter: 'cubic-bezier(0, 0, 0, 1)',
  exit: 'cubic-bezier(0.3, 0, 1, 1)',
  emphasized: 'cubic-bezier(0.3, 1.3, 0.5, 1)',
  linear: 'linear',
} as const;

export const breakpoints = { small: 480, medium: 768, large: 1024, xlarge: 1280, xxlarge: 1536 } as const;

/** Grid specification per device class. */
export const grids = {
  desktop: { width: 1440, columns: 12, gutter: 24, margin: 80, container: 1280 },
  tablet: { width: 768, columns: 8, gutter: 20, margin: 32, container: 704 },
  mobile: { width: 390, columns: 4, gutter: 16, margin: 16, container: 358 },
} as const;
