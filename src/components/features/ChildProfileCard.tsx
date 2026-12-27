import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, AppText, Card, type AppIconName } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/theme';
import type { AgeGroupId, ChildProfile } from '@/types';

export interface ChildProfileCardProps {
  child: ChildProfile;
  onEdit?: () => void;
  onDelete?: () => void;
}

const AGE_META: Record<
  AgeGroupId,
  { label: string; icon: AppIconName; bg: string }
> = {
  '3-5': { label: '3–5 years', icon: 'toys', bg: Colors.goldTint },
  '6-8': { label: '6–8 years', icon: 'menu_book', bg: Colors.lavender },
  '9-12': { label: '9–12 years', icon: 'diversity_3', bg: Colors.terracottaTint },
};

export function ChildProfileCard({ child, onEdit, onDelete }: ChildProfileCardProps) {
  const meta = AGE_META[child.ageGroup];

  return (
    <Card variant="default" style={styles.card}>
      <View style={styles.leftGroup}>
        <View style={[styles.iconTile, { backgroundColor: meta.bg }]}>
          <AppIcon name={meta.icon} size={22} color={Colors.darkGreen} />
        </View>
        <View style={styles.textBlock}>
          <AppText variant="titleMd" color={Colors.primaryText}>
            {meta.label}
          </AppText>
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            {child.nickname ? `${child.nickname} (Optional)` : 'No nickname set'}
          </AppText>
        </View>
      </View>

      <View style={styles.actions}>
        {onEdit ? (
          <Pressable
            onPress={onEdit}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Edit ${meta.label} profile`}
            style={styles.actionBtn}>
            <AppIcon name="edit" size={20} color={Colors.darkGreen} />
          </Pressable>
        ) : null}
        {onDelete ? (
          <Pressable
            onPress={onDelete}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Delete ${meta.label} profile`}
            style={styles.actionBtn}>
            <AppIcon name="delete_outline" size={20} color={Colors.error} />
          </Pressable>
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
