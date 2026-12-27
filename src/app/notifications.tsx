import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { EmptyState, NotificationCard } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { AppText, Badge, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Spacing } from '@/theme';

/**
 * Screen 22: Notifications
 * Unread notifications show green border + dot indicator. Tapping marks an item read
 * and persists in AsyncStorage. Includes "Mark all read" helper when unread exist.
 */
export default function NotificationsScreen() {
  const {
    notifications,
    unreadNotificationCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAppState();

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      <AppHeader
        showBack
        title="Notifications"
        onBack={() => router.back()}
        rightSlot={
          unreadNotificationCount > 0 ? (
            <Badge label={`${unreadNotificationCount} New`} tone="mint" />
          ) : undefined
        }
      />

      {unreadNotificationCount > 0 ? (
        <View style={styles.actionRow}>
          <Pressable onPress={markAllNotificationsRead} hitSlop={8}>
            <AppText variant="labelMd" color={Colors.darkGreen} style={styles.underline}>
              Mark all as read
            </AppText>
          </Pressable>
        </View>
      ) : null}

      {notifications.length > 0 ? (
        <View style={styles.list}>
          {notifications.map((notification) => (
            <NotificationCard
              key={notification.id}
              notification={notification}
              onPress={() => markNotificationRead(notification.id)}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          icon="notifications"
          title="All Caught Up"
          description="Gentle reminders, community replies, and new Urdu articles will appear here."
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  actionRow: {
    alignItems: 'flex-end',
    marginTop: -4,
  },
  underline: {
    textDecorationLine: 'underline',
  },
  list: {
    gap: 12,
  },
});
