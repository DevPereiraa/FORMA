export const fontFamilies = {
  sans: "'Geist Variable', ui-sans-serif, system-ui, sans-serif",
  mono: "'Geist Mono Variable', ui-monospace, 'SF Mono', Consolas, monospace",
} as const;

export const fontWeights = { regular: 400, medium: 500, semibold: 600 } as const;
export const fontSizes = [11, 12, 13, 14, 16, 18, 20, 24, 30, 38, 56] as const;

export interface TextStyle {
  family: keyof typeof fontFamilies;
  size: (typeof fontSizes)[number];
  line: number;
  weight: keyof typeof fontWeights;
  /** em */
  tracking: number;
  uppercase?: boolean;
}

const define = <K extends string>(map: Record<K, TextStyle>) => map;

export const textStyles = define({
  'typography.display': { family: 'sans', size: 56, line: 60, weight: 'semibold', tracking: -0.04 },
  'typography.heading.xxlarge': { family: 'sans', size: 38, line: 44, weight: 'semibold', tracking: -0.03 },
  'typography.heading.xlarge': { family: 'sans', size: 30, line: 36, weight: 'semibold', tracking: -0.025 },
  'typography.heading.large': { family: 'sans', size: 24, line: 32, weight: 'semibold', tracking: -0.02 },
  'typography.heading.medium': { family: 'sans', size: 20, line: 28, weight: 'semibold', tracking: -0.015 },
  'typography.heading.small': { family: 'sans', size: 16, line: 24, weight: 'semibold', tracking: -0.01 },
  'typography.heading.xsmall': { family: 'sans', size: 14, line: 20, weight: 'semibold', tracking: -0.005 },
  'typography.body.large': { family: 'sans', size: 16, line: 26, weight: 'regular', tracking: 0 },
  'typography.body.medium': { family: 'sans', size: 14, line: 22, weight: 'regular', tracking: 0 },
  'typography.body.small': { family: 'sans', size: 13, line: 20, weight: 'regular', tracking: 0 },
  'typography.label.medium': { family: 'sans', size: 14, line: 20, weight: 'medium', tracking: 0 },
  'typography.label.small': { family: 'sans', size: 12, line: 16, weight: 'medium', tracking: 0 },
  'typography.button': { family: 'sans', size: 14, line: 20, weight: 'medium', tracking: 0 },
  'typography.button.small': { family: 'sans', size: 13, line: 16, weight: 'medium', tracking: 0 },
  'typography.caption': { family: 'sans', size: 12, line: 16, weight: 'regular', tracking: 0 },
  'typography.overline': { family: 'sans', size: 11, line: 16, weight: 'semibold', tracking: 0.06, uppercase: true },
  'typography.code': { family: 'mono', size: 13, line: 20, weight: 'regular', tracking: 0 },
});

export type TextStyleName = keyof typeof textStyles;

/** Heading roles as they appear in documentation. */
export const textStyleRoles: Record<TextStyleName, string> = {
  'typography.display': 'Display',
  'typography.heading.xxlarge': 'Heading 1',
  'typography.heading.xlarge': 'Heading 2',
  'typography.heading.large': 'Heading 3',
  'typography.heading.medium': 'Heading 4',
  'typography.heading.small': 'Heading 5',
  'typography.heading.xsmall': 'Heading 6',
  'typography.body.large': 'Body Large',
  'typography.body.medium': 'Body Medium',
  'typography.body.small': 'Body Small',
  'typography.label.medium': 'Label Medium',
  'typography.label.small': 'Label Small',
  'typography.button': 'Button',
  'typography.button.small': 'Button Small',
  'typography.caption': 'Caption',
  'typography.overline': 'Overline',
  'typography.code': 'Code',
};
