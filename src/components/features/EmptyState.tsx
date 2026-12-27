import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppIcon, AppText, Button, type AppIconName } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/theme';

export interface EmptyStateProps {
  icon?: AppIconName;
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function EmptyState({
  icon = 'eco',
  title,
  description,
  actionLabel,
  onActionPress,
  style,
}: EmptyStateProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconCircle}>
        <AppIcon name={icon} size={28} color={Colors.darkGreen} />
      </View>

      <View style={styles.textBlock}>
        <AppText variant="titleLg" color={Colors.primaryText} style={styles.center}>
          {title}
        </AppText>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.center}>
          {description}
        </AppText>
      </View>

      {actionLabel && onActionPress ? (
        <Button
          variant="soft"
          label={actionLabel}
          onPress={onActionPress}
          fullWidth={false}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: Radii.full,
    backgroundColor: Colors.softMint,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBlock: {
    gap: Spacing.xs,
    alignItems: 'center',
  },
  center: {
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: Spacing.lg,
  },
});
