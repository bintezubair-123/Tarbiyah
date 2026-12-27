import { Text, type TextProps } from 'react-native';

import { Colors, EnglishTypography, type EnglishTextVariant } from '@/theme';

export interface AppTextProps extends TextProps {
  variant?: EnglishTextVariant;
  color?: string;
}

/**
 * English UI typography component rendered in Nunito (LTR).
 */
export function AppText({
  variant = 'bodyMd',
  color = Colors.primaryText,
  style,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text style={[EnglishTypography[variant], { color }, style]} {...rest}>
      {children}
    </Text>
  );
}
