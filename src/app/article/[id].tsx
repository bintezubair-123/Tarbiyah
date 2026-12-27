import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Share, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/features';
import {
  AppIcon,
  AppText,
  Badge,
  Button,
  Card,
  ScreenContainer,
  UrduText,
} from '@/components/ui';
import { Illustrations } from '@/constants/assets';
import { useAppState } from '@/context';
import { MOCK_ARTICLES } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 11: Article Details
 * Dynamic Urdu article reader with hero illustration, local RTL paragraphs,
 * Practical Tip callout, bookmarking, share action, and Related Articles links.
 */
export default function ArticleDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isArticleBookmarked, toggleArticleBookmark, markArticleRead } = useAppState();

  const article = MOCK_ARTICLES.find((item) => item.id === id) ?? MOCK_ARTICLES[0];
  const [notice, setNotice] = useState<'saved' | 'shared' | null>(null);

  useEffect(() => {
    if (article) {
      markArticleRead(article.id);
    }
  }, [article, markArticleRead]);

  if (!article) {
    return (
      <ScreenContainer>
        <EmptyState
          icon="menu_book"
          title="Article Not Found"
          description="We could not find this Urdu parenting guide right now."
          actionLabel="Go Back"
          onActionPress={() => router.back()}
        />
      </ScreenContainer>
    );
  }

  const bookmarked = isArticleBookmarked(article.id);
  const relatedArticles = (article.relatedArticleIds ?? [])
    .map((relId) => MOCK_ARTICLES.find((item) => item.id === relId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleToggleBookmark = () => {
    const nextSaved = !bookmarked;
    toggleArticleBookmark(article.id);
    setNotice(nextSaved ? 'saved' : null);
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${article.titleUrdu}\n\n${article.summaryUrdu}\n— Shared from Tarbiyah`,
      });
    } catch {
      setNotice('shared');
    }
  };

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      {/* Custom Article Reader Top Bar */}
      <View style={styles.topBar}>
        <Button
          variant="icon"
          icon="arrow_back"
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          style={styles.iconBtn}
        />

        <View style={styles.rightActions}>
          <Pressable
            onPress={handleToggleBookmark}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Save article'}
            style={[styles.iconBtn, bookmarked && styles.iconBtnActive]}>
            <AppIcon
              name={bookmarked ? 'bookmark' : 'bookmark_border'}
              size={20}
              color={Colors.darkGreen}
            />
          </Pressable>

          <Button
            variant="icon"
            icon="bookmarks"
            onPress={() => router.push('/bookmarks')}
            accessibilityLabel="View saved bookmarks"
            style={styles.iconBtn}
          />

          <Button
            variant="icon"
            icon="share"
            onPress={() => {
              void handleShare();
            }}
            accessibilityLabel="Share article"
            style={styles.iconBtn}
          />
        </View>
      </View>

      {/* Inline Feedback Notice */}
      {notice ? (
        <Card variant="mint" padding={12} style={styles.noticeBanner}>
          <AppText variant="labelMd" color={Colors.darkGreen}>
            {notice === 'saved'
              ? 'Saved for later reading'
              : 'Article link ready to share'}
          </AppText>
          <Pressable
            onPress={() => (notice === 'saved' ? router.push('/bookmarks') : setNotice(null))}
            hitSlop={8}>
            <AppText variant="labelMd" color={Colors.darkGreen} style={styles.underline}>
              {notice === 'saved' ? 'View Saved' : 'Dismiss'}
            </AppText>
          </Pressable>
        </Card>
      ) : null}

      {/* Meta & Urdu Headline */}
      <View style={styles.metaRow}>
        <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
          {article.readMinutes} min read • {article.ageRangeLabel}
        </AppText>
        <Badge label={article.categoryUrdu} tone={article.badgeTone} isUrdu />
      </View>

      <UrduText variant="urduHeadline" color={Colors.primaryText}>
        {article.titleUrdu}
      </UrduText>

      {/* Hero Illustration */}
      <View style={styles.heroFrame}>
        <Image
          source={Illustrations[article.illustration ?? 'articleListening']}
          style={styles.heroImage}
          contentFit="cover"
          transition={200}
          accessibilityLabel={article.titleUrdu}
        />
      </View>

      {/* Urdu Article Body */}
      <Card variant="default" style={styles.bodyCard}>
        {article.bodyUrdu.map((paragraph, index) => (
          <UrduText key={`p-${index}`} variant="urduBody" color={Colors.primaryText}>
            {paragraph}
          </UrduText>
        ))}

        <Card variant="gold" padding={14} style={styles.tipBox}>
          <UrduText variant="urduBody" color={Colors.darkGreen}>
            {article.practicalTipUrdu}
          </UrduText>
        </Card>
      </Card>

      {/* Related Articles */}
      {relatedArticles.length > 0 ? (
        <View style={styles.relatedSection}>
          <AppText variant="titleMd">Related Articles</AppText>
          {relatedArticles.map((related) => (
            <Card
              key={related.id}
              variant="default"
              onPress={() =>
                router.push({ pathname: '/article/[id]', params: { id: related.id } })
              }
              accessibilityLabel={`Open related article ${related.titleUrdu}`}
              style={styles.relatedCard}>
              <AppIcon name="arrow_back" size={20} color={Colors.darkGreen} />
              <UrduText variant="urduTitle" color={Colors.primaryText} style={styles.relatedTitle}>
                {related.titleUrdu}
              </UrduText>
            </Card>
          ))}
        </View>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnActive: {
    backgroundColor: Colors.softMint,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  underline: {
    textDecorationLine: 'underline',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  heroFrame: {
    borderRadius: Radii.xl,
    overflow: 'hidden',
    backgroundColor: Colors.softMint,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
  },
  heroImage: {
    width: '100%',
    height: 196,
  },
  bodyCard: {
    gap: Spacing.md,
  },
  tipBox: {
    marginTop: 4,
  },
  relatedSection: {
    gap: 10,
    paddingTop: Spacing.xs,
  },
  relatedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  relatedTitle: {
    flex: 1,
  },
});
