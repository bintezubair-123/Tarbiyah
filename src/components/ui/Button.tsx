import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Colors, Layout, Radii, Spacing } from '@/theme';

import { AppIcon, type AppIconName } from './AppIcon';
import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'danger' | 'ghost' | 'icon';

export interface ButtonProps {
  label?: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  icon?: AppIconName;
  trailingIcon?: AppIconName;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

const VARIANT_STYLES = {
  primary: {
    bg: Colors.darkGreen,
    bgPressed: Colors.primaryGreen,
    border: 'transparent',
    text: Colors.white,
  },
  secondary: {
    bg: Colors.white,
    bgPressed: Colors.softMint,
    border: Colors.outlineSubtle,
    text: Colors.primaryText,
  },
  soft: {
    bg: Colors.softMint,
    bgPressed: Colors.outlineSubtle,
    border: 'transparent',
    text: Colors.darkGreen,
  },
  danger: {
    bg: Colors.error,
    bgPressed: '#981619',
    border: 'transparent',
    text: Colors.white,
  },
  ghost: {
    bg: 'transparent',
    bgPressed: Colors.softMint,
    border: 'transparent',
    text: Colors.darkGreen,
  },
  icon: {
    bg: Colors.white,
    bgPressed: Colors.softMint,
    border: Colors.outlineSubtle,
    text: Colors.primaryText,
  },
} as const;

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  trailingIcon,
  disabled = false,
  loading = false,
  fullWidth = variant !== 'icon',
  accessibilityLabel,
  style,
}: ButtonProps) {
  const palette = VARIANT_STYLES[variant];
  const isIconOnly = variant === 'icon';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      style={({ pressed }) => [
        isIconOnly ? styles.iconButton : styles.button,
        fullWidth && !isIconOnly && styles.fullWidth,
        {
          backgroundColor: pressed ? palette.bgPressed : palette.bg,
          borderColor: palette.border,
          borderWidth: palette.border === 'transparent' ? 0 : 1,
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={palette.text} size="small" />
      ) : isIconOnly ? (
        icon ? <AppIcon name={icon} size={22} color={palette.text} /> : null
      ) : (
        <View style={styles.contentRow}>
          {icon ? <AppIcon name={icon} size={20} color={palette.text} /> : null}
          {label ? (
            <AppText variant="labelLg" color={palette.text}>
              {label}
            </AppText>
          ) : null}
          {trailingIcon ? <AppIcon name={trailingIcon} size={20} color={palette.text} /> : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: Layout.primaryButtonHeight,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  iconButton: {
    width: Layout.minTouchTarget,
    height: Layout.minTouchTarget,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
});
