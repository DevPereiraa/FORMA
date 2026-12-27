import type { Slots } from './types';

/** Slots shared by every control that looks like a text field. */
export const fieldBase: Slots = {
  bg: 'color.surface.primary',
  'bg:disabled': 'color.surface.tertiary',
  fg: 'color.text.primary',
  placeholder: 'color.text.tertiary',
  icon: 'color.text.tertiary',
  border: 'color.border.default',
  'border:hover': 'color.border.strong',
  'border:focus': 'color.border.focus',
  'border:error': 'color.danger',
  ring: 'color.primary.subtleHover',
  'ring:error': 'color.danger.subtle',
  borderWidth: 'border.width.thin',
  label: 'color.text.primary',
  helper: 'color.text.secondary',
  error: 'color.danger.text',
  labelFont: 'typography.label.medium',
  helperFont: 'typography.caption',
  labelGap: 'spacing.8',
};

export const fieldSizes: Record<string, Slots> = {
  small: { height: 'size.control.small', paddingX: 'spacing.12', gap: 'spacing.8', radius: 'radius.small', font: 'typography.body.small' },
  medium: { height: 'size.control.medium', paddingX: 'spacing.12', gap: 'spacing.8', radius: 'radius.medium', font: 'typography.body.medium' },
  large: { height: 'size.control.large', paddingX: 'spacing.16', gap: 'spacing.12', radius: 'radius.large', font: 'typography.body.medium' },
};

export const menuSlots: Slots = {
  menuBg: 'color.surface.raised',
  menuBorder: 'color.border.subtle',
  menuShadow: 'shadow.level.3',
  menuRadius: 'radius.large',
  menuPadding: 'spacing.4',
  itemBg: 'color.surface.raised',
  'itemBg:hover': 'color.surface.hover',
  itemFg: 'color.text.primary',
  itemRadius: 'radius.small',
  itemFont: 'typography.body.medium',
};

export const tones: Record<string, Slots> = {
  neutral: { bg: 'color.surface.tertiary', fg: 'color.text.secondary', border: 'color.border.subtle', accent: 'color.text.tertiary' },
  primary: { bg: 'color.primary.subtle', fg: 'color.primary.text', border: 'color.primary.border', accent: 'color.primary' },
  success: { bg: 'color.success.subtle', fg: 'color.success.text', border: 'color.success.border', accent: 'color.success' },
  warning: { bg: 'color.warning.subtle', fg: 'color.warning.text', border: 'color.warning.border', accent: 'color.warning' },
  danger: { bg: 'color.danger.subtle', fg: 'color.danger.text', border: 'color.danger.border', accent: 'color.danger' },
  information: { bg: 'color.information.subtle', fg: 'color.information.text', border: 'color.information.border', accent: 'color.information' },
};
