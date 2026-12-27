import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radii, Spacing } from '@/theme';

import { AppIcon, type AppIconName } from './AppIcon';
import { AppText } from './AppText';
import { UrduText } from './UrduText';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  /** Render label in Noto Nastaliq Urdu with local RTL support. */
  isUrdu?: boolean;
  icon?: AppIconName;
  style?: StyleProp<ViewStyle>;
}

export function Chip({
  label,
  selected = false,
  onPress,
  isUrdu = false,
  icon,
  style,
}: ChipProps) {
  const textColor = selected ? Colors.white : Colors.primaryText;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      hitSlop={4}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityState={onPress ? { selected } : undefined}
      style={({ pressed }) => [
        styles.chip,
        isUrdu ? styles.urduChip : styles.englishChip,
        selected ? styles.selected : styles.unselected,
        pressed && onPress && styles.pressed,
        style,
      ]}>
      {icon ? <AppIcon name={icon} size={16} color={textColor} /> : null}
      {isUrdu ? (
        <UrduText variant="urduCaption" color={textColor} style={styles.urduLabel}>
          {label}
        </UrduText>
      ) : (
        <AppText variant="labelMd" color={textColor}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.md,
  },
  englishChip: {
    minHeight: 40,
    paddingVertical: Spacing.sm,
  },
  urduChip: {
    minHeight: 42,
    paddingVertical: 4,
  },
  urduLabel: {
    lineHeight: 28,
  },
  selected: {
    backgroundColor: Colors.darkGreen,
    borderWidth: 1,
    borderColor: Colors.darkGreen,
  },
  unselected: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
  },
  pressed: {
    opacity: 0.85,
  },
});
