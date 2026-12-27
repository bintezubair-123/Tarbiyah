import { StyleSheet, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { Colors, Spacing } from '@/theme';
import type { CommunityComment } from '@/types';

export interface CommentItemProps {
  comment: CommunityComment;
}

export function CommentItem({ comment }: CommentItemProps) {
  return (
    <Card variant="default" padding={14} style={styles.card}>
      <View style={styles.headerRow}>
        <AppText variant="labelLg" color={Colors.primaryText}>
          {comment.authorName}
        </AppText>
        <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
          {comment.timeAgo}
        </AppText>
      </View>
      <AppText variant="bodyMd" color={Colors.primaryText}>
        {comment.body}
      </AppText>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
});
