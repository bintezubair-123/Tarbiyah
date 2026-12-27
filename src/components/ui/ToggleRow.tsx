import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Layout, Spacing } from '@/theme';

import { AppIcon } from './AppIcon';
import { AppText } from './AppText';

export interface ToggleRowProps {
  title: string;
  subtitle?: string;
  value: boolean;
  onValueChange: (nextValue: boolean) => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * Toggle row matching the Settings screen (Screen 21) where toggles display
 * a tactile green check circle when enabled and an outlined circle when off.
 */
export function ToggleRow({
  title,
  subtitle,
  value,
  onValueChange,
  style,
}: ToggleRowProps) {
  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={title}
      style={({ pressed }) => [styles.row, pressed && styles.pressed, style]}>
      <View style={styles.textBlock}>
        <AppText variant="bodyLg" color={Colors.primaryText}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            {subtitle}
          </AppText>
        ) : null}
      </View>

      <AppIcon
        name={value ? 'check_circle' : 'radio_button_unchecked'}
        size={26}
        color={value ? Colors.primaryGreen : Colors.secondaryText}
      />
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
    gap: Spacing.md,
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  pressed: {
    backgroundColor: Colors.softMint,
  },
});
