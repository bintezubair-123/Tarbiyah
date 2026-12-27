import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon, AppText, Badge, Card, UrduText } from '@/components/ui';
import { Illustrations } from '@/constants/assets';
import { Colors, Radii, Spacing } from '@/theme';
import type { Article } from '@/types';

export interface ArticleCardProps {
  article: Article;
  bookmarked?: boolean;
  onPress?: () => void;
  onToggleBookmark?: () => void;
  variant?: 'featured' | 'compact' | 'bookmark';
}

export function ArticleCard({
  article,
  bookmarked = false,
  onPress,
  onToggleBookmark,
  variant = article.featured ? 'featured' : 'compact',
}: ArticleCardProps) {
  const isFeatured = variant === 'featured';
  const showIllustration = isFeatured && article.illustration;

  return (
    <Card
      variant={isFeatured ? 'mint' : 'default'}
      elevated={isFeatured}
      onPress={onPress}
      accessibilityLabel={`Read article: ${article.titleUrdu}`}
      style={styles.card}>
      <View style={styles.metaRow}>
        <View style={styles.badgeGroup}>
          <Badge label={article.categoryUrdu} tone={article.badgeTone} isUrdu />
          {variant === 'bookmark' ? (
            <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
              Article
            </AppText>
          ) : null}
        </View>

        <View style={styles.rightMeta}>
          {isFeatured ? (
            <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
              {article.readMinutes} min read
            </AppText>
          ) : null}

          {onToggleBookmark ? (
            <Pressable
              onPress={onToggleBookmark}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Save article'}
              style={[styles.bookmarkBtn, bookmarked && styles.bookmarkBtnActive]}>
              <AppIcon
                name={bookmarked ? 'bookmark' : 'bookmark_border'}
                size={20}
                color={Colors.darkGreen}
              />
            </Pressable>
          ) : null}
        </View>
      </View>

      {showIllustration && article.illustration ? (
        <View style={styles.imageWrapper}>
          <Image
            source={Illustrations[article.illustration]}
            style={styles.image}
            contentFit="cover"
            transition={180}
          />
        </View>
      ) : null}

      <View style={styles.urduBlock}>
        <UrduText variant="urduTitle" color={Colors.primaryText}>
          {article.titleUrdu}
        </UrduText>
        <UrduText variant="urduCaption" color={Colors.onSurfaceVariant}>
          {article.summaryUrdu}
        </UrduText>
      </View>

      {!isFeatured ? (
        <View style={styles.footerRow}>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            {article.readMinutes} min read • {article.ageRangeLabel}
          </AppText>
          <AppText variant="labelMd" color={Colors.darkGreen}>
            Read Article
          </AppText>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  badgeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flexShrink: 1,
  },
  rightMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  bookmarkBtn: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkBtnActive: {
    backgroundColor: Colors.softMint,
    borderColor: Colors.outlineSubtle,
  },
  imageWrapper: {
    borderRadius: Radii.md,
    overflow: 'hidden',
    backgroundColor: Colors.white,
  },
  image: {
    width: '100%',
    height: 156,
  },
  urduBlock: {
    gap: 4,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineSubtle,
  },
});
