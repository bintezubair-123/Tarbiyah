import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Layout, Spacing } from '@/theme';

import { AppIcon, type AppIconName } from './AppIcon';
import { AppText } from './AppText';

export interface SettingRowProps {
  title: string;
  subtitle?: string;
  leftIcon?: AppIconName;
  trailingText?: string;
  trailingIcon?: AppIconName;
  destructive?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * Reusable row for Profile (Screen 18), Settings (Screen 21), and Help (Screen 23).
 */
export function SettingRow({
  title,
  subtitle,
  leftIcon,
  trailingText,
  trailingIcon = 'chevron_right',
  destructive = false,
  onPress,
  style,
}: SettingRowProps) {
  const labelColor = destructive ? Colors.error : Colors.primaryText;
  const iconColor = destructive ? Colors.error : Colors.darkGreen;
  const trailingColor = destructive ? Colors.error : Colors.onSurfaceVariant;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={title}
      style={({ pressed }) => [styles.row, pressed && onPress && styles.pressed, style]}>
      <View style={styles.leftGroup}>
        {leftIcon ? <AppIcon name={leftIcon} size={22} color={iconColor} /> : null}
        <View style={styles.textBlock}>
          <AppText variant="bodyLg" color={labelColor}>
            {title}
          </AppText>
          {subtitle ? (
            <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
              {subtitle}
            </AppText>
          ) : null}
        </View>
      </View>

      <View style={styles.rightGroup}>
        {trailingText ? (
          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            {trailingText}
          </AppText>
        ) : null}
        {trailingIcon ? <AppIcon name={trailingIcon} size={20} color={trailingColor} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: Layout.inputHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    gap: Spacing.sm,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pressed: {
    backgroundColor: Colors.softMint,
  },
});
