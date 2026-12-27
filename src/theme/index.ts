import {
  Colors,
  SemanticColors,
  type ColorToken,
  type SemanticColorToken,
} from './colors';
import { Layout, Motion, Radii, Shadows, Spacing } from './spacing';
import {
  EnglishTypography,
  FontFamilies,
  Typography,
  UrduTypography,
  type EnglishTextVariant,
  type FontFamilyKey,
  type TextVariant,
  type UrduTextVariant,
} from './typography';

export {
  Colors,
  SemanticColors,
  FontFamilies,
  EnglishTypography,
  UrduTypography,
  Typography,
  Spacing,
  Radii,
  Layout,
  Motion,
  Shadows,
};

export type {
  ColorToken,
  SemanticColorToken,
  FontFamilyKey,
  EnglishTextVariant,
  UrduTextVariant,
  TextVariant,
};

export const TarbiyahTheme = {
  colors: Colors,
  semantic: SemanticColors,
  fonts: FontFamilies,
  typography: Typography,
  spacing: Spacing,
  radii: Radii,
  layout: Layout,
  motion: Motion,
  shadows: Shadows,
} as const;

export type AppTheme = typeof TarbiyahTheme;
