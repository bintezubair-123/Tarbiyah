import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import {
  AppText,
  Badge,
  Button,
  Card,
  InputField,
  ScreenContainer,
  UrduText,
} from '@/components/ui';
import { Illustrations } from '@/constants/assets';
import { useAppState } from '@/context';
import { MOCK_ACTIVITIES } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 13: Activity Completion & Reflection
 * Celebrates mindful parenting with golden medallion illustration, +Care Points badge,
 * optional RTL Urdu reflection note, and persists completion directly to Progress.
 */
export default function ActivityCompletionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { completeActivity } = useAppState();

  const activity = MOCK_ACTIVITIES.find((item) => item.id === id) ?? MOCK_ACTIVITIES[0];
  const [reflectionNote, setReflectionNote] = useState('');

  const handleMarkComplete = () => {
    completeActivity(activity.id, activity.carePoints, reflectionNote);
    router.replace('/(tabs)/progress');
  };

  return (
    <ScreenContainer keyboardAvoiding contentContainerStyle={styles.content}>
      <AppHeader showBack title="Activity Reflection" onBack={() => router.back()} />

      <View style={styles.celebrationBlock}>
        <View style={styles.medallionFrame}>
          <Image
            source={Illustrations.activityMedallion}
            style={styles.medallion}
            contentFit="contain"
            transition={220}
            accessibilityLabel="Golden crescent and star celebration medallion"
          />
        </View>

        <Badge label={`+${activity.carePoints} Care Points`} tone="gold" />

        <AppText variant="headlineLg" style={styles.centerText}>
          MashaAllah, Well Done!
        </AppText>
        <AppText variant="bodyLg" color={Colors.onSurfaceVariant} style={styles.centerText}>
          Small moments of attention build lifelong trust and barakah.
        </AppText>
      </View>

      <Card variant="default" style={styles.reflectionCard}>
        <AppText variant="labelMd" color={Colors.darkGreen}>
          Reflection Prompt
        </AppText>
        <UrduText variant="urduTitle" color={Colors.primaryText}>
          {activity.reflectionPromptUrdu}
        </UrduText>
        <InputField
          isUrdu
          multiline
          value={reflectionNote}
          onChangeText={setReflectionNote}
          placeholder="اپنے احساسات یہاں لکھیں (اختیاری)..."
          inputBackgroundColor={Colors.warmCream}
        />
      </Card>

      <View style={styles.footer}>
        <Button
          variant="primary"
          icon="check_circle"
          label="Mark Complete"
          onPress={handleMarkComplete}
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
  celebrationBlock: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  medallionFrame: {
    width: 172,
    height: 172,
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Colors.warmCream,
    marginBottom: Spacing.xs,
  },
  medallion: {
    width: '100%',
    height: '100%',
  },
  centerText: {
    textAlign: 'center',
    paddingHorizontal: Spacing.sm,
  },
  reflectionCard: {
    gap: 12,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: Spacing.sm,
  },
});
