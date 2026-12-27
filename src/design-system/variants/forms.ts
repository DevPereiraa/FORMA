import { fieldBase, fieldSizes, menuSlots } from './shared';
import type { Recipe, Slots } from './types';

const choice: Slots = {
  bg: 'color.surface.primary', 'bg:checked': 'color.primary', 'bg:disabled': 'color.surface.tertiary',
  border: 'color.border.strong', 'border:hover': 'color.primary', 'border:error': 'color.danger',
  mark: 'color.text.onPrimary', focus: 'color.border.focus', borderWidth: 'border.width.thin',
  label: 'color.text.primary', description: 'color.text.secondary', 'label:disabled': 'color.text.disabled',
  font: 'typography.label.medium', descriptionFont: 'typography.body.small', gap: 'spacing.12', size: 'spacing.20',
};
const choiceVariants: Record<string, Slots> = {
  default: {},
  card: {
    cardBg: 'color.surface.primary', cardBorder: 'color.border.subtle', 'cardBorder:checked': 'color.primary', 'cardBg:checked': 'color.primary.subtle',
    cardRadius: 'radius.large', cardPadding: 'spacing.16',
  },
};

export const formRecipes = {
  input: { base: fieldBase, by: { size: fieldSizes } },
  textarea: {
    base: { ...fieldBase, ...fieldSizes.medium, paddingY: 'spacing.8', height: 'spacing.80' },
  },
  select: { base: { ...fieldBase, ...menuSlots, selected: 'color.primary.text' }, by: { size: fieldSizes } },
  'multi-select': {
    base: {
      ...fieldBase, ...menuSlots, ...fieldSizes.medium, selected: 'color.primary.text',
      tagBg: 'color.surface.tertiary', tagFg: 'color.text.primary', tagRadius: 'radius.xsmall', tagFont: 'typography.label.small',
    },
  },
  checkbox: { base: { ...choice, radius: 'radius.xsmall' }, by: { variant: choiceVariants } },
  radio: { base: { ...choice, radius: 'radius.full' }, by: { variant: choiceVariants } },
  switch: {
    base: {
      track: 'color.border.strong', 'track:checked': 'color.primary', 'track:disabled': 'color.surface.active', thumb: 'color.neutral.0',
      thumbShadow: 'shadow.level.1', focus: 'color.border.focus', radius: 'radius.full', label: 'color.text.primary', 'label:disabled': 'color.text.disabled',
      description: 'color.text.secondary', font: 'typography.label.medium', descriptionFont: 'typography.body.small', gap: 'spacing.12',
      duration: 'motion.duration.normal', easing: 'motion.easing.emphasized',
    },
    by: { size: { small: { height: 'spacing.16' }, medium: { height: 'spacing.24' } } },
  },
  slider: {
    base: {
      track: 'color.surface.active', fill: 'color.primary', 'fill:disabled': 'color.text.disabled', thumb: 'color.neutral.0', thumbBorder: 'color.primary',
      thumbShadow: 'shadow.level.2', focus: 'color.border.focus', trackHeight: 'size.track.small', thumbSize: 'spacing.20', radius: 'radius.full',
      label: 'color.text.primary', value: 'color.text.secondary', labelFont: 'typography.label.medium', valueFont: 'typography.body.small', labelGap: 'spacing.8',
    },
  },
  'date-picker': {
    base: {
      ...fieldBase, ...menuSlots, menuPadding: 'spacing.12', day: 'color.text.primary', 'day:selected': 'color.text.onPrimary',
      dayBg: 'color.surface.hover', 'dayBg:selected': 'color.primary', rangeBg: 'color.primary.subtle', dayRadius: 'radius.small', dayFont: 'typography.body.small',
    },
    by: { size: fieldSizes },
  },
  'search-field': {
    base: { ...fieldBase, keyBg: 'color.surface.tertiary', keyFg: 'color.text.tertiary', keyFont: 'typography.label.small' },
    by: { size: fieldSizes },
  },
  'file-upload': {
    base: {
      bg: 'color.surface.secondary', 'bg:active': 'color.primary.subtle', border: 'color.border.default', 'border:active': 'color.primary', 'border:error': 'color.danger',
      fg: 'color.text.primary', helper: 'color.text.secondary', icon: 'color.text.tertiary', error: 'color.danger.text', radius: 'radius.large',
      font: 'typography.label.medium', helperFont: 'typography.caption', borderWidth: 'border.width.thin', gap: 'spacing.8',
      fileBg: 'color.surface.primary', fileBorder: 'color.border.subtle', focus: 'color.border.focus',
    },
    by: { variant: { dropzone: { padding: 'spacing.32' }, compact: { padding: 'spacing.12' } } },
  },
} satisfies Record<string, Recipe>;
