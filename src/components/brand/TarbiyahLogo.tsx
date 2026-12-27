import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { Colors } from '@/theme';

interface TarbiyahLogoProps {
  /** Outer icon size in dp (default 56 on Splash, 32 on Welcome). */
  size?: number;
  /** Show the coral bud dot above the leaves (enabled on Splash, optional on smaller sizes). */
  showBud?: boolean;
  /** Optional rounded square frame matching the Splash screen icon container. */
  framed?: boolean;
  frameSize?: number;
}

/**
 * Tarbiyah sprout mark matching the inline SVG from Splash (screen 1)
 * and Welcome (screen 2).
 */
export function TarbiyahLogo({
  size = 56,
  showBud = true,
  framed = false,
  frameSize = 96,
}: TarbiyahLogoProps) {
  const sprout = (
    <Svg width={size} height={size} viewBox="0 0 56 56" fill="none" accessibilityLabel="Tarbiyah logo">
      <Circle cx={28} cy={28} r={24} fill={Colors.softMint} />
      <Path
        d="M28 42V22"
        stroke={Colors.darkGreen}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <Path
        d="M28 28C28 21 21 16 15 18C15 24 20 29 28 28Z"
        fill={Colors.primaryGreen}
      />
      <Path
        d="M28 24C28 17 35 12 41 14C41 20 36 25 28 24Z"
        fill={Colors.sunshineYellow}
      />
      {showBud ? <Circle cx={28} cy={14} r={3.5} fill={Colors.softCoral} /> : null}
    </Svg>
  );

  if (!framed) {
    return sprout;
  }

  return (
    <Svg
      width={frameSize}
      height={frameSize}
      viewBox="0 0 96 96"
      fill="none"
      accessibilityLabel="Tarbiyah logo">
      <Rect
        x={0.5}
        y={0.5}
        width={95}
        height={95}
        rx={24}
        fill={Colors.softMint}
        stroke={Colors.outlineSubtle}
        strokeWidth={1}
      />
      <Path
        d="M48 62V42"
        stroke={Colors.darkGreen}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <Path
        d="M48 48C48 41 41 36 35 38C35 44 40 49 48 48Z"
        fill={Colors.primaryGreen}
      />
      <Path
        d="M48 44C48 37 55 32 61 34C61 40 56 45 48 44Z"
        fill={Colors.sunshineYellow}
      />
      {showBud ? <Circle cx={48} cy={34} r={3.5} fill={Colors.softCoral} /> : null}
    </Svg>
  );
}
