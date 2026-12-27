import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { CommunityPostCard, EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { AppIcon, AppText, Card, Chip, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { COMMUNITY_CATEGORIES } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';
import type { CommunityCategory } from '@/types';

const FILTER_CATEGORIES: (CommunityCategory | 'All')[] = ['All', ...COMMUNITY_CATEGORIES];

/**
 * Screen 15: Mothers' Circle (Community Feed)
 * Category filtering, interactive likes & bookmarks persisted to AsyncStorage,
 * named & anonymous post cards, and Phase 5 shortcuts for Create Post & Post Details.
 */
export default function CommunityScreen() {
  const {
    posts,
    likedPostIds,
    isPostBookmarked,
    togglePostLike,
    togglePostBookmark,
    blockAuthor,
  } = useAppState();

  const [selectedCategory, setSelectedCategory] = useState<CommunityCategory | 'All'>('All');

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return posts;
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  const handlePostMenu = (authorName: string, isAnonymous: boolean) => {
    Alert.alert('Post Options', 'Keep Mothers\' Circle respectful and supportive.', [
      {
        text: 'Report Post',
        onPress: () =>
          Alert.alert('Thank You', 'This post has been flagged for gentle review.'),
      },
      ...(!isAnonymous
        ? [
            {
              text: `Hide posts by ${authorName}`,
              style: 'destructive' as const,
              onPress: () => blockAuthor(authorName),
            },
          ]
        : []),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <ScreenContainer
      edges={['top', 'left', 'right']}
      contentContainerStyle={styles.content}>
      <AppHeader
        title="Mothers' Circle"
        rightSlot={
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => router.push('/bookmarks')}
              accessibilityRole="button"
              accessibilityLabel="Saved posts"
              style={({ pressed }) => [styles.savedIconBtn, pressed && styles.pressed]}>
              <AppIcon name="bookmarks" size={20} color={Colors.darkGreen} />
            </Pressable>

            <Pressable
              onPress={() => router.push('/community/create')}
              accessibilityRole="button"
              accessibilityLabel="Create Post"
              style={({ pressed }) => [styles.createBtn, pressed && styles.pressed]}>
              <AppIcon name="edit_square" size={18} color={Colors.white} />
              <AppText variant="labelMd" color={Colors.white}>
                Create Post
              </AppText>
            </Pressable>
          </View>
        }
      />

      {/* Supportive Banner */}
      <Card variant="gold" padding={14} style={styles.banner}>
        <AppIcon name="diversity_3" size={20} color={Colors.darkGreen} />
        <AppText variant="bodyMd" color={Colors.primaryText} style={styles.flex}>
          A supportive, respectful circle for Muslim mothers across Pakistan.
        </AppText>
      </Card>

      {/* Category Filter Strip */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}>
        {FILTER_CATEGORIES.map((category) => (
          <Chip
            key={category}
            label={category}
            selected={selectedCategory === category}
            onPress={() => setSelectedCategory(category)}
          />
        ))}
      </ScrollView>

      {/* Feed List */}
      {filteredPosts.length > 0 ? (
        <View style={styles.postsList}>
          {filteredPosts.map((post) => (
            <CommunityPostCard
              key={post.id}
              post={post}
              liked={likedPostIds.includes(post.id)}
              bookmarked={isPostBookmarked(post.id)}
              onToggleLike={() => togglePostLike(post.id)}
              onToggleBookmark={() => togglePostBookmark(post.id)}
              onMenuPress={() => handlePostMenu(post.authorName, post.isAnonymous)}
              onPress={() =>
                router.push({ pathname: '/community/[id]', params: { id: post.id } })
              }
            />
          ))}
        </View>
      ) : (
        <EmptyState
          icon="forum"
          title="No Discussions Here Yet"
          description="Be the first to check another topic or view all conversations in Mothers' Circle."
          actionLabel="View All Posts"
          onActionPress={() => setSelectedCategory('All')}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  savedIconBtn: {
    width: 42,
    height: 42,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createBtn: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    borderRadius: Radii.full,
    backgroundColor: Colors.darkGreen,
  },
  pressed: {
    opacity: 0.85,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  flex: {
    flex: 1,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: 2,
  },
  postsList: {
    gap: 12,
  },
});
