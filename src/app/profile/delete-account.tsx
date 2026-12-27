import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import { AppIcon, AppText, Button, Card, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 24: Delete Account Confirmation
 * Clears local AsyncStorage mock account data ONLY after explicit confirmation tap.
 */
export default function DeleteAccountScreen() {
  const { resetAllData } = useAppState();

  const handleConfirmDelete = async () => {
    await resetAllData();
    router.replace('/(auth)/welcome');
  };

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      <AppHeader showBack title="Delete Account" onBack={() => router.back()} />

      <View style={styles.centerBlock}>
        <View style={styles.warningCircle}>
          <AppIcon name="warning" size={32} color={Colors.error} />
        </View>

        <AppText variant="headlineLg" style={styles.centerText}>
          Are you sure you want to leave?
        </AppText>

        <Card variant="warning" style={styles.warningCard}>
          <AppText variant="bodyLg" color={Colors.onErrorContainer}>
            Deleting your account is permanent. Your saved Urdu articles, activity progress, child
            age preferences, and community posts will be permanently removed.
          </AppText>
        </Card>
      </View>

      <View style={styles.footer}>
        <Button
          variant="secondary"
          label="Keep My Account"
          onPress={() => router.back()}
        />
        <Button
          variant="danger"
          label="Permanently Delete Account"
          onPress={() => {
            void handleConfirmDelete();
          }}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    gap: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  centerBlock: {
    alignItems: 'center',
    gap: Spacing.md,
    paddingTop: Spacing.lg,
  },
  warningCircle: {
    width: 68,
    height: 68,
    borderRadius: Radii.full,
    backgroundColor: Colors.errorContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerText: {
    textAlign: 'center',
  },
  warningCard: {
    alignSelf: 'stretch',
  },
  footer: {
    gap: 12,
  },
});
