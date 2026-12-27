import type { PrimitiveColorName } from './primitives';

type Value = PrimitiveColorName | `rgba(${string})`;
type Pair = readonly [light: Value, dark: Value];

const define = <K extends string>(map: Record<K, Pair>) => map;

/** Semantic colors. Each one maps to a primitive per theme; components only use these. */
export const semanticColors = define({
  'color.primary': ['color.primary.600', 'color.primary.500'],
  'color.primary.hover': ['color.primary.700', 'color.primary.600'],
  'color.primary.active': ['color.primary.800', 'color.primary.700'],
  'color.primary.subtle': ['color.primary.50', 'color.primary.950'],
  'color.primary.subtleHover': ['color.primary.100', 'color.primary.900'],
  'color.primary.border': ['color.primary.200', 'color.primary.800'],
  'color.primary.text': ['color.primary.700', 'color.primary.300'],

  'color.secondary': ['color.secondary.600', 'color.secondary.400'],
  'color.secondary.subtle': ['color.secondary.50', 'color.secondary.950'],
  'color.secondary.text': ['color.secondary.700', 'color.secondary.300'],

  'color.success': ['color.success.600', 'color.success.400'],
  'color.success.subtle': ['color.success.50', 'color.success.950'],
  'color.success.border': ['color.success.200', 'color.success.800'],
  'color.success.text': ['color.success.700', 'color.success.300'],

  'color.warning': ['color.warning.500', 'color.warning.400'],
  'color.warning.subtle': ['color.warning.50', 'color.warning.950'],
  'color.warning.border': ['color.warning.200', 'color.warning.800'],
  'color.warning.text': ['color.warning.700', 'color.warning.300'],

  'color.danger': ['color.danger.600', 'color.danger.600'],
  'color.danger.hover': ['color.danger.700', 'color.danger.700'],
  'color.danger.active': ['color.danger.800', 'color.danger.800'],
  'color.danger.subtle': ['color.danger.50', 'color.danger.950'],
  'color.danger.border': ['color.danger.200', 'color.danger.800'],
  'color.danger.text': ['color.danger.700', 'color.danger.300'],

  'color.information': ['color.information.600', 'color.information.400'],
  'color.information.subtle': ['color.information.50', 'color.information.950'],
  'color.information.border': ['color.information.200', 'color.information.800'],
  'color.information.text': ['color.information.700', 'color.information.300'],

  'color.background.primary': ['color.neutral.0', 'color.neutral.950'],
  'color.background.secondary': ['color.neutral.50', 'color.neutral.1000'],
  'color.background.canvas': ['color.neutral.100', 'color.neutral.1000'],

  'color.surface.primary': ['color.neutral.0', 'color.neutral.900'],
  'color.surface.secondary': ['color.neutral.50', 'color.neutral.850'],
  'color.surface.tertiary': ['color.neutral.100', 'color.neutral.800'],
  'color.surface.hover': ['color.neutral.100', 'color.neutral.800'],
  'color.surface.active': ['color.neutral.200', 'color.neutral.700'],
  'color.surface.raised': ['color.neutral.0', 'color.neutral.850'],
  'color.surface.inverse': ['color.neutral.900', 'color.neutral.100'],
  'color.surface.overlay': ['rgba(17, 19, 24, 0.44)', 'rgba(0, 0, 0, 0.62)'],

  'color.border.subtle': ['color.neutral.200', 'color.neutral.800'],
  'color.border.default': ['color.neutral.300', 'color.neutral.700'],
  'color.border.strong': ['color.neutral.500', 'color.neutral.400'],
  'color.border.focus': ['color.primary.500', 'color.primary.400'],

  'color.text.primary': ['color.neutral.950', 'color.neutral.50'],
  'color.text.secondary': ['color.neutral.600', 'color.neutral.300'],
  'color.text.tertiary': ['color.neutral.500', 'color.neutral.400'],
  'color.text.disabled': ['color.neutral.400', 'color.neutral.600'],
  'color.text.inverse': ['color.neutral.0', 'color.neutral.950'],
  'color.text.onPrimary': ['color.neutral.0', 'color.neutral.0'],

  'color.chart.1': ['color.primary.500', 'color.primary.400'],
  'color.chart.2': ['color.warning.500', 'color.warning.600'],
  'color.chart.3': ['color.secondary.500', 'color.secondary.500'],
  'color.chart.grid': ['color.neutral.200', 'color.neutral.800'],
});

export type SemanticColorName = keyof typeof semanticColors;
