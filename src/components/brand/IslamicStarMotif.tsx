import Svg, { Circle, Polygon } from 'react-native-svg';

import { Colors } from '@/theme';

interface IslamicStarMotifProps {
  /** Size in dp. */
  size?: number;
  /** Decorative variant matching Splash (filled) or Home Hijri card (watermark). */
  variant?: 'filled' | 'watermark';
  color?: string;
  opacity?: number;
}

/**
 * Subtle geometric star accent matching Splash (screen 1) and the
 * Home Dashboard Hijri card watermark (screen 9).
 */
export function IslamicStarMotif({
  size = 44,
  variant = 'filled',
  color = Colors.mutedGold,
  opacity = variant === 'watermark' ? 0.25 : 1,
}: IslamicStarMotifProps) {
  if (variant === 'watermark') {
    return (
      <Svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        opacity={opacity}
        pointerEvents="none">
        <Polygon
          points="50,6 61,35 92,35 67,53 76,84 50,66 24,84 33,53 8,35 39,35"
          stroke={color}
          strokeWidth={2}
          fill="none"
        />
        <Circle
          cx={50}
          cy={50}
          r={38}
          stroke={color}
          strokeWidth={1.5}
          strokeDasharray="4 4"
        />
      </Svg>
    );
  }

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      opacity={opacity}
      pointerEvents="none">
      <Polygon
        points="22,4 26.5,16.5 39,16.5 29,24 33,37 22,29 11,37 15,24 5,16.5 17.5,16.5"
        stroke={color}
        strokeWidth={1.75}
        fill={Colors.goldTint}
      />
    </Svg>
  );
}
