import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { ScreenContainer } from '@/components/ui';
import { Spacing } from '@/theme';

export default function LearnPlaceholderScreen() {
  return (
    <ScreenContainer edges={['top', 'left', 'right']} contentContainerStyle={styles.content}>
      <AppHeader title="Learning Library" />
      <View style={styles.center}>
        <EmptyState
          icon="menu_book"
          title="Coming in Phase 4"
          description="Authentic Urdu parenting guides, category filters, and saved articles will be built here next."
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingTop: Spacing.xs,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
  },
});
