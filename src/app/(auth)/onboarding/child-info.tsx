import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ProgressBar } from '@/components/features';
import {
  AppIcon,
  AppText,
  Button,
  Card,
  InputField,
  ScreenContainer,
} from '@/components/ui';
import { useAppState } from '@/context';
import { AGE_GROUP_OPTIONS } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';
import type { AgeGroupId, ChildProfile } from '@/types';

const TONE_BG = {
  gold: Colors.goldTint,
  lavender: Colors.lavender,
  terracotta: Colors.terracottaTint,
} as const;

/**
 * Screen 6: Child Information (Onboarding Step 1 of 2)
 * Privacy-first age group multi-selection (3–5, 6–8, 9–12) with optional nickname.
 * Saves selected age groups and creates/updates matching child profiles in AsyncStorage.
 */
export default function ChildInformationScreen() {
  const {
    selectedAgeGroups,
    setSelectedAgeGroups,
    children,
    addChild,
    updateChild,
    removeChild,
  } = useAppState();

  const [draftAges, setDraftAges] = useState<AgeGroupId[]>(
    selectedAgeGroups.length > 0 ? selectedAgeGroups : ['3-5']
  );
  const [nickname, setNickname] = useState(children[0]?.nickname ?? '');
  const [errorText, setErrorText] = useState<string | undefined>();

  const toggleAge = (id: AgeGroupId) => {
    setErrorText(undefined);
    setDraftAges((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (draftAges.length === 0) {
      setErrorText('Please select at least one age group to continue.');
      return;
    }

    setSelectedAgeGroups(draftAges);

    // Keep child profiles synchronized with selected age groups without requiring names/photos
    const existingByAge = new Map<AgeGroupId, ChildProfile>();
    for (const child of children) {
      if (!existingByAge.has(child.ageGroup)) {
        existingByAge.set(child.ageGroup, child);
      }
    }

    // Remove unselected age profiles created previously during onboarding
    for (const child of children) {
      if (!draftAges.includes(child.ageGroup)) {
        removeChild(child.id);
      }
    }

    const trimmedNickname = nickname.trim();
    draftAges.forEach((ageGroup, idx) => {
      const existing = existingByAge.get(ageGroup);
      const nickForThis = idx === 0 ? trimmedNickname || undefined : undefined;
      if (existing) {
        if (idx === 0) {
          updateChild(existing.id, { ageGroup, nickname: trimmedNickname });
        }
      } else {
        addChild(ageGroup, nickForThis);
      }
    });

    router.push('/(auth)/onboarding/interests');
  };

  return (
    <ScreenContainer
      scrollable
      keyboardAvoiding
      contentContainerStyle={styles.container}>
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
            <ProgressBar progress={0.5} height={6} />
          </View>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            Step 1 of 2
          </AppText>
        </View>

        <View style={styles.titleBlock}>
          <AppText variant="headlineLg">Tell Us About Your Little Ones</AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant}>
            Select all age groups that apply so we can tailor Urdu articles and activities. Child
            names are completely optional.
          </AppText>
        </View>

        {/* Age Group Selection Cards */}
        <View style={styles.optionsList}>
          {AGE_GROUP_OPTIONS.map((option) => {
            const isSelected = draftAges.includes(option.id);
            return (
              <Card
                key={option.id}
                variant={isSelected ? 'selected' : 'default'}
                onPress={() => toggleAge(option.id)}
                accessibilityLabel={`${option.label}: ${option.subtitle}`}
                style={styles.optionCard}>
                <View style={styles.optionLeft}>
                  <View style={[styles.iconTile, { backgroundColor: TONE_BG[option.tone] }]}>
                    <AppIcon name={option.icon} size={24} color={Colors.darkGreen} />
                  </View>
                  <View style={styles.optionText}>
                    <AppText variant="titleMd" color={Colors.primaryText}>
                      {option.label}
                    </AppText>
                    <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
                      {option.subtitle}
                    </AppText>
                  </View>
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

        {/* Optional Nickname & Privacy Card */}
        <Card variant="default" style={styles.nicknameCard}>
          <InputField
            label="Child's Nickname (Optional)"
            placeholder="e.g., Zain or Little Star"
            value={nickname}
            onChangeText={setNickname}
            inputBackgroundColor={Colors.warmCream}
            autoCapitalize="words"
            returnKeyType="done"
          />
          <View style={styles.privacyRow}>
            <AppIcon name="verified_user" size={18} color={Colors.darkGreen} />
            <AppText variant="labelSm" color={Colors.onSurfaceVariant} style={styles.flex}>
              We respect your family&apos;s privacy — no photos or full names needed.
            </AppText>
          </View>
        </Card>
      </View>

      <View style={styles.footer}>
        <Button variant="primary" label="Continue" onPress={handleContinue} />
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
  },
  optionLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconTile: {
    width: 48,
    height: 48,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    flex: 1,
    gap: 2,
  },
  nicknameCard: {
    gap: 12,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  flex: {
    flex: 1,
  },
  footer: {
    paddingTop: Spacing.xs,
  },
});
