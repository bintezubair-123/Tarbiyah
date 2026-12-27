import { router } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import {
  AppIcon,
  AppText,
  Card,
  ScreenContainer,
  SegmentedControl,
  SettingRow,
  ToggleRow,
  UrduText,
} from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Spacing } from '@/theme';
import type { HijriOffset } from '@/types';
import { formatHijriDateUrdu } from '@/utils/hijri';

const HIJRI_OPTIONS: { value: HijriOffset; label: string }[] = [
  { value: -1, label: '-1 Day' },
  { value: 0, label: 'Default (0)' },
  { value: 1, label: '+1 Day' },
];

/**
 * Screen 21: Settings
 * Grouped preferences for Account, Islamic Calendar (live ±1 day Hijri moon-sighting
 * offset), Notifications, Privacy, Support, Log Out, and Delete Account.
 */
export default function SettingsScreen() {
  const { settings, updateSettings, setHijriOffset, blockedAuthors, signOutLocal } =
    useAppState();

  const handleLogOut = () => {
    Alert.alert('Log Out?', 'You can sign back in anytime to continue your journey.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log Out',
        onPress: () => {
          signOutLocal();
          router.replace('/(auth)/welcome');
        },
      },
    ]);
  };

  const handleBlockedUsers = () => {
    Alert.alert(
      'Blocked Users',
      blockedAuthors.length > 0
        ? `Currently hidden from your feed:\n• ${blockedAuthors.join('\n• ')}`
        : 'You have not blocked or hidden any mothers.'
    );
  };

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      <AppHeader showBack title="Settings" onBack={() => router.back()} />

      {/* Account */}
      <View style={styles.group}>
        <AppText variant="labelMd" color={Colors.onSurfaceVariant} style={styles.groupTitle}>
          Account
        </AppText>
        <Card variant="default" padding={0} style={styles.groupCard}>
          <SettingRow title="Edit Profile" onPress={() => router.push('/profile/edit')} />
          <View style={styles.divider} />
          <SettingRow
            title="Change Password"
            onPress={() => router.push('/(auth)/forgot-password')}
          />
        </Card>
      </View>

      {/* Islamic Calendar */}
      <View style={styles.group}>
        <AppText variant="labelMd" color={Colors.onSurfaceVariant} style={styles.groupTitle}>
          Islamic Calendar
        </AppText>
        <Card variant="default" style={styles.hijriCard}>
          <View style={styles.hijriHeader}>
            <View style={styles.hijriCopy}>
              <AppText variant="titleMd">Hijri Date Adjustment</AppText>
              <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
                Adjust by ±1 day for local moon sighting
              </AppText>
            </View>
            <AppIcon name="dark_mode" size={22} color={Colors.darkGreen} />
          </View>

          <SegmentedControl
            options={HIJRI_OPTIONS}
            selectedValue={settings.hijriOffset}
            onChange={setHijriOffset}
            variant="soft"
          />

          <Card variant="gold" padding={12} style={styles.hijriPreview}>
            <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
              Current Hijri Date
            </AppText>
            <UrduText variant="urduTitle" color={Colors.primaryText}>
              {formatHijriDateUrdu(new Date(), settings.hijriOffset)}
            </UrduText>
          </Card>
        </Card>
      </View>

      {/* Notifications */}
      <View style={styles.group}>
        <AppText variant="labelMd" color={Colors.onSurfaceVariant} style={styles.groupTitle}>
          Notifications
        </AppText>
        <Card variant="default" padding={0} style={styles.groupCard}>
          <ToggleRow
            title="Daily Reminders"
            value={settings.dailyRemindersEnabled}
            onValueChange={(next) => updateSettings({ dailyRemindersEnabled: next })}
          />
          <View style={styles.divider} />
          <ToggleRow
            title="Community Notifications"
            value={settings.communityNotificationsEnabled}
            onValueChange={(next) => updateSettings({ communityNotificationsEnabled: next })}
          />
        </Card>
      </View>

      {/* Privacy */}
      <View style={styles.group}>
        <AppText variant="labelMd" color={Colors.onSurfaceVariant} style={styles.groupTitle}>
          Privacy
        </AppText>
        <Card variant="default" padding={0} style={styles.groupCard}>
          <SettingRow title="Privacy Policy" onPress={() => router.push('/support')} />
          <View style={styles.divider} />
          <SettingRow
            title="Blocked Users"
            trailingText={blockedAuthors.length > 0 ? String(blockedAuthors.length) : undefined}
            onPress={handleBlockedUsers}
          />
        </Card>
      </View>

      {/* Support */}
      <View style={styles.group}>
        <AppText variant="labelMd" color={Colors.onSurfaceVariant} style={styles.groupTitle}>
          Support
        </AppText>
        <Card variant="default" padding={0} style={styles.groupCard}>
          <SettingRow title="Help Centre" onPress={() => router.push('/support')} />
          <View style={styles.divider} />
          <SettingRow title="Contact Support" onPress={() => router.push('/support')} />
        </Card>
      </View>

      {/* Account Management */}
      <View style={styles.group}>
        <AppText variant="labelMd" color={Colors.onSurfaceVariant} style={styles.groupTitle}>
          Account Management
        </AppText>
        <Card variant="default" padding={0} style={styles.groupCard}>
          <SettingRow
            title="Log Out"
            trailingIcon="logout"
            onPress={handleLogOut}
          />
          <View style={styles.divider} />
          <SettingRow
            title="Delete Account"
            trailingIcon="delete_outline"
            destructive
            onPress={() => router.push('/profile/delete-account')}
          />
        </Card>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  group: {
    gap: 6,
  },
  groupTitle: {
    paddingHorizontal: 4,
  },
  groupCard: {
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineSubtle,
  },
  hijriCard: {
    gap: 12,
  },
  hijriHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  hijriCopy: {
    flex: 1,
    gap: 2,
  },
  hijriPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
});
