import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import { Badge, Button, Card, ScreenContainer, UrduText } from '@/components/ui';
import { Illustrations } from '@/constants/assets';
import { useAppState } from '@/context';
import { MOCK_ACTIVITIES } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 12: Daily Activities
 * Displays the warm play illustration, duration & age chips, Urdu step-by-step instructions,
 * and CTA navigating to Screen 13 (Activity Completion / Reflection).
 */
export default function DailyActivityScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isActivityCompleted } = useAppState();

  const activity = MOCK_ACTIVITIES.find((item) => item.id === id) ?? MOCK_ACTIVITIES[0];
  const alreadyCompleted = isActivityCompleted(activity.id);

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      <AppHeader showBack title="Today's Activity" onBack={() => router.back()} />

      <View style={styles.heroFrame}>
        <Image
          source={Illustrations[activity.illustration]}
          style={styles.heroImage}
          contentFit="cover"
          transition={200}
          accessibilityLabel={activity.titleUrdu}
        />
      </View>

      <View style={styles.metaRow}>
        <Badge label={`${activity.durationMinutes} minutes`} tone="mint" icon="schedule" />
        <Badge label={activity.ageRangeLabel} tone="gold" icon="child_care" />
      </View>

      <Card variant="default" style={styles.stepsCard}>
        <UrduText variant="urduHeadline" color={Colors.primaryText}>
          {activity.titleUrdu}
        </UrduText>

        <View style={styles.stepsList}>
          {activity.stepsUrdu.map((step, index) => (
            <UrduText key={`step-${index}`} variant="urduBody" color={Colors.primaryText}>
              {step}
            </UrduText>
          ))}
        </View>
      </Card>

      <View style={styles.footer}>
        <Button
          variant="primary"
          icon={alreadyCompleted ? 'check_circle' : 'play_arrow'}
          label={alreadyCompleted ? 'Add Another Reflection' : 'Start Activity'}
          onPress={() =>
            router.push({
              pathname: '/activity/complete',
              params: { id: activity.id },
            })
          }
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  heroFrame: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Colors.terracottaTint,
    borderWidth: 1,
    borderColor: Colors.outlineWarm,
  },
  heroImage: {
    width: '100%',
    height: 196,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  stepsCard: {
    gap: Spacing.md,
  },
  stepsList: {
    gap: 12,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: Spacing.sm,
  },
});
