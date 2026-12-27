import type { Recipe, Slots } from './types';

const buttonVariants: Record<string, Slots> = {
  primary: {
    bg: 'color.primary', 'bg:hover': 'color.primary.hover', 'bg:active': 'color.primary.active',
    fg: 'color.text.onPrimary', border: 'color.primary', 'border:hover': 'color.primary.hover',
  },
  secondary: {
    bg: 'color.surface.primary', 'bg:hover': 'color.surface.hover', 'bg:active': 'color.surface.active',
    fg: 'color.text.primary', border: 'color.border.default', shadow: 'shadow.level.1',
  },
  tertiary: {
    bg: 'color.primary.subtle', 'bg:hover': 'color.primary.subtleHover', 'bg:active': 'color.primary.border',
    fg: 'color.primary.text', border: 'color.primary.subtle',
  },
  ghost: {
    'bg:hover': 'color.surface.hover', 'bg:active': 'color.surface.active', fg: 'color.text.primary',
  },
  destructive: {
    bg: 'color.danger', 'bg:hover': 'color.danger.hover', 'bg:active': 'color.danger.active',
    fg: 'color.text.onPrimary', border: 'color.danger', 'border:hover': 'color.danger.hover',
  },
  link: { fg: 'color.primary.text', 'fg:hover': 'color.primary.hover' },
};

const disabled: Slots = { 'bg:disabled': 'color.surface.tertiary', 'fg:disabled': 'color.text.disabled', focus: 'color.border.focus' };

export const actionRecipes = {
  button: {
    base: { ...disabled, borderWidth: 'border.width.thin', duration: 'motion.duration.fast', easing: 'motion.easing.standard' },
    by: {
      variant: buttonVariants,
      size: {
        small: { height: 'size.control.small', paddingX: 'spacing.12', gap: 'spacing.4', radius: 'radius.small', font: 'typography.button.small', iconSize: 'size.icon.small' },
        medium: { height: 'size.control.medium', paddingX: 'spacing.16', gap: 'spacing.8', radius: 'radius.medium', font: 'typography.button', iconSize: 'size.icon.medium' },
        large: { height: 'size.control.large', paddingX: 'spacing.24', gap: 'spacing.8', radius: 'radius.large', font: 'typography.button', iconSize: 'size.icon.medium' },
      },
    },
  },
  'icon-button': {
    base: { ...disabled, borderWidth: 'border.width.thin', duration: 'motion.duration.fast', easing: 'motion.easing.standard' },
    by: {
      variant: {
        primary: buttonVariants.primary, secondary: buttonVariants.secondary,
        ghost: { ...buttonVariants.ghost, fg: 'color.text.secondary', 'fg:hover': 'color.text.primary' },
        destructive: { 'bg:hover': 'color.danger.subtle', fg: 'color.danger.text' },
      },
      size: {
        small: { height: 'size.control.small', width: 'size.control.small', radius: 'radius.small', iconSize: 'size.icon.medium' },
        medium: { height: 'size.control.medium', width: 'size.control.medium', radius: 'radius.medium', iconSize: 'size.icon.medium' },
        large: { height: 'size.control.large', width: 'size.control.large', radius: 'radius.large', iconSize: 'size.icon.large' },
      },
    },
  },
  'button-group': {
    base: {
      fg: 'color.text.secondary', 'fg:hover': 'color.text.primary', 'fg:selected': 'color.text.primary', 'fg:disabled': 'color.text.disabled',
      focus: 'color.border.focus', borderWidth: 'border.width.thin', gap: 'spacing.8',
    },
    by: {
      variant: {
        outlined: { bg: 'color.surface.primary', 'bg:hover': 'color.surface.hover', 'bg:selected': 'color.surface.tertiary', border: 'color.border.default' },
        segmented: { bg: 'color.surface.tertiary', 'bg:selected': 'color.surface.raised', shadow: 'shadow.level.1', padding: 'spacing.4' },
      },
      size: {
        small: { height: 'size.control.small', paddingX: 'spacing.12', radius: 'radius.small', font: 'typography.button.small' },
        medium: { height: 'size.control.medium', paddingX: 'spacing.16', radius: 'radius.medium', font: 'typography.button' },
      },
    },
  },
  link: {
    base: { focus: 'color.border.focus', gap: 'spacing.4', radius: 'radius.xsmall', 'fg:disabled': 'color.text.disabled' },
    by: {
      variant: {
        default: { fg: 'color.primary.text', 'fg:hover': 'color.primary.hover' },
        subtle: { fg: 'color.text.secondary', 'fg:hover': 'color.text.primary' },
      },
      size: { small: { font: 'typography.body.small' }, medium: { font: 'typography.body.medium' }, large: { font: 'typography.body.large' } },
    },
  },
} satisfies Record<string, Recipe>;
