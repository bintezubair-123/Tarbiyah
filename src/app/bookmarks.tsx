import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ArticleCard, CommunityPostCard, EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { Badge, ScreenContainer, SegmentedControl } from '@/components/ui';
import { useAppState } from '@/context';
import { MOCK_ARTICLES } from '@/data';
import { Spacing } from '@/theme';

type BookmarkFilter = 'all' | 'articles' | 'posts';

/**
 * Screen 25: Saved for Later (Bookmarks)
 * Segmented filter (`All / Articles / Posts`) combining saved RTL Urdu articles
 * and saved English community posts with persistent remove-bookmark actions.
 */
export default function BookmarksScreen() {
  const {
    bookmarkedArticleIds,
    bookmarkedPostIds,
    posts,
    toggleArticleBookmark,
    togglePostBookmark,
  } = useAppState();

  const [filter, setFilter] = useState<BookmarkFilter>('all');

  const savedArticles = useMemo(
    () => MOCK_ARTICLES.filter((a) => bookmarkedArticleIds.includes(a.id)),
    [bookmarkedArticleIds]
  );

  const savedPosts = useMemo(
    () => posts.filter((p) => bookmarkedPostIds.includes(p.id)),
    [bookmarkedPostIds, posts]
  );

  const totalCount = savedArticles.length + savedPosts.length;
  const showArticles = filter === 'all' || filter === 'articles';
  const showPosts = filter === 'all' || filter === 'posts';

  const filterOptions = [
    { value: 'all' as const, label: `All (${totalCount})` },
    { value: 'articles' as const, label: `Articles (${savedArticles.length})` },
    { value: 'posts' as const, label: `Posts (${savedPosts.length})` },
  ];

  const hasVisibleItems =
    (showArticles && savedArticles.length > 0) || (showPosts && savedPosts.length > 0);

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      <AppHeader
        showBack
        title="Saved for Later"
        onBack={() => router.back()}
        rightSlot={<Badge label={`${totalCount} Saved`} tone="gold" />}
      />

      <SegmentedControl
        options={filterOptions}
        selectedValue={filter}
        onChange={setFilter}
        variant="pill"
      />

      {hasVisibleItems ? (
        <View style={styles.list}>
          {showArticles
            ? savedArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="bookmark"
                  bookmarked
                  onToggleBookmark={() => toggleArticleBookmark(article.id)}
                  onPress={() =>
                    router.push({ pathname: '/article/[id]', params: { id: article.id } })
                  }
                />
              ))
            : null}

          {showPosts
            ? savedPosts.map((post) => (
                <CommunityPostCard
                  key={post.id}
                  post={post}
                  compactBookmark
                  bookmarked
                  onToggleBookmark={() => togglePostBookmark(post.id)}
                  onPress={() =>
                    router.push({ pathname: '/community/[id]', params: { id: post.id } })
                  }
                />
              ))
            : null}
        </View>
      ) : (
        <EmptyState
          icon="bookmarks"
          title="Nothing Saved Yet"
          description="Bookmark helpful Urdu guides or comforting community discussions to read quietly later."
          actionLabel="Explore Articles"
          onActionPress={() => router.navigate('/(tabs)/learn')}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  list: {
    gap: 12,
  },
});
