import { router } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { IslamicStarMotif, TarbiyahLogo } from '@/components/brand';
import { ProgressBar } from '@/components/features';
import { AppIcon, AppText, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 1: Splash Screen
 * Warm Cream canvas with subtle geometric star & crescent accents, framed sprout mark,
 * Tarbiyah wordmark, calm tagline, slim progress indicator, and tap-to-continue.
 */
export default function SplashScreen() {
  const { isHydrated, hasCompletedOnboarding, isAuthenticated } = useAppState();
  const hasNavigatedRef = useRef(false);

  const navigateNext = useCallback(() => {
    if (!isHydrated || hasNavigatedRef.current) return;
    hasNavigatedRef.current = true;
    if (hasCompletedOnboarding && isAuthenticated) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/(auth)/welcome');
    }
  }, [hasCompletedOnboarding, isAuthenticated, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    const timer = setTimeout(navigateNext, 1800);
    return () => clearTimeout(timer);
  }, [isHydrated, navigateNext]);

  return (
    <ScreenContainer scrollable={false} backgroundColor={Colors.warmCream}>
      <Pressable
        onPress={navigateNext}
        accessibilityRole="button"
        accessibilityLabel="Continue to Tarbiyah"
        style={styles.pressable}>
        {/* Top decorative motifs */}
        <View style={styles.topRow}>
          <IslamicStarMotif size={44} variant="filled" />
          <View style={styles.crescentCircle}>
            <AppIcon name="dark_mode" size={20} color={Colors.darkGreen} />
          </View>
        </View>

        {/* Centered brand identity */}
        <View style={styles.centerBlock}>
          <TarbiyahLogo framed frameSize={96} />
          <AppText variant="displayLg" color={Colors.darkGreen} style={styles.brandTitle}>
            Tarbiyah
          </AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant} style={styles.tagline}>
            Growing Together, Every Day.
          </AppText>
        </View>

        {/* Footer indicator */}
        <View style={styles.footer}>
          <View style={styles.indicatorTrack}>
            <ProgressBar
              progress={0.5}
              height={5}
              trackColor={Colors.softMint}
              fillColor={Colors.primaryGreen}
            />
          </View>
          <AppText variant="labelMd" color={Colors.darkGreen}>
            Tap to continue
          </AppText>
        </View>
      </Pressable>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.xs,
  },
  crescentCircle: {
    width: 40,
    height: 40,
    borderRadius: Radii.full,
    backgroundColor: Colors.terracottaTint,
    borderWidth: 1,
    borderColor: Colors.softTerracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  brandTitle: {
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  tagline: {
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    gap: 12,
    paddingBottom: Spacing.lg,
  },
  indicatorTrack: {
    width: 96,
  },
});
