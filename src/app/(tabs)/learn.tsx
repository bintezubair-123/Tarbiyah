import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ArticleCard, EmptyState } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { AppIcon, AppText, Badge, Chip, ScreenContainer, SearchBar } from '@/components/ui';
import { useAppState } from '@/context';
import { MOCK_ARTICLES, URDU_CATEGORIES } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';
import type { UrduCategoryId } from '@/types';

const FILTER_OPTIONS: { id: UrduCategoryId | 'all'; labelUrdu: string }[] = [
  { id: 'all', labelUrdu: 'تمام مضامین' },
  ...URDU_CATEGORIES,
];

/**
 * Screen 10: Learning Library
 * Urdu parenting articles with live search, local RTL horizontal category filters,
 * Featured Guide card, and AsyncStorage-backed bookmark toggles.
 */
export default function LearnScreen() {
  const { bookmarkedArticleIds, isArticleBookmarked, toggleArticleBookmark } = useAppState();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<UrduCategoryId | 'all'>('all');

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MOCK_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.categoryId === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        article.titleUrdu.toLowerCase().includes(normalized) ||
        article.summaryUrdu.toLowerCase().includes(normalized) ||
        article.categoryUrdu.toLowerCase().includes(normalized) ||
        article.ageRangeLabel.toLowerCase().includes(normalized)
      );
    });
  }, [query, selectedCategory]);

  const featuredArticle = useMemo(() => {
    if (query.trim().length > 0 || selectedCategory !== 'all') return null;
    return filteredArticles.find((a) => a.featured) ?? null;
  }, [filteredArticles, query, selectedCategory]);

  const listArticles = useMemo(() => {
    if (!featuredArticle) return filteredArticles;
    return filteredArticles.filter((a) => a.id !== featuredArticle.id);
  }, [featuredArticle, filteredArticles]);

  return (
    <ScreenContainer
      edges={['top', 'left', 'right']}
      contentContainerStyle={styles.content}>
      <AppHeader
        title="Learning Library"
        rightSlot={
          <Pressable
            onPress={() => router.push('/bookmarks')}
            accessibilityRole="button"
            accessibilityLabel="Saved articles"
            style={({ pressed }) => [styles.savedButton, pressed && styles.pressed]}>
            <AppIcon name="bookmarks" size={20} color={Colors.darkGreen} />
            {bookmarkedArticleIds.length > 0 ? (
              <View style={styles.savedDot}>
                <Badge dot />
              </View>
            ) : null}
          </Pressable>
        }
      />

      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search Urdu articles..."
      />

      {/* Local RTL horizontal category chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}>
        {FILTER_OPTIONS.map((category) => (
          <Chip
            key={category.id}
            label={category.labelUrdu}
            isUrdu
            selected={selectedCategory === category.id}
            onPress={() => setSelectedCategory(category.id)}
          />
        ))}
      </ScrollView>

      {/* Featured Guide */}
      {featuredArticle ? (
        <View style={styles.section}>
          <AppText variant="titleMd">Featured Guide</AppText>
          <ArticleCard
            article={featuredArticle}
            variant="featured"
            bookmarked={isArticleBookmarked(featuredArticle.id)}
            onToggleBookmark={() => toggleArticleBookmark(featuredArticle.id)}
            onPress={() =>
              router.push({ pathname: '/article/[id]', params: { id: featuredArticle.id } })
            }
          />
        </View>
      ) : null}

      {/* Recently Published / Filtered Articles */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <AppText variant="titleMd">
            {query.trim() || selectedCategory !== 'all' ? 'Matching Articles' : 'Recently Published'}
          </AppText>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            {filteredArticles.length} guides
          </AppText>
        </View>

        {listArticles.length > 0 ? (
          <View style={styles.articlesList}>
            {listArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                variant="compact"
                bookmarked={isArticleBookmarked(article.id)}
                onToggleBookmark={() => toggleArticleBookmark(article.id)}
                onPress={() =>
                  router.push({ pathname: '/article/[id]', params: { id: article.id } })
                }
              />
            ))}
          </View>
        ) : !featuredArticle ? (
          <EmptyState
            icon="search"
            title="No Articles Found"
            description="Try a different keyword or browse all Urdu parenting categories."
            actionLabel="Show All Articles"
            onActionPress={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
          />
        ) : null}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  savedButton: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  savedDot: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  pressed: {
    opacity: 0.85,
  },
  chipsRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.sm,
    paddingVertical: 2,
  },
  section: {
    gap: 10,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  articlesList: {
    gap: 12,
  },
});
