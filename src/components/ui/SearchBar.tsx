import { Pressable, StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, EnglishTypography, Layout, Radii, Spacing } from '@/theme';

import { AppIcon } from './AppIcon';

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search Urdu articles...',
  onClear,
  style,
}: SearchBarProps) {
  return (
    <View style={[styles.container, style]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.secondaryText}
        returnKeyType="search"
        accessibilityLabel={placeholder}
        style={styles.input}
      />

      {value.length > 0 ? (
        <Pressable
          onPress={() => {
            onChangeText('');
            onClear?.();
          }}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search">
          <AppIcon name="close" size={20} color={Colors.onSurfaceVariant} />
        </Pressable>
      ) : (
        <AppIcon name="search" size={22} color={Colors.onSurfaceVariant} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: Layout.minTouchTarget,
    backgroundColor: Colors.white,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    ...EnglishTypography.bodyLg,
    color: Colors.primaryText,
    paddingVertical: 10,
  },
});
