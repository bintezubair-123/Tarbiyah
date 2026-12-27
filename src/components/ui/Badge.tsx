import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radii, Spacing } from '@/theme';

import { AppIcon, type AppIconName } from './AppIcon';
import { AppText } from './AppText';
import { UrduText } from './UrduText';

export type BadgeTone = 'mint' | 'gold' | 'terracotta' | 'lavender' | 'white' | 'danger';

export interface BadgeProps {
  label?: string;
  tone?: BadgeTone;
  isUrdu?: boolean;
  icon?: AppIconName;
  dot?: boolean;
  style?: StyleProp<ViewStyle>;
}

const BADGE_PALETTES: Record<BadgeTone, { bg: string; text: string; border?: string }> = {
  mint: { bg: Colors.softMint, text: Colors.darkGreen },
  gold: { bg: Colors.goldTint, text: Colors.darkGreen, border: '#E4CD92' },
  terracotta: { bg: Colors.terracottaTint, text: Colors.primaryText },
  lavender: { bg: Colors.lavender, text: Colors.primaryText },
  white: { bg: Colors.white, text: Colors.primaryText, border: Colors.outlineSubtle },
  danger: { bg: Colors.errorContainer, text: Colors.onErrorContainer },
};

export function Badge({
  label,
  tone = 'mint',
  isUrdu = false,
  icon,
  dot = false,
  style,
}: BadgeProps) {
  if (dot) {
    return (
      <View
        style={[
          styles.dot,
          { backgroundColor: tone === 'danger' ? Colors.error : Colors.primaryGreen },
          style,
        ]}
      />
    );
  }

  const palette = BADGE_PALETTES[tone];

  return (
    <View
      style={[
        styles.pill,
        isUrdu ? styles.urduPill : styles.englishPill,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border ?? 'transparent',
          borderWidth: palette.border ? 1 : 0,
        },
        style,
      ]}>
      {icon ? <AppIcon name={icon} size={14} color={palette.text} /> : null}
      {label ? (
        isUrdu ? (
          <UrduText variant="urduCaption" color={palette.text}>
            {label}
          </UrduText>
        ) : (
          <AppText variant="labelSm" color={palette.text}>
            {label}
          </AppText>
        )
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Spacing.xs,
    borderRadius: Radii.full,
  },
  englishPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  urduPill: {
    paddingHorizontal: 12,
    paddingVertical: 2,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: Radii.full,
  },
});
