import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { ScreenContainer } from '@/components/ui';
import { Spacing } from '@/theme';

export default function CommunityPlaceholderScreen() {
  return (
    <ScreenContainer edges={['top', 'left', 'right']} contentContainerStyle={styles.content}>
      <AppHeader title="Mothers' Circle" />
      <View style={styles.center}>
        <EmptyState
          icon="forum"
          title="Coming in Phase 4"
          description="The supportive community feed, anonymous posts, and gentle discussions will appear here next."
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
