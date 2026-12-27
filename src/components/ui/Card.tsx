import type { PropsWithChildren } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Colors, Radii, Shadows, Spacing } from '@/theme';

export type CardVariant =
  | 'default'
  | 'mint'
  | 'gold'
  | 'terracotta'
  | 'lavender'
  | 'selected'
  | 'warning';

export interface CardProps extends PropsWithChildren {
  variant?: CardVariant;
  elevated?: boolean;
  onPress?: () => void;
  padding?: number;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

const CARD_VARIANTS: Record<CardVariant, { bg: string; border: string; borderWidth: number }> = {
  default: { bg: Colors.white, border: Colors.outlineSubtle, borderWidth: 1 },
  mint: { bg: Colors.softMint, border: Colors.outlineSubtle, borderWidth: 1 },
  gold: { bg: Colors.goldTint, border: '#E4CD92', borderWidth: 1 },
  terracotta: { bg: Colors.terracottaTint, border: '#EFC2B5', borderWidth: 1 },
  lavender: { bg: Colors.lavender, border: '#D7D2F5', borderWidth: 1 },
  selected: { bg: Colors.softMint, border: Colors.primaryGreen, borderWidth: 1.5 },
  warning: { bg: Colors.errorContainer, border: '#F5C2BD', borderWidth: 1 },
};

export function Card({
  children,
  variant = 'default',
  elevated = false,
  onPress,
  padding = Spacing.md,
  accessibilityLabel,
  style,
}: CardProps) {
  const surface = CARD_VARIANTS[variant];
  const cardStyle = [
    styles.base,
    {
      backgroundColor: surface.bg,
      borderColor: surface.border,
      borderWidth: surface.borderWidth,
      padding,
    },
    elevated && Shadows.card,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [cardStyle, pressed && styles.pressed]}>
        {children}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radii.xl,
  },
  pressed: {
    opacity: 0.92,
  },
});
