import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ProgressBar } from '@/components/features';
import { AppIcon, AppText, Button, Card, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { PARENTING_TOPICS } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';
import type { ParentingTopicId } from '@/types';

const TONE_BG = {
  mint: Colors.softMint,
  terracotta: Colors.terracottaTint,
  gold: Colors.goldTint,
  lavender: Colors.lavender,
} as const;

/**
 * Screen 7: Parenting Interests (Onboarding Step 2 of 2)
 * Multi-select parenting topics persisted to AppStateContext + AsyncStorage.
 */
export default function ParentingInterestsScreen() {
  const { selectedInterests, setSelectedInterests } = useAppState();

  const [draftTopics, setDraftTopics] = useState<ParentingTopicId[]>(
    selectedInterests.length > 0
      ? selectedInterests
      : ['child-behaviour', 'islamic-parenting']
  );
  const [errorText, setErrorText] = useState<string | undefined>();

  const toggleTopic = (id: ParentingTopicId) => {
    setErrorText(undefined);
    setDraftTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFinish = () => {
    if (draftTopics.length === 0) {
      setErrorText('Please choose at least one topic to personalize your feed.');
      return;
    }
    setSelectedInterests(draftTopics);
    router.push('/(auth)/onboarding/complete');
  };

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.container}>
      <View style={styles.topSection}>
        {/* Onboarding Step Header */}
        <View style={styles.stepHeader}>
          <Button
            variant="icon"
            icon="arrow_back"
            onPress={() => router.back()}
            accessibilityLabel="Go back"
            style={styles.backButton}
          />
          <View style={styles.progressWrap}>
            <ProgressBar progress={1} height={6} />
          </View>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            Step 2 of 2
          </AppText>
        </View>

        <View style={styles.titleBlock}>
          <AppText variant="headlineLg">What Would You Like to Learn?</AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant}>
            Choose topics that matter most to your family right now.
          </AppText>
        </View>

        <View style={styles.optionsList}>
          {PARENTING_TOPICS.map((topic) => {
            const isSelected = draftTopics.includes(topic.id);
            return (
              <Card
                key={topic.id}
                variant={isSelected ? 'selected' : 'default'}
                onPress={() => toggleTopic(topic.id)}
                accessibilityLabel={topic.label}
                style={styles.optionCard}>
                <View style={styles.optionLeft}>
                  <View
                    style={[
                      styles.iconTile,
                      { backgroundColor: isSelected ? Colors.white : TONE_BG[topic.tone] },
                    ]}>
                    <AppIcon name={topic.icon} size={22} color={Colors.darkGreen} />
                  </View>
                  <AppText variant="titleMd" color={Colors.primaryText} style={styles.flex}>
                    {topic.label}
                  </AppText>
                </View>

                <AppIcon
                  name={isSelected ? 'check_circle' : 'radio_button_unchecked'}
                  size={24}
                  color={isSelected ? Colors.darkGreen : Colors.secondaryText}
                />
              </Card>
            );
          })}
        </View>

        {errorText ? (
          <AppText variant="labelSm" color={Colors.error}>
            {errorText}
          </AppText>
        ) : null}
      </View>

      <View style={styles.footer}>
        <Button variant="primary" label="Finish Setup" onPress={handleFinish} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'space-between',
    gap: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  topSection: {
    gap: Spacing.md,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: Spacing.sm,
  },
  backButton: {
    width: 44,
    height: 44,
  },
  progressWrap: {
    flex: 1,
  },
  titleBlock: {
    gap: Spacing.xs,
  },
  optionsList: {
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    minHeight: 68,
  },
  optionLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: {
    flex: 1,
  },
  footer: {
    paddingTop: Spacing.xs,
  },
});
