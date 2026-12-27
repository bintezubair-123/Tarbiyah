import { Platform, type ViewStyle } from 'react-native';

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  pageMargin: 16,
  section: 24,
} as const;

export const Radii = {
  sm: 8,
  default: 12,
  md: 16,
  lg: 20,
  xl: 24,
  full: 9999,
} as const;

export const Layout = {
  minTouchTarget: 48,
  primaryButtonHeight: 52,
  inputHeight: 52,
  headerHeight: 56,
  tabBarHeight: 72,
  maxContentWidth: 480,
} as const;

export const Motion = {
  stateChangeMs: 120,
  surfaceEnterMs: 240,
  surfaceExitMs: 160,
} as const;

/**
 * Subtle warm-tinted ambient elevation matching:
 * `0 4px 16px rgba(38, 53, 44, 0.06)`
 */
export const Shadows = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#26352C',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 16,
    },
    android: {
      elevation: 2,
    },
    default: {
      boxShadow: '0px 4px 16px rgba(38, 53, 44, 0.06)',
    },
  }) ?? {},
  tabBar: Platform.select<ViewStyle>({
    ios: {
      shadowColor: '#26352C',
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: 0.05,
      shadowRadius: 12,
    },
    android: {
      elevation: 8,
    },
    default: {
      boxShadow: '0px -2px 12px rgba(38, 53, 44, 0.05)',
    },
  }) ?? {},
} as const;
