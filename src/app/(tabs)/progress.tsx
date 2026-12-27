import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { ScreenContainer } from '@/components/ui';
import { Spacing } from '@/theme';

export default function ProgressPlaceholderScreen() {
  return (
    <ScreenContainer edges={['top', 'left', 'right']} contentContainerStyle={styles.content}>
      <AppHeader title="My Progress" />
      <View style={styles.center}>
        <EmptyState
          icon="trending_up"
          title="Coming in Phase 4"
          description="Gentle Days, weekly moments, and encouraging parenting milestones will appear here next."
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
