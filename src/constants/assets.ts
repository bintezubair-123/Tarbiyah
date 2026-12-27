import type { ImageSourcePropType } from 'react-native';

/**
 * Deduplicated Tarbiyah illustration assets extracted from `design_reference/`.
 * Always import static PNGs from here so screens stay lightweight and typed.
 */
export const Illustrations = {
  /** Screen 2: Welcome — Mother reading with two children under an Islamic arch */
  welcomeFamily: require('@/assets/images/illustrations/welcome-family.png'),
  /** Screens 9, 10, 11: Home, Library, Article Details — Mother listening attentively */
  articleListening: require('@/assets/images/illustrations/article-listening.png'),
  /** Screen 12: Daily Activities — Mother playing with two children on a woven rug */
  dailyActivityPlay: require('@/assets/images/illustrations/daily-activity-play.png'),
  /** Screen 8: Onboarding Complete — Growing tree inside an Islamic arch */
  onboardingTreeArch: require('@/assets/images/illustrations/onboarding-tree-arch.png'),
  /** Screen 13: Activity Completion — Golden crescent medallion with laurel wreath */
  activityMedallion: require('@/assets/images/illustrations/activity-medallion.png'),
} as const satisfies Record<string, ImageSourcePropType>;

export type IllustrationKey = keyof typeof Illustrations;
