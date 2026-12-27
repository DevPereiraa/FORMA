import { menuSlots } from './shared';
import type { Recipe, Slots } from './types';

const item: Slots = { fg: 'color.text.secondary', 'fg:hover': 'color.text.primary', focus: 'color.border.focus' };

export const navigationRecipes = {
  tabs: {
    base: { ...item, 'fg:selected': 'color.text.primary', 'fg:disabled': 'color.text.disabled', countBg: 'color.surface.tertiary', duration: 'motion.duration.normal', easing: 'motion.easing.standard' },
    by: {
      variant: {
        underline: { border: 'color.border.subtle', indicator: 'color.primary', indicatorWidth: 'border.width.thick' },
        pill: { 'bg:hover': 'color.surface.hover', 'bg:selected': 'color.surface.tertiary', radius: 'radius.full' },
        enclosed: { bg: 'color.surface.tertiary', 'bg:selected': 'color.surface.raised', radius: 'radius.medium', padding: 'spacing.4', shadow: 'shadow.level.1' },
      },
      size: { small: { height: 'size.control.small', paddingX: 'spacing.12', font: 'typography.button.small' }, medium: { height: 'size.control.medium', paddingX: 'spacing.16', font: 'typography.button' } },
    },
  },
  breadcrumbs: {
    base: { ...item, current: 'color.text.primary', separator: 'color.text.tertiary', gap: 'spacing.8', radius: 'radius.xsmall' },
    by: { size: { small: { font: 'typography.caption' }, medium: { font: 'typography.body.medium' } } },
  },
  pagination: {
    base: { ...item, 'bg:hover': 'color.surface.hover', 'bg:selected': 'color.primary.subtle', 'fg:selected': 'color.primary.text', 'fg:disabled': 'color.text.disabled', gap: 'spacing.4', summary: 'color.text.secondary' },
    by: {
      size: {
        small: { height: 'size.control.small', radius: 'radius.small', font: 'typography.button.small' }, medium: { height: 'size.control.medium', radius: 'radius.medium', font: 'typography.button' },
      },
    },
  },
  'sidebar-navigation': {
    base: {
      ...item, bg: 'color.background.secondary', border: 'color.border.subtle', 'bg:hover': 'color.surface.hover', 'bg:selected': 'color.surface.active', 'fg:selected': 'color.text.primary',
      heading: 'color.text.tertiary', headingFont: 'typography.label.small', font: 'typography.label.medium', radius: 'radius.medium', height: 'size.control.medium', gap: 'spacing.12', padding: 'spacing.12',
    },
  },
  'top-navigation': {
    base: { focus: 'color.border.focus', font: 'typography.label.medium', height: 'spacing.64', paddingX: 'spacing.24', gap: 'spacing.24', radius: 'radius.small' },
    by: {
      variant: {
        default: { bg: 'color.surface.primary', border: 'color.border.subtle', fg: 'color.text.secondary', 'fg:hover': 'color.text.primary', 'fg:selected': 'color.text.primary' },
        inverse: { bg: 'color.surface.inverse', border: 'color.surface.inverse', fg: 'color.text.disabled', 'fg:hover': 'color.text.inverse', 'fg:selected': 'color.text.inverse' },
      },
    },
  },
  'tab-bar': {
    base: { bg: 'color.surface.primary', border: 'color.border.subtle', fg: 'color.text.tertiary', 'fg:selected': 'color.primary.text', focus: 'color.border.focus', font: 'typography.label.small', gap: 'spacing.4', paddingY: 'spacing.8', iconSize: 'spacing.24' },
  },
  'dropdown-menu': {
    base: { ...menuSlots, danger: 'color.danger.text', 'dangerBg:hover': 'color.danger.subtle', heading: 'color.text.tertiary', headingFont: 'typography.label.small', offset: 'spacing.4', duration: 'motion.duration.fast' },
  },
  stepper: {
    base: {
      complete: 'color.primary', current: 'color.primary', upcoming: 'color.border.default', line: 'color.border.default', mark: 'color.text.onPrimary', fg: 'color.text.primary', 'fg:upcoming': 'color.text.tertiary',
      description: 'color.text.secondary', font: 'typography.label.medium', descriptionFont: 'typography.caption', radius: 'radius.full', gap: 'spacing.12', focus: 'color.border.focus',
    },
    by: { size: { small: { markerSize: 'spacing.24' }, medium: { markerSize: 'spacing.32' } } },
  },
} satisfies Record<string, Recipe>;
