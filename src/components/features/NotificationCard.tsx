import { StyleSheet, View } from 'react-native';

import { AppIcon, AppText, Badge, Card, type AppIconName } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/theme';
import type { AppNotification } from '@/types';

export interface NotificationCardProps {
  notification: AppNotification;
  onPress?: () => void;
}

const NOTIFICATION_META: Record<
  AppNotification['type'],
  { icon: AppIconName; bg: string }
> = {
  activity: { icon: 'wb_sunny', bg: Colors.white },
  community: { icon: 'forum', bg: Colors.white },
  article: { icon: 'menu_book', bg: Colors.goldTint },
  reminder: { icon: 'dark_mode', bg: Colors.terracottaTint },
};

export function NotificationCard({ notification, onPress }: NotificationCardProps) {
  const meta = NOTIFICATION_META[notification.type];

  return (
    <Card
      variant={notification.unread ? 'selected' : 'default'}
      onPress={onPress}
      accessibilityLabel={notification.title}
      style={styles.card}>
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: meta.bg },
          notification.unread && styles.unreadIconRing,
        ]}>
        <AppIcon name={meta.icon} size={20} color={Colors.darkGreen} />
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <AppText variant="titleMd" color={Colors.primaryText} style={styles.flex}>
            {notification.title}
          </AppText>
          {notification.unread ? <Badge dot /> : null}
        </View>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          {notification.body}
        </AppText>
        <AppText
          variant="labelSm"
          color={notification.unread ? Colors.darkGreen : Colors.onSurfaceVariant}
          style={styles.time}>
          {notification.timeAgo}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadIconRing: {
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  flex: {
    flex: 1,
  },
  time: {
    marginTop: 2,
  },
});
