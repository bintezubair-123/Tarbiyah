import { SymbolView } from 'expo-symbols';
import type { AndroidSymbol } from 'expo-symbols';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';

import { Colors } from '@/theme';

export type AppIconName = AndroidSymbol;

interface AppIconProps {
  name: AppIconName;
  size?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
}

/**
 * Thin cross-platform icon wrapper powered by the already-installed `expo-symbols`.
 * Renders native Google Material Symbols on Android and web — matching all 57 icons
 * from the Google Stitch reference screens without loading extra icon font packs.
 */
export function AppIcon({
  name,
  size = 22,
  color = Colors.primaryText,
  style,
}: AppIconProps) {
  return (
    <SymbolView
      name={{ android: name, web: name }}
      size={size}
      tintColor={color}
      style={style}
    />
  );
}
