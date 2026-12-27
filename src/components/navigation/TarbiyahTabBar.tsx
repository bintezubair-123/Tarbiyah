import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppIcon, AppText, type AppIconName } from '@/components/ui';
import { Colors, Radii, Shadows, Spacing } from '@/theme';

export type TarbiyahTabKey = 'home' | 'index' | 'learn' | 'community' | 'progress' | 'profile';

interface TabConfig {
  label: string;
  icon: AppIconName;
}

const TAB_CONFIG: Record<TarbiyahTabKey, TabConfig> = {
  home: { label: 'Home', icon: 'home' },
  index: { label: 'Home', icon: 'home' },
  learn: { label: 'Learn', icon: 'menu_book' },
  community: { label: 'Community', icon: 'forum' },
  progress: { label: 'Progress', icon: 'trending_up' },
  profile: { label: 'Profile', icon: 'person' },
};

/**
 * Structural subset of React Navigation's BottomTabBarProps so this component
 * stays decoupled from transitive packages while plugging directly into
 * `<Tabs tabBar={(props) => <TarbiyahTabBar {...props} />}>`.
 */
export interface TarbiyahTabBarProps {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  descriptors: Record<
    string,
    {
      options?: {
        title?: string;
        tabBarAccessibilityLabel?: string;
      };
    }
  >;
  /** Expo Router SDK 58 Tabs API (`emitter` + `navigateToTab`). */
  emitter: {
    emit(event: {
      type: 'tabPress';
      target: string;
      canPreventDefault: true;
    }): { readonly type: string; readonly defaultPrevented?: boolean };
    emit(event: {
      type: 'tabLongPress';
      target: string;
    }): { readonly type: string };
  };
  navigateToTab: (routeKey: string) => void;
  insets?: { bottom: number };
}

/**
 * Custom Tarbiyah 5-tab bar matching Screens 9–18:
 * White surface, subtle top #D9E6D7 border, Soft Mint rounded pill wrapping
 * the active icon + label, and Deep Olive active tint.
 */
export function TarbiyahTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets: propInsets,
}: TarbiyahTabBarProps) {
  const hookInsets = useSafeAreaInsets();
  const bottomPadding = Math.max(propInsets?.bottom ?? hookInsets.bottom, Spacing.sm);

  return (
    <View style={[styles.bar, { paddingBottom: bottomPadding }]}>
      <View style={styles.row}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIG[route.name as TarbiyahTabKey];
          if (!config) return null;

          const descriptor = descriptors[route.key];
          const label = descriptor?.options?.title ?? config.label;
          const tintColor = isFocused ? Colors.darkGreen : Colors.onSurfaceVariant;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              onLongPress={onLongPress}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel={descriptor?.options?.tabBarAccessibilityLabel ?? label}
              style={({ pressed }) => [
                styles.tabItem,
                isFocused && styles.activePill,
                pressed && styles.pressed,
              ]}>
              <AppIcon name={config.icon} size={22} color={tintColor} />
              <AppText variant="labelSm" color={tintColor} numberOfLines={1} style={styles.label}>
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineSubtle,
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    ...Shadows.tabBar,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 2,
  },
  tabItem: {
    flex: 1,
    minHeight: 54,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 4,
    gap: 3,
  },
  activePill: {
    backgroundColor: Colors.softMint,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
  },
  pressed: {
    opacity: 0.85,
  },
});
