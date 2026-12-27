import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { ScreenContainer } from '@/components/ui';
import { Spacing } from '@/theme';

export default function ProfilePlaceholderScreen() {
  return (
    <ScreenContainer edges={['top', 'left', 'right']} contentContainerStyle={styles.content}>
      <AppHeader title="My Profile" />
      <View style={styles.center}>
        <EmptyState
          icon="person"
          title="Coming in Phase 4 & 5"
          description="Profile details, child age groups, Hijri calendar settings, and saved bookmarks will appear here."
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
