import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, AppText, Avatar, Badge, Card } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/theme';
import type { CommunityPost } from '@/types';

export interface CommunityPostCardProps {
  post: CommunityPost;
  liked?: boolean;
  bookmarked?: boolean;
  onPress?: () => void;
  onToggleLike?: () => void;
  onToggleBookmark?: () => void;
  onMenuPress?: () => void;
  compactBookmark?: boolean;
}

export function CommunityPostCard({
  post,
  liked = false,
  bookmarked = false,
  onPress,
  onToggleLike,
  onToggleBookmark,
  onMenuPress,
  compactBookmark = false,
}: CommunityPostCardProps) {
  const subtitle = post.city ? `${post.city} • ${post.timeAgo}` : post.timeAgo;
  const commentsLabel =
    post.comments.length === 1 ? '1 Comment' : `${post.comments.length} Comments`;

  return (
    <Card
      variant="default"
      onPress={onPress}
      accessibilityLabel={`Community post by ${post.authorName}`}
      style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.authorGroup}>
          <Avatar
            name={post.authorName}
            size={40}
            tone={post.isAnonymous ? 'terracotta' : 'mint'}
          />
          <View style={styles.authorMeta}>
            <AppText variant="titleMd" color={Colors.primaryText} numberOfLines={1}>
              {post.authorName}
            </AppText>
            <AppText variant="labelSm" color={Colors.onSurfaceVariant} numberOfLines={1}>
              {compactBookmark ? `Community Post • ${post.category}` : subtitle}
            </AppText>
          </View>
        </View>

        <View style={styles.trailingActions}>
          {compactBookmark && onToggleBookmark ? (
            <Pressable
              onPress={onToggleBookmark}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel="Remove post from saved"
              style={[styles.iconCircle, styles.iconCircleActive]}>
              <AppIcon name="bookmark" size={20} color={Colors.darkGreen} />
            </Pressable>
          ) : (
            <>
              <Badge label={post.category} tone="lavender" />
              {onMenuPress ? (
                <Pressable
                  onPress={onMenuPress}
                  hitSlop={8}
                  accessibilityRole="button"
                  accessibilityLabel="Post options">
                  <AppIcon name="more_vert" size={20} color={Colors.onSurfaceVariant} />
                </Pressable>
              ) : null}
            </>
          )}
        </View>
      </View>

      <AppText variant="bodyLg" color={Colors.primaryText}>
        {post.body}
      </AppText>

      <View style={styles.footerRow}>
        {compactBookmark ? (
          <>
            <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
              {commentsLabel}
            </AppText>
            <AppText variant="labelMd" color={Colors.darkGreen}>
              View Discussion
            </AppText>
          </>
        ) : (
          <>
            <View style={styles.metricsRow}>
              <Pressable
                onPress={onToggleLike}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={liked ? 'Unlike post' : 'Like post'}
                style={styles.metricButton}>
                <AppIcon
                  name={liked ? 'favorite' : 'favorite_border'}
                  size={20}
                  color={liked ? Colors.error : Colors.onSurfaceVariant}
                />
                <AppText
                  variant="labelMd"
                  color={liked ? Colors.error : Colors.onSurfaceVariant}>
                  {post.likesCount}
                </AppText>
              </Pressable>

              <View style={styles.metricButton}>
                <AppIcon
                  name="chat_bubble_outline"
                  size={18}
                  color={Colors.onSurfaceVariant}
                />
                <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
                  {commentsLabel}
                </AppText>
              </View>
            </View>

            {onToggleBookmark ? (
              <Pressable
                onPress={onToggleBookmark}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Save post'}
                style={[styles.iconCircle, bookmarked && styles.iconCircleActive]}>
                <AppIcon
                  name={bookmarked ? 'bookmark' : 'bookmark_border'}
                  size={20}
                  color={bookmarked ? Colors.darkGreen : Colors.onSurfaceVariant}
                />
              </Pressable>
            ) : null}
          </>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  authorGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  authorMeta: {
    flex: 1,
    gap: 2,
  },
  trailingActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineSubtle,
  },
  metricsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  metricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 32,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: Radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleActive: {
    backgroundColor: Colors.softMint,
  },
});
