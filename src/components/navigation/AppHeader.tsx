import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText, Button } from '@/components/ui';
import { Colors, Layout, Spacing } from '@/theme';

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  titleColor?: string;
  largeTitle?: boolean;
  rightSlot?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * Shared header bar supporting:
 * - Tab root headers (large bold title + trailing icon/action slot)
 * - Secondary screen headers (circular back button + title + trailing actions)
 */
export function AppHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  titleColor = Colors.primaryText,
  largeTitle = !showBack,
  rightSlot,
  style,
}: AppHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.leftGroup}>
        {showBack ? (
          <Button
            variant="icon"
            icon="arrow_back"
            onPress={onBack}
            accessibilityLabel="Go back"
            style={styles.backButton}
          />
        ) : null}

        <View style={styles.titleBlock}>
          {subtitle ? (
            <AppText variant="labelMd" color={Colors.onSurfaceVariant} numberOfLines={1}>
              {subtitle}
            </AppText>
          ) : null}
          <AppText
            variant={largeTitle ? 'headlineLg' : 'titleLg'}
            color={titleColor}
            numberOfLines={1}>
            {title}
          </AppText>
        </View>
      </View>

      {rightSlot ? <View style={styles.rightSlot}>{rightSlot}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: Layout.headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  leftGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 44,
    height: 44,
  },
  titleBlock: {
    flex: 1,
    gap: 1,
  },
  rightSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
});
