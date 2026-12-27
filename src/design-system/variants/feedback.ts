import { tones } from './shared';
import type { Recipe } from './types';

const pick = (...names: string[]) => Object.fromEntries(names.map((n) => [n, tones[n]]));

export const feedbackRecipes = {
  alert: {
    base: {
      title: 'color.text.primary', description: 'color.text.secondary', radius: 'radius.large', borderWidth: 'border.width.thin',
      padding: 'spacing.16', gap: 'spacing.12', titleFont: 'typography.label.medium', descriptionFont: 'typography.body.small', iconSize: 'size.icon.large',
    },
    by: { variant: pick('information', 'success', 'warning', 'danger') },
  },
  toast: {
    base: {
      bg: 'color.surface.inverse', fg: 'color.text.inverse', description: 'color.text.disabled', action: 'color.text.inverse', shadow: 'shadow.level.4',
      radius: 'radius.large', padding: 'spacing.16', gap: 'spacing.12', titleFont: 'typography.label.medium', descriptionFont: 'typography.body.small', iconSize: 'size.icon.large',
    },
    by: {
      variant: {
        neutral: { accent: 'color.text.disabled' }, success: { accent: 'color.success.500' }, warning: { accent: 'color.warning.500' }, danger: { accent: 'color.danger.500' },
      },
    },
  },
  badge: {
    base: { radius: 'radius.full', gap: 'spacing.4', font: 'typography.label.small', borderWidth: 'border.width.thin' },
    by: {
      variant: tones,
      size: { small: { height: 'spacing.20', paddingX: 'spacing.8' }, medium: { height: 'spacing.24', paddingX: 'spacing.8' } },
    },
  },
  tooltip: {
    base: {
      bg: 'color.surface.inverse', fg: 'color.text.inverse', radius: 'radius.small', paddingX: 'spacing.8', paddingY: 'spacing.4', offset: 'spacing.8',
      font: 'typography.label.small', shadow: 'shadow.level.2', duration: 'motion.duration.fast',
    },
  },
  'progress-bar': {
    base: {
      track: 'color.surface.active', radius: 'radius.full', label: 'color.text.primary', value: 'color.text.secondary',
      labelFont: 'typography.label.medium', valueFont: 'typography.body.small', gap: 'spacing.8', duration: 'motion.duration.slow',
    },
    by: {
      variant: { primary: { fill: 'color.primary' }, success: { fill: 'color.success' }, warning: { fill: 'color.warning' }, danger: { fill: 'color.danger' } },
      size: { small: { height: 'size.track.small' }, medium: { height: 'size.track.medium' } },
    },
  },
  skeleton: {
    base: { bg: 'color.surface.tertiary', highlight: 'color.surface.active' },
    by: { variant: { text: { radius: 'radius.xsmall' }, rectangle: { radius: 'radius.medium' }, circle: { radius: 'radius.full' } } },
  },
  spinner: {
    base: { track: 'color.border.subtle', duration: 'motion.duration.slower' },
    by: {
      variant: { primary: { fg: 'color.primary' }, neutral: { fg: 'color.text.secondary' } },
      size: { small: { size: 'spacing.16' }, medium: { size: 'spacing.24' }, large: { size: 'spacing.40' } },
    },
  },
  'empty-state': {
    base: {
      title: 'color.text.primary', description: 'color.text.secondary', titleFont: 'typography.heading.small', descriptionFont: 'typography.body.medium',
      iconBorder: 'color.border.subtle', iconRadius: 'radius.large', gap: 'spacing.16',
    },
    by: {
      variant: {
        default: { icon: 'color.text.secondary', iconBg: 'color.surface.secondary' },
        search: { icon: 'color.primary.text', iconBg: 'color.primary.subtle' },
        error: { icon: 'color.danger.text', iconBg: 'color.danger.subtle' },
      },
      size: { small: { padding: 'spacing.24' }, medium: { padding: 'spacing.48' } },
    },
  },
} satisfies Record<string, Recipe>;
