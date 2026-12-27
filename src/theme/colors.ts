/**
 * Tarbiyah Design System Color Tokens
 * Source: design_reference/tarbiyah_design_system.md
 *
 * Note on primary button contrast:
 * The design system lists `primary-green` (#138B46) as the brand accent and
 * `dark-green` (#245B37) for deep olive accents. Across all 25 Stitch screens,
 * primary CTA buttons use `darkGreen` (#245B37) with `#FFFFFF` text for
 * high contrast and warmth, while `primaryGreen` (#138B46) is used for active
 * selection borders, progress bar fills, checkmarks, and notification dots.
 */

export const Colors = {
  // Brand & Accents
  primaryGreen: '#138B46',
  darkGreen: '#245B37',
  softMint: '#EAF5EC',
  warmCream: '#FFF9EF',
  mutedGold: '#D6B56D',
  goldTint: '#FBF4E2',
  softTerracotta: '#E9A18D',
  terracottaTint: '#FCEEE9',
  sunshineYellow: '#F6C85F',
  softCoral: '#FF9D91',
  lavender: '#E8E5FA',
  coralTint: '#FFEDEA',
  yellowTint: '#FFEFD3',

  // Neutrals
  white: '#FFFFFF',
  primaryText: '#26352C',
  secondaryText: '#78847B',
  onSurfaceVariant: '#67716A',
  outlineSubtle: '#D9E6D7',
  outlineWarm: '#EDE4D3',

  // Semantic
  success: '#138B46',
  onSuccess: '#0B0B0B',
  warning: '#B38B27',
  onWarning: '#2A2A2A',
  error: '#B91D20',
  onError: '#FFFFFF',
  errorContainer: '#FFEDEA',
  onErrorContainer: '#690007',
} as const;

export const SemanticColors = {
  background: Colors.warmCream,
  surface: Colors.white,
  surfaceMint: Colors.softMint,
  surfaceGold: Colors.goldTint,
  surfaceTerracotta: Colors.terracottaTint,
  surfaceLavender: Colors.lavender,
  surfaceCoral: Colors.coralTint,
  surfaceYellow: Colors.yellowTint,

  text: Colors.primaryText,
  textSecondary: Colors.secondaryText,
  textMuted: Colors.onSurfaceVariant,
  textInverse: Colors.white,

  primary: Colors.primaryGreen,
  primaryButton: Colors.darkGreen,
  onPrimary: '#0B0B0B',
  onPrimaryButton: Colors.white,
  primaryContainer: Colors.softMint,
  onPrimaryContainer: Colors.darkGreen,

  border: Colors.outlineSubtle,
  borderWarm: Colors.outlineWarm,
  borderActive: Colors.primaryGreen,

  danger: Colors.error,
  onDanger: Colors.onError,
  dangerSurface: Colors.errorContainer,
  onDangerSurface: Colors.onErrorContainer,
} as const;

export type ColorToken = keyof typeof Colors;
export type SemanticColorToken = keyof typeof SemanticColors;
