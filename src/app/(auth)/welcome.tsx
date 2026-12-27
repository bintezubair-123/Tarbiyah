import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { TarbiyahLogo } from '@/components/brand';
import { AppText, Button, ScreenContainer } from '@/components/ui';
import { Illustrations } from '@/constants/assets';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 2: Welcome Screen
 * Centered Tarbiyah header, arched mother-and-children illustration, encouraging headline,
 * primary "Get Started" CTA → Sign Up, and secondary "Log In" link.
 */
export default function WelcomeScreen() {
  return (
    <ScreenContainer scrollable contentContainerStyle={styles.container}>
      {/* Mini brand header */}
      <View style={styles.brandHeader}>
        <TarbiyahLogo size={32} showBud={false} />
        <AppText variant="titleLg" color={Colors.darkGreen}>
          Tarbiyah
        </AppText>
      </View>

      {/* Main focal area */}
      <View style={styles.centerContent}>
        <View style={styles.illustrationFrame}>
          <Image
            source={Illustrations.welcomeFamily}
            style={styles.illustration}
            contentFit="contain"
            transition={200}
            accessibilityLabel="Muslim mother reading with her two children"
          />
        </View>

        <View style={styles.copyBlock}>
          <AppText variant="headlineLg" color={Colors.primaryText} style={styles.centerText}>
            Every little step matters.
          </AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant} style={styles.centerText}>
            A happier Muslim parenting journey starts with small everyday moments.
          </AppText>
        </View>
      </View>

      {/* Bottom CTAs */}
      <View style={styles.footer}>
        <Button
          variant="primary"
          label="Get Started"
          onPress={() => router.push('/(auth)/signup')}
        />

        <View style={styles.loginRow}>
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            Already have an account?{' '}
          </AppText>
          <Pressable
            onPress={() => router.push('/(auth)/login')}
            hitSlop={8}
            accessibilityRole="link">
            <AppText variant="labelLg" color={Colors.darkGreen} style={styles.linkText}>
              Log In
            </AppText>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    gap: Spacing.lg,
  },
  brandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingTop: Spacing.xs,
  },
  centerContent: {
    alignItems: 'center',
    gap: Spacing.lg,
  },
  illustrationFrame: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Colors.warmCream,
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  copyBlock: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.sm,
  },
  centerText: {
    textAlign: 'center',
  },
  footer: {
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkText: {
    textDecorationLine: 'underline',
  },
});
