import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, FontFamilies, Radii } from '@/theme';

import { AppText } from './AppText';

export type AvatarTone = 'mint' | 'terracotta' | 'gold' | 'lavender';

export interface AvatarProps {
  name: string;
  size?: number;
  tone?: AvatarTone;
  bordered?: boolean;
  borderColor?: string;
  style?: StyleProp<ViewStyle>;
}

const AVATAR_TONES: Record<AvatarTone, { bg: string; text: string }> = {
  mint: { bg: Colors.softMint, text: Colors.darkGreen },
  terracotta: { bg: Colors.terracottaTint, text: Colors.primaryText },
  gold: { bg: Colors.goldTint, text: Colors.darkGreen },
  lavender: { bg: Colors.lavender, text: Colors.primaryText },
};

function getInitial(name: string): string {
  const trimmed = name.trim();
  return trimmed.length > 0 ? trimmed[0].toUpperCase() : 'T';
}

export function Avatar({
  name,
  size = 40,
  tone = 'mint',
  bordered = false,
  borderColor = Colors.mutedGold,
  style,
}: AvatarProps) {
  const palette = AVATAR_TONES[tone];
  const fontSize = Math.round(size * 0.4);

  return (
    <View
      accessibilityLabel={name}
      style={[
        styles.circle,
        {
          width: size,
          height: size,
          backgroundColor: palette.bg,
          borderColor: bordered ? borderColor : 'transparent',
          borderWidth: bordered ? 2 : 0,
        },
        style,
      ]}>
      <AppText
        color={palette.text}
        style={{
          fontFamily: FontFamilies.nunitoExtraBold,
          fontSize,
          lineHeight: Math.round(fontSize * 1.15),
        }}>
        {getInitial(name)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
