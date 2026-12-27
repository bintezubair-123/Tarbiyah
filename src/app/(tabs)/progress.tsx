import { StyleSheet, View } from 'react-native';

import { ProgressBar } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { AppIcon, AppText, Badge, Card, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { MOCK_ACHIEVEMENT_BADGES, MOCK_WEEKLY_MOMENTS } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';

const BADGE_SURFACES = {
  gold: { bg: Colors.goldTint, border: '#E4CD92' },
  mint: { bg: Colors.softMint, border: Colors.outlineSubtle },
  terracotta: { bg: Colors.terracottaTint, border: '#EFC2B5' },
} as const;

const BAR_COLORS = {
  green: Colors.primaryGreen,
  gold: Colors.mutedGold,
  muted: Colors.outlineSubtle,
} as const;

/**
 * Screen 14: My Progress
 * Calm, non-judgmental parenting progress — gentle active days, weekly moments chart,
 * completed activities count, articles read, achievement badges, and milestone card.
 */
export default function ProgressScreen() {
  const { completedActivities, articlesReadIds, carePointsTotal } = useAppState();

  const activeDaysThisWeek = MOCK_WEEKLY_MOMENTS.filter((d) => d.value >= 0.4).length;
  const activitiesDoneCount = completedActivities.length;
  const articlesReadCount = articlesReadIds.length;
  const milestoneTarget = 10;
  const milestoneProgress = Math.min(1, activitiesDoneCount / milestoneTarget);

  return (
    <ScreenContainer
      edges={['top', 'left', 'right']}
      contentContainerStyle={styles.content}>
      <AppHeader
        title="My Progress"
        rightSlot={<Badge label="Growing Steadily" tone="mint" />}
      />

      {/* Gentle Active Days Hero Card */}
      <Card variant="mint" style={styles.heroCard}>
        <View style={styles.heroText}>
          <AppText variant="labelMd" color={Colors.darkGreen}>
            Active Days This Week
          </AppText>
          <AppText variant="headlineLg" color={Colors.primaryText}>
            {activeDaysThisWeek} Gentle Days
          </AppText>
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            Every day you show up counts.
          </AppText>
        </View>

        <View style={styles.heroIconCircle}>
          <AppIcon name="eco" size={28} color={Colors.darkGreen} />
        </View>
      </Card>

      {/* Two-Column Stats */}
      <View style={styles.statsRow}>
        <Card variant="default" style={styles.statCard}>
          <AppIcon name="task_alt" size={22} color={Colors.darkGreen} />
          <AppText variant="headlineLg" color={Colors.primaryText}>
            {activitiesDoneCount}
          </AppText>
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            Activities Done
          </AppText>
        </Card>

        <Card variant="default" style={styles.statCard}>
          <AppIcon name="menu_book" size={22} color={Colors.darkGreen} />
          <AppText variant="headlineLg" color={Colors.primaryText}>
            {articlesReadCount}
          </AppText>
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            Articles Read
          </AppText>
        </Card>
      </View>

      {/* Weekly Moments Bar Chart (pure RN flex bars — no chart lib needed) */}
      <Card variant="default" style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <AppText variant="titleMd">This Week&apos;s Moments</AppText>
          <Badge label={`${carePointsTotal} Care Pts`} tone="gold" />
        </View>

        <View style={styles.barsContainer}>
          {MOCK_WEEKLY_MOMENTS.map((moment, idx) => (
            <View key={`${moment.dayLabel}-${idx}`} style={styles.barColumn}>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      height: `${Math.max(12, Math.round(moment.value * 100))}%`,
                      backgroundColor: BAR_COLORS[moment.accent],
                    },
                  ]}
                />
              </View>
              <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
                {moment.dayLabel}
              </AppText>
            </View>
          ))}
        </View>
      </Card>

      {/* Achievement Badges */}
      <View style={styles.section}>
        <AppText variant="titleLg">Achievement Badges</AppText>
        <View style={styles.badgesRow}>
          {MOCK_ACHIEVEMENT_BADGES.map((badge) => {
            const palette = BADGE_SURFACES[badge.tone];
            return (
              <View
                key={badge.id}
                style={[
                  styles.badgeTile,
                  { backgroundColor: palette.bg, borderColor: palette.border },
                ]}>
                <AppIcon name={badge.icon} size={24} color={Colors.darkGreen} />
                <AppText variant="labelMd" color={Colors.primaryText} style={styles.centerText}>
                  {badge.title}
                </AppText>
              </View>
            );
          })}
        </View>
      </View>

      {/* Gentle Milestone Progress Card */}
      <Card variant="default" style={styles.milestoneCard}>
        <View style={styles.milestoneTop}>
          <View style={styles.milestoneIconCircle}>
            <AppIcon name="workspace_premium" size={24} color={Colors.darkGreen} />
          </View>
          <View style={styles.milestoneCopy}>
            <AppText variant="titleMd">First 10 Activities Milestone</AppText>
            <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
              {activitiesDoneCount >= milestoneTarget
                ? 'Unlocked for completing 10 mindful moments!'
                : `${activitiesDoneCount} of ${milestoneTarget} mindful moments — go at your own pace.`}
            </AppText>
          </View>
        </View>
        <ProgressBar progress={milestoneProgress} height={8} />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  heroText: {
    flex: 1,
    gap: 4,
  },
  heroIconCircle: {
    width: 58,
    height: 58,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    gap: 6,
  },
  chartCard: {
    gap: Spacing.md,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 112,
    gap: 10,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  barTrack: {
    width: '100%',
    height: 86,
    justifyContent: 'flex-end',
  },
  barFill: {
    width: '100%',
    borderRadius: Radii.default,
  },
  section: {
    gap: 10,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 10,
  },
  badgeTile: {
    flex: 1,
    minHeight: 88,
    borderRadius: Radii.lg,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: Spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  centerText: {
    textAlign: 'center',
  },
  milestoneCard: {
    gap: 12,
  },
  milestoneTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  milestoneIconCircle: {
    width: 48,
    height: 48,
    borderRadius: Radii.full,
    backgroundColor: Colors.softMint,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  milestoneCopy: {
    flex: 1,
    gap: 2,
  },
});
