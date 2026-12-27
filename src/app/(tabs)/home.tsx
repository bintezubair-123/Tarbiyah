import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { TarbiyahLogo } from '@/components/brand';
import { AppText, Badge, Button, Card, ScreenContainer, UrduText } from '@/components/ui';
import { useAppState } from '@/context';
import { AGE_GROUP_OPTIONS, PARENTING_TOPICS } from '@/data';
import { Colors, Spacing } from '@/theme';

/**
 * Temporary Phase 3 landing screen so Sign Up → Onboarding → Home and
 * Login → Home flows can be verified end-to-end with the custom TarbiyahTabBar.
 * Will be replaced by the full Home Dashboard (Screen 9) in Phase 4.
 */
export default function HomePlaceholderScreen() {
  const {
    user,
    children,
    selectedInterests,
    settings,
    signOutLocal,
    resetAllData,
  } = useAppState();

  const interestLabels = selectedInterests
    .map((id) => PARENTING_TOPICS.find((t) => t.id === id)?.label)
    .filter(Boolean);

  const handleSignOut = () => {
    signOutLocal();
    router.replace('/(auth)/welcome');
  };

  const handleReset = async () => {
    await resetAllData();
    router.replace('/(auth)/welcome');
  };

  return (
    <ScreenContainer edges={['top', 'left', 'right']} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TarbiyahLogo size={40} />
        <View style={styles.headerText}>
          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            Assalam-o-Alaikum!
          </AppText>
          <AppText variant="headlineLg">Welcome, {user.fullName.split(' ')[0]}</AppText>
        </View>
      </View>

      <Card variant="mint" style={styles.card}>
        <Badge label="Phase 3 Complete" tone="white" icon="check_circle" />
        <AppText variant="titleLg" color={Colors.darkGreen}>
          Onboarding Saved Locally
        </AppText>
        <UrduText variant="urduTitle" color={Colors.primaryText}>
          ہر چھوٹا قدم محبت اور تربیت کی بنیاد ہے
        </UrduText>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          The full Home Dashboard (Screen 9) will be built in Phase 4. Below is your persisted
          AsyncStorage summary from Auth & Onboarding:
        </AppText>
      </Card>

      <Card variant="default" style={styles.card}>
        <AppText variant="titleMd">Saved Profile</AppText>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          Name: {user.fullName}
        </AppText>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          Email: {user.email}
        </AppText>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          Hijri Offset: {settings.hijriOffset} day(s)
        </AppText>
      </Card>

      <Card variant="default" style={styles.card}>
        <AppText variant="titleMd">Child Profiles ({children.length})</AppText>
        {children.length > 0 ? (
          children.map((child) => {
            const label =
              AGE_GROUP_OPTIONS.find((opt) => opt.id === child.ageGroup)?.label ?? child.ageGroup;
            return (
              <AppText key={child.id} variant="bodyMd" color={Colors.onSurfaceVariant}>
                • {label}
                {child.nickname ? ` — ${child.nickname}` : ''}
              </AppText>
            );
          })
        ) : (
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            No child profiles saved yet.
          </AppText>
        )}
      </Card>

      <Card variant="default" style={styles.card}>
        <AppText variant="titleMd">Selected Interests ({interestLabels.length})</AppText>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          {interestLabels.length > 0 ? interestLabels.join(', ') : 'None selected'}
        </AppText>
      </Card>

      <View style={styles.actions}>
        <Button
          variant="soft"
          icon="auto_awesome"
          label="Open UI Component Showcase"
          onPress={() => router.push('/ui-showcase')}
        />
        <Button
          variant="secondary"
          icon="logout"
          label="Log Out (Back to Welcome)"
          onPress={handleSignOut}
        />
        <Button
          variant="ghost"
          label="Reset Saved Onboarding Data"
          onPress={() => {
            void handleReset();
          }}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: Spacing.sm,
    gap: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: Spacing.sm,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  card: {
    gap: Spacing.sm,
  },
  actions: {
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
});
