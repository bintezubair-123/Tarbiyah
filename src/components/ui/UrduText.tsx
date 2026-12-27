import { Text, type TextProps } from 'react-native';

import { Colors, UrduTypography, type UrduTextVariant } from '@/theme';

export interface UrduTextProps extends TextProps {
  variant?: UrduTextVariant;
  color?: string;
  align?: 'right' | 'center' | 'left';
}

/**
 * Urdu parenting content component rendered in Noto Nastaliq Urdu with local RTL
 * alignment and generous line-height so tall ascenders/descenders never clip on Android.
 * Does NOT alter global I18nManager RTL state.
 */
export function UrduText({
  variant = 'urduBody',
  color = Colors.primaryText,
  align = 'right',
  style,
  children,
  ...rest
}: UrduTextProps) {
  return (
    <Text
      style={[
        UrduTypography[variant],
        {
          color,
          textAlign: align,
        },
        style,
      ]}
      {...rest}>
      {children}
    </Text>
  );
}
