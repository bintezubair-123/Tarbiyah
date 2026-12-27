import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import {
  AppText,
  Avatar,
  Badge,
  Button,
  Card,
  ScreenContainer,
  SettingRow,
} from '@/components/ui';
import { useAppState } from '@/context';
import { AGE_GROUP_OPTIONS } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 18: Mother's Profile
 * Displays persisted mother profile info, children's age-group badges, activity/article/saved
 * counters, and clean navigation shortcuts to Phase 5 management screens.
 */
export default function ProfileScreen() {
  const {
    user,
    children,
    completedActivities,
    articlesReadIds,
    totalSavedCount,
    unreadNotificationCount,
  } = useAppState();

  const distinctAgeLabels = Array.from(
    new Set(
      children.map(
        (child) =>
          AGE_GROUP_OPTIONS.find((opt) => opt.id === child.ageGroup)?.label ?? child.ageGroup
      )
    )
  );

  return (
    <ScreenContainer
      edges={['top', 'left', 'right']}
      contentContainerStyle={styles.content}>
      <AppHeader
        title="My Profile"
        rightSlot={
          <Button
            variant="icon"
            icon="settings"
            accessibilityLabel="Settings"
            onPress={() => router.push('/profile/settings')}
            style={styles.settingsBtn}
          />
        }
      />

      {/* Profile Summary Card */}
      <Card variant="default" elevated style={styles.profileCard}>
        <Avatar
          name={user.fullName}
          size={80}
          tone="mint"
          bordered
          borderColor={Colors.mutedGold}
        />
        <View style={styles.profileInfo}>
          <AppText variant="headlineMd" style={styles.centerText}>
            {user.fullName}
          </AppText>
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.centerText}>
            {user.email}
          </AppText>
          <AppText variant="labelSm" color={Colors.darkGreen} style={styles.centerText}>
            {user.joinedLabel}
          </AppText>
        </View>

        <Button
          variant="soft"
          icon="edit"
          label="Edit Profile"
          fullWidth={false}
          onPress={() => router.push('/profile/edit')}
          style={styles.editButton}
        />
      </Card>

      {/* Children's Age Groups Card */}
      <Card variant="default" style={styles.childrenCard}>
        <View style={styles.sectionHeaderRow}>
          <AppText variant="titleMd">Children&apos;s Age Groups</AppText>
          <Pressable
            onPress={() => router.push('/profile/children')}
            hitSlop={8}
            accessibilityRole="link">
            <AppText variant="labelMd" color={Colors.darkGreen}>
              Manage
            </AppText>
          </Pressable>
        </View>

        {distinctAgeLabels.length > 0 ? (
          <View style={styles.badgeWrap}>
            {distinctAgeLabels.map((label, idx) => (
              <Badge
                key={label}
                label={label}
                tone={idx % 2 === 0 ? 'terracotta' : 'gold'}
              />
            ))}
          </View>
        ) : (
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            No child age groups added yet.
          </AppText>
        )}
      </Card>

      {/* Stats Strip */}
      <Card variant="mint" style={styles.statsStrip}>
        <View style={styles.statCol}>
          <AppText variant="headlineMd" color={Colors.darkGreen}>
            {completedActivities.length}
          </AppText>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            Activities
          </AppText>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statCol}>
          <AppText variant="headlineMd" color={Colors.darkGreen}>
            {articlesReadIds.length}
          </AppText>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            Articles
          </AppText>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statCol}>
          <AppText variant="headlineMd" color={Colors.darkGreen}>
            {totalSavedCount}
          </AppText>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            Saved
          </AppText>
        </View>
      </Card>

      {/* Navigation Shortcuts */}
      <Card variant="default" padding={0} style={styles.menuCard}>
        <SettingRow
          title="Saved Articles & Posts"
          leftIcon="bookmarks"
          trailingText={totalSavedCount > 0 ? String(totalSavedCount) : undefined}
          onPress={() => router.push('/bookmarks')}
        />
        <View style={styles.rowDivider} />
        <SettingRow
          title="Child Profiles"
          leftIcon="child_care"
          onPress={() => router.push('/profile/children')}
        />
        <View style={styles.rowDivider} />
        <SettingRow
          title="Notifications"
          leftIcon="notifications"
          trailingText={
            unreadNotificationCount > 0 ? `${unreadNotificationCount} New` : undefined
          }
          onPress={() => router.push('/notifications')}
        />
        <View style={styles.rowDivider} />
        <SettingRow
          title="Settings & Privacy"
          leftIcon="tune"
          onPress={() => router.push('/profile/settings')}
        />
        <View style={styles.rowDivider} />
        <SettingRow
          title="Help & Support"
          leftIcon="support_agent"
          onPress={() => router.push('/support')}
        />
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
  settingsBtn: {
    width: 44,
    height: 44,
  },
  profileCard: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: Spacing.lg,
  },
  profileInfo: {
    alignItems: 'center',
    gap: 2,
  },
  centerText: {
    textAlign: 'center',
  },
  editButton: {
    minHeight: 42,
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.lg,
  },
  childrenCard: {
    gap: 12,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  badgeWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 14,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.outlineSubtle,
  },
  menuCard: {
    overflow: 'hidden',
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.outlineSubtle,
  },
});
