import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText, Badge, Button, ScreenContainer } from '@/components/ui';
import { Illustrations } from '@/constants/assets';
import { useAppState } from '@/context';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 8: Onboarding Complete
 * Displays Setup Complete badge, arched growing tree illustration, welcoming message,
 * marks onboarding complete in AsyncStorage, and navigates cleanly to Home.
 */
export default function OnboardingCompleteScreen() {
  const { completeOnboarding } = useAppState();

  const handleGoHome = () => {
    completeOnboarding();
    router.replace('/(tabs)/home');
  };

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.container}>
      <View style={styles.badgeWrap}>
        <Badge label="Setup Complete" tone="gold" icon="auto_awesome" />
      </View>

      <View style={styles.centerContent}>
        <View style={styles.illustrationFrame}>
          <Image
            source={Illustrations.onboardingTreeArch}
            style={styles.illustration}
            contentFit="contain"
            transition={220}
            accessibilityLabel="A growing green tree framed inside a golden Islamic arch"
          />
        </View>

        <View style={styles.copyBlock}>
          <AppText variant="headlineLg" color={Colors.primaryText} style={styles.centerText}>
            You&apos;re All Set!
          </AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant} style={styles.centerText}>
            Your personalized daily Urdu guides, Islamic parenting wisdom, and mother&apos;s
            community are ready.
          </AppText>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          variant="primary"
          label="Go to Home"
          trailingIcon="arrow_forward"
          onPress={handleGoHome}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingVertical: Spacing.lg,
    gap: Spacing.lg,
  },
  badgeWrap: {
    alignItems: 'center',
    paddingTop: Spacing.sm,
  },
  centerContent: {
    alignItems: 'center',
    gap: Spacing.lg,
  },
  illustrationFrame: {
    width: '100%',
    maxWidth: 280,
    aspectRatio: 1,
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
    paddingBottom: Spacing.sm,
  },
});
