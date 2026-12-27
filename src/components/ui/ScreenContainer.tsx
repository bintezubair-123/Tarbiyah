import type { PropsWithChildren } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { Colors, Spacing } from '@/theme';

interface ScreenContainerProps extends PropsWithChildren {
  /** Scroll content vertically (default true). */
  scrollable?: boolean;
  /** Safe area edges to respect (tabs typically omit 'bottom' since tab bar handles it). */
  edges?: readonly Edge[];
  /** Canvas background color (defaults to Warm Cream #FFF9EF). */
  backgroundColor?: string;
  /** Add horizontal 16px page margin (default true). */
  padded?: boolean;
  /** Wrap content with KeyboardAvoidingView for forms. */
  keyboardAvoiding?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  scrollViewProps?: Omit<ScrollViewProps, 'contentContainerStyle' | 'style'>;
}

export function ScreenContainer({
  children,
  scrollable = true,
  edges = ['top', 'left', 'right', 'bottom'],
  backgroundColor = Colors.warmCream,
  padded = true,
  keyboardAvoiding = false,
  contentContainerStyle,
  style,
  scrollViewProps,
}: ScreenContainerProps) {
  const inner = scrollable ? (
    <ScrollView
      style={styles.flex}
      contentContainerStyle={[
        styles.scrollContent,
        padded && styles.padded,
        contentContainerStyle,
      ]}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      {...scrollViewProps}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.flex, padded && styles.padded, contentContainerStyle]}>
      {children}
    </View>
  );

  return (
    <SafeAreaView edges={edges} style={[styles.safeArea, { backgroundColor }, style]}>
      {keyboardAvoiding ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          {inner}
        </KeyboardAvoidingView>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Spacing.lg,
  },
  padded: {
    paddingHorizontal: Spacing.pageMargin,
  },
});
