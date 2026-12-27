import { textStyles, type TextStyleName } from '../tokens';
import { tones } from './shared';
import type { Recipe, Slots } from './types';

export type TextVariant = TextStyleName extends `typography.${infer V}` ? V : never;
const textVariants = Object.fromEntries(
  Object.keys(textStyles).map((name) => [name.replace('typography.', ''), { font: name as TextStyleName } satisfies Slots]),
);

export const dataRecipes = {
  text: {
    base: { fg: 'color.text.primary' },
    by: {
      variant: textVariants,
      tone: {
        primary: { fg: 'color.text.primary' }, secondary: { fg: 'color.text.secondary' }, tertiary: { fg: 'color.text.tertiary' },
        brand: { fg: 'color.primary.text' }, success: { fg: 'color.success.text' }, danger: { fg: 'color.danger.text' }, onPrimary: { fg: 'color.text.onPrimary' },
      },
    },
  },
  avatar: {
    base: { radius: 'radius.full', ring: 'color.surface.primary', online: 'color.success', busy: 'color.danger', offline: 'color.text.tertiary' },
    by: {
      tone: {
        neutral: { bg: 'color.surface.tertiary', fg: 'color.text.secondary' }, primary: { bg: 'color.primary.subtleHover', fg: 'color.primary.text' },
        secondary: { bg: 'color.secondary.subtle', fg: 'color.secondary.text' }, warning: { bg: 'color.warning.subtle', fg: 'color.warning.text' },
      },
      size: {
        small: { size: 'size.avatar.small', font: 'typography.overline' }, medium: { size: 'size.avatar.medium', font: 'typography.label.small' },
        large: { size: 'size.avatar.large', font: 'typography.label.medium' }, xlarge: { size: 'size.avatar.xlarge', font: 'typography.heading.medium' },
      },
    },
  },
  'avatar-group': {
    base: { ring: 'color.surface.primary', bg: 'color.surface.tertiary', fg: 'color.text.secondary', radius: 'radius.full', ringWidth: 'border.width.thick' },
    by: {
      size: {
        small: { size: 'size.avatar.small', overlap: 'spacing.4', font: 'typography.overline' }, medium: { size: 'size.avatar.medium', overlap: 'spacing.8', font: 'typography.label.small' },
        large: { size: 'size.avatar.large', overlap: 'spacing.12', font: 'typography.label.small' },
      },
    },
  },
  card: {
    base: { radius: 'radius.xlarge', focus: 'color.border.focus', duration: 'motion.duration.fast' },
    by: {
      variant: {
        outlined: { bg: 'color.surface.primary', border: 'color.border.subtle', 'border:hover': 'color.border.default', borderWidth: 'border.width.thin' },
        elevated: { bg: 'color.surface.raised', shadow: 'shadow.level.2', 'shadow:hover': 'shadow.level.3' },
        filled: { bg: 'color.surface.secondary', 'bg:hover': 'color.surface.hover' },
        brand: { bg: 'color.primary', 'bg:hover': 'color.primary.hover' },
      },
      padding: { none: { padding: 'spacing.0' }, small: { padding: 'spacing.16' }, medium: { padding: 'spacing.20' }, large: { padding: 'spacing.32' } },
    },
  },
  stat: {
    base: {
      label: 'color.text.secondary', value: 'color.text.primary', helper: 'color.text.tertiary', labelFont: 'typography.body.small', helperFont: 'typography.caption',
      gap: 'spacing.8',
    },
    by: {
      variant: { card: { bg: 'color.surface.primary', border: 'color.border.subtle', radius: 'radius.xlarge', padding: 'spacing.20', borderWidth: 'border.width.thin' }, plain: {} },
      size: { medium: { valueFont: 'typography.heading.large' }, large: { valueFont: 'typography.heading.xlarge' } },
      trend: { up: { trend: 'color.success.text' }, down: { trend: 'color.danger.text' }, flat: { trend: 'color.text.secondary' } },
    },
  },
  chart: {
    base: {
      series1: 'color.chart.1', series2: 'color.chart.2', series3: 'color.chart.3', grid: 'color.chart.grid', axis: 'color.text.tertiary',
      font: 'typography.caption', tooltipBg: 'color.surface.raised', tooltipBorder: 'color.border.subtle', tooltipShadow: 'shadow.level.3', tooltipRadius: 'radius.medium',
    },
  },
  table: {
    base: {
      bg: 'color.surface.primary', headFg: 'color.text.secondary', headFont: 'typography.label.small', fg: 'color.text.primary', font: 'typography.body.small',
      border: 'color.border.subtle', 'row:hover': 'color.surface.hover', 'row:selected': 'color.primary.subtle', radius: 'radius.large', paddingX: 'spacing.16', focus: 'color.border.focus',
    },
    by: {
      variant: { default: { stripe: 'color.surface.primary' }, striped: { stripe: 'color.surface.secondary' } },
      density: { compact: { paddingY: 'spacing.4' }, default: { paddingY: 'spacing.12' }, comfortable: { paddingY: 'spacing.16' } },
    },
  },
  list: {
    base: {
      title: 'color.text.primary', description: 'color.text.secondary', titleFont: 'typography.label.medium', descriptionFont: 'typography.body.small', gap: 'spacing.12',
      'bg:hover': 'color.surface.hover', radius: 'radius.medium', focus: 'color.border.focus', icon: 'color.text.secondary', paddingY: 'spacing.12', paddingX: 'spacing.12',
    },
    by: { variant: { plain: {}, divided: { border: 'color.border.subtle' }, contained: { border: 'color.border.subtle', frame: 'color.border.subtle', frameRadius: 'radius.xlarge', bg: 'color.surface.primary' } } },
  },
  tag: {
    base: { radius: 'radius.small', gap: 'spacing.4', borderWidth: 'border.width.thin', focus: 'color.border.focus' },
    by: {
      variant: {
        neutral: { bg: 'color.surface.primary', fg: 'color.text.primary', border: 'color.border.default', 'bg:hover': 'color.surface.hover' },
        primary: { ...tones.primary, 'bg:hover': 'color.primary.subtleHover' },
        secondary: { bg: 'color.secondary.subtle', fg: 'color.secondary.text', border: 'color.secondary.subtle', 'bg:hover': 'color.surface.hover' },
      },
      size: { small: { height: 'spacing.24', paddingX: 'spacing.8', font: 'typography.label.small' }, medium: { height: 'size.control.small', paddingX: 'spacing.12', font: 'typography.label.small' } },
    },
  },
  divider: {
    base: { width: 'border.width.thin', label: 'color.text.tertiary', font: 'typography.caption', gap: 'spacing.12' },
    by: { variant: { subtle: { border: 'color.border.subtle' }, default: { border: 'color.border.default' }, strong: { border: 'color.border.strong' } } },
  },
  accordion: {
    base: {
      title: 'color.text.primary', content: 'color.text.secondary', icon: 'color.text.tertiary', titleFont: 'typography.label.medium', contentFont: 'typography.body.medium',
      border: 'color.border.subtle', 'bg:hover': 'color.surface.hover', focus: 'color.border.focus', paddingY: 'spacing.16', duration: 'motion.duration.normal', easing: 'motion.easing.standard',
    },
    by: { variant: { outlined: { bg: 'color.surface.primary', radius: 'radius.large', paddingX: 'spacing.16' }, plain: { radius: 'radius.none', paddingX: 'spacing.4' } } },
  },
  timeline: {
    base: {
      line: 'color.border.subtle', title: 'color.text.primary', description: 'color.text.secondary', time: 'color.text.tertiary', marker: 'color.surface.primary', markerBorder: 'color.border.default',
      titleFont: 'typography.label.medium', descriptionFont: 'typography.body.small', timeFont: 'typography.caption', complete: 'color.success', current: 'color.primary', danger: 'color.danger',
    },
    by: { size: { small: { gap: 'spacing.16', markerSize: 'spacing.8' }, medium: { gap: 'spacing.24', markerSize: 'spacing.24' } } },
  },
} satisfies Record<string, Recipe>;
