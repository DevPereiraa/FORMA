import type { ComponentType } from 'react';
import { useParams } from 'react-router-dom';
import NotFound from '../NotFound';
import { Breakpoints } from './Breakpoints';
import { Colors } from './Colors';
import { Grid } from './Grid';
import { Motion } from './Motion';
import { Radius } from './Radius';
import { Shadows } from './Shadows';
import { Spacing } from './Spacing';
import { Typography } from './Typography';

const pages: Record<string, ComponentType> = { colors: Colors, typography: Typography, spacing: Spacing, grid: Grid, radius: Radius, shadows: Shadows, motion: Motion, breakpoints: Breakpoints };

export default function Foundations() {
  const Page = pages[useParams().id ?? ''] ?? NotFound;
  return <Page />;
}
