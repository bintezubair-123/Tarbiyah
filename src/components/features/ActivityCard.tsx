import { StyleSheet, View } from 'react-native';

import { AppIcon, Badge, Button, Card, UrduText } from '@/components/ui';
import { Colors, Spacing } from '@/theme';
import type { DailyActivity } from '@/types';

export interface ActivityCardProps {
  activity: DailyActivity;
  completed?: boolean;
  onStartPress?: () => void;
}

/**
 * Today's Activity card matching the Home Dashboard (Screen 9).
 */
export function ActivityCard({
  activity,
  completed = false,
  onStartPress,
}: ActivityCardProps) {
  return (
    <Card variant="terracotta" style={styles.card}>
      <View style={styles.topRow}>
        <Badge
          label={`${activity.durationMinutes} min • ${activity.ageRangeLabel}`}
          tone="white"
        />
        <AppIcon
          name={completed ? 'check_circle' : 'wb_sunny'}
          size={22}
          color={completed ? Colors.primaryGreen : Colors.darkGreen}
        />
      </View>

      <View style={styles.urduBlock}>
        <UrduText variant="urduTitle" color={Colors.primaryText}>
          {activity.titleUrdu}
        </UrduText>
        <UrduText variant="urduCaption" color={Colors.onSurfaceVariant}>
          {activity.previewUrdu}
        </UrduText>
      </View>

      <Button
        variant={completed ? 'soft' : 'primary'}
        icon={completed ? 'check_circle' : 'play_arrow'}
        label={completed ? 'Completed Today' : 'Start Activity'}
        onPress={onStartPress}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  urduBlock: {
    gap: 4,
  },
});
