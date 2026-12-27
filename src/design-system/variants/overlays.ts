import { menuSlots } from './shared';
import type { Recipe, Slots } from './types';

const surface: Slots = {
  bg: 'color.surface.raised', overlay: 'color.surface.overlay', border: 'color.border.subtle', shadow: 'shadow.level.4', title: 'color.text.primary', description: 'color.text.secondary',
  titleFont: 'typography.heading.small', descriptionFont: 'typography.body.medium', padding: 'spacing.24', gap: 'spacing.12', duration: 'motion.duration.normal', easing: 'motion.easing.enter',
};

export const overlayRecipes = {
  modal: {
    base: { ...surface, radius: 'radius.xlarge', footerBg: 'color.surface.secondary' },
    by: { size: { small: { width: 'size.overlay.small' }, medium: { width: 'size.overlay.medium' }, large: { width: 'size.overlay.large' } } },
  },
  dialog: {
    base: { ...surface, radius: 'radius.xlarge', width: 'size.overlay.small', iconRadius: 'radius.large' },
    by: {
      variant: {
        default: { icon: 'color.primary.text', iconBg: 'color.primary.subtle' }, destructive: { icon: 'color.danger.text', iconBg: 'color.danger.subtle' }, success: { icon: 'color.success.text', iconBg: 'color.success.subtle' },
      },
    },
  },
  drawer: {
    base: { ...surface, duration: 'motion.duration.slow' },
    by: { size: { small: { width: 'size.overlay.small' }, medium: { width: 'size.overlay.medium' } } },
  },
  popover: {
    base: { bg: 'color.surface.raised', border: 'color.border.subtle', shadow: 'shadow.level.3', radius: 'radius.large', padding: 'spacing.16', offset: 'spacing.8', title: 'color.text.primary', titleFont: 'typography.label.medium', description: 'color.text.secondary', descriptionFont: 'typography.body.small', duration: 'motion.duration.fast' },
  },
  'context-menu': {
    base: { ...menuSlots, danger: 'color.danger.text', 'dangerBg:hover': 'color.danger.subtle', shortcut: 'color.text.tertiary', shortcutFont: 'typography.caption', region: 'color.border.default', regionFg: 'color.text.secondary', regionRadius: 'radius.large' },
  },
} satisfies Record<string, Recipe>;
