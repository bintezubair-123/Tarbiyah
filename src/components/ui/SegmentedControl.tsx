import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radii, Spacing } from '@/theme';

import { AppText } from './AppText';

export interface SegmentOption<T extends string | number> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string | number> {
  options: readonly SegmentOption<T>[];
  selectedValue: T;
  onChange: (value: T) => void;
  variant?: 'pill' | 'soft';
  style?: StyleProp<ViewStyle>;
}

/**
 * Segmented control matching Hijri Date Adjustment (Screen 21) and
 * Saved Bookmarks filters (Screen 25).
 */
export function SegmentedControl<T extends string | number>({
  options,
  selectedValue,
  onChange,
  variant = 'pill',
  style,
}: SegmentedControlProps<T>) {
  return (
    <View style={[styles.row, style]}>
      {options.map((option) => {
        const isSelected = option.value === selectedValue;
        return (
          <Pressable
            key={String(option.value)}
            onPress={() => onChange(option.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={option.label}
            style={({ pressed }) => [
              styles.segment,
              variant === 'pill' ? styles.pillSegment : styles.softSegment,
              isSelected
                ? styles.selectedSegment
                : variant === 'soft'
                  ? styles.unselectedSoft
                  : styles.unselectedPill,
              pressed && styles.pressed,
            ]}>
            <AppText
              variant="labelMd"
              color={isSelected ? Colors.white : Colors.primaryText}
              numberOfLines={1}>
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  segment: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 8,
  },
  pillSegment: {
    borderRadius: Radii.full,
  },
  softSegment: {
    borderRadius: Radii.default,
  },
  selectedSegment: {
    backgroundColor: Colors.darkGreen,
    borderWidth: 1,
    borderColor: Colors.darkGreen,
  },
  unselectedPill: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
  },
  unselectedSoft: {
    backgroundColor: Colors.softMint,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
  },
  pressed: {
    opacity: 0.88,
  },
});
