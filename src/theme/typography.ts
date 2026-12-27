import { Platform, type TextStyle } from 'react-native';

/**
 * Exact font family keys loaded via `expo-font` in `src/app/_layout.tsx`.
 *
 * IMPORTANT (Android):
 * Always reference the exact weight-specific fontFamily string below and
 * omit `fontWeight` on custom Google Fonts to prevent Android faux-bolding
 * or fallback to the system Roboto font.
 */
export const FontFamilies = {
  // English UI (LTR)
  nunitoMedium: 'Nunito_500Medium',
  nunitoSemiBold: 'Nunito_600SemiBold',
  nunitoBold: 'Nunito_700Bold',
  nunitoExtraBold: 'Nunito_800ExtraBold',

  // Urdu Content (RTL)
  urduRegular: 'NotoNastaliqUrdu_400Regular',
  urduBold: 'NotoNastaliqUrdu_700Bold',
} as const;

export type FontFamilyKey = keyof typeof FontFamilies;

/**
 * English UI typography scale (Nunito, LTR).
 * Mirrors `design_reference/tarbiyah_design_system.md`.
 */
export const EnglishTypography = {
  displayLg: {
    fontFamily: FontFamilies.nunitoExtraBold,
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.3,
  },
  headlineLg: {
    fontFamily: FontFamilies.nunitoExtraBold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  headlineMd: {
    fontFamily: FontFamilies.nunitoBold,
    fontSize: 20,
    lineHeight: 28,
    letterSpacing: -0.1,
  },
  titleLg: {
    fontFamily: FontFamilies.nunitoBold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: 0,
  },
  titleMd: {
    fontFamily: FontFamilies.nunitoBold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0,
  },
  bodyLg: {
    fontFamily: FontFamilies.nunitoMedium,
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: 0,
  },
  bodyMd: {
    fontFamily: FontFamilies.nunitoMedium,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
  },
  labelLg: {
    fontFamily: FontFamilies.nunitoBold,
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  labelMd: {
    fontFamily: FontFamilies.nunitoBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  labelSm: {
    fontFamily: FontFamilies.nunitoSemiBold,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.2,
  },
} satisfies Record<string, TextStyle>;

/**
 * Urdu parenting content typography scale (Noto Nastaliq Urdu, local RTL).
 *
 * Nastaliq requires generous line-height (2.1–2.3×) and Android font padding
 * so tall ascenders, diacritics, and deep descenders never clip.
 * We intentionally do NOT call `I18nManager.forceRTL(true)` globally.
 */
const urduBaseStyle: TextStyle = {
  textAlign: 'right',
  writingDirection: 'rtl',
  letterSpacing: 0,
  ...Platform.select({
    android: {
      includeFontPadding: true,
    },
    default: {},
  }),
};

export const UrduTypography = {
  urduHeadline: {
    ...urduBaseStyle,
    fontFamily: FontFamilies.urduBold,
    fontSize: 20,
    lineHeight: 42,
  },
  urduTitle: {
    ...urduBaseStyle,
    fontFamily: FontFamilies.urduBold,
    fontSize: 17,
    lineHeight: 36,
  },
  urduBody: {
    ...urduBaseStyle,
    fontFamily: FontFamilies.urduRegular,
    fontSize: 15,
    lineHeight: 34,
  },
  urduCaption: {
    ...urduBaseStyle,
    fontFamily: FontFamilies.urduRegular,
    fontSize: 13,
    lineHeight: 28,
  },
} satisfies Record<string, TextStyle>;

export const Typography = {
  ...EnglishTypography,
  ...UrduTypography,
} as const;

export type EnglishTextVariant = keyof typeof EnglishTypography;
export type UrduTextVariant = keyof typeof UrduTypography;
export type TextVariant = keyof typeof Typography;
