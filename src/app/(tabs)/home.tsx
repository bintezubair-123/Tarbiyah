import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { IslamicStarMotif } from '@/components/brand';
import { ActivityCard, ArticleCard, ProgressBar } from '@/components/features';
import { AppHeader } from '@/components/navigation';
import { AppIcon, AppText, Badge, Card, ScreenContainer, UrduText } from '@/components/ui';
import { useAppState } from '@/context';
import { MOCK_ACTIVITIES, MOCK_ARTICLES } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';
import { formatGregorianDate, formatHijriDateUrdu } from '@/utils/hijri';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning!';
  if (hour < 17) return 'Good Afternoon!';
  return 'Good Evening!';
}

/**
 * Screen 9: Home Dashboard
 * Warm, bilingual overview featuring Hijri date card, gentle daily progress,
 * Today's Urdu Parenting Guide, Today's Activity, Community Highlight, and Gentle Reminder.
 */
export default function HomeScreen() {
  const {
    user,
    settings,
    posts,
    unreadNotificationCount,
    completedActivities,
    articlesReadIds,
    isArticleBookmarked,
    toggleArticleBookmark,
    isActivityCompleted,
  } = useAppState();

  const firstName = user.fullName.trim().split(' ')[0] || 'Ayesha';
  const featuredArticle = MOCK_ARTICLES.find((a) => a.featured) ?? MOCK_ARTICLES[0];
  const dailyActivity = MOCK_ACTIVITIES[0];
  const highlightPost = posts[0];

  // Gentle daily step progress (capped at 3 steps, never guilt-inducing)
  const completedToday = Math.min(
    3,
    (articlesReadIds.length > 0 ? 1 : 0) +
      (completedActivities.length > 0 ? 1 : 0) +
      (isActivityCompleted(dailyActivity.id) ? 1 : 0)
  );
  const progressRatio = completedToday / 3;
  const progressPercent = Math.round(progressRatio * 100);

  return (
    <ScreenContainer
      edges={['top', 'left', 'right']}
      contentContainerStyle={styles.content}>
      {/* Personalized Greeting Header */}
      <AppHeader
        subtitle={getGreeting()}
        title={`Welcome, ${firstName}`}
        rightSlot={
          <Pressable
            onPress={() => router.push('/notifications')}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            style={({ pressed }) => [styles.bellButton, pressed && styles.pressed]}>
            <AppIcon name="notifications" size={22} color={Colors.primaryText} />
            {unreadNotificationCount > 0 ? (
              <View style={styles.bellDot}>
                <Badge dot />
              </View>
            ) : null}
          </Pressable>
        }
      />

      {/* Hijri & Gregorian Date Card */}
      <Card variant="gold" padding={14} style={styles.hijriCard}>
        <View style={styles.hijriWatermark}>
          <IslamicStarMotif size={92} variant="watermark" opacity={0.28} />
        </View>

        <View style={styles.hijriLeft}>
          <View style={styles.moonCircle}>
            <AppIcon name="dark_mode" size={20} color={Colors.darkGreen} />
          </View>
          <View style={styles.hijriTextBlock}>
            <UrduText variant="urduTitle" align="left" color={Colors.primaryText} style={styles.hijriUrdu}>
              {formatHijriDateUrdu(new Date(), settings.hijriOffset)}
            </UrduText>
            <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
              {formatGregorianDate()}
            </AppText>
          </View>
        </View>

        <Pressable
          onPress={() => router.push('/profile/settings')}
          hitSlop={6}
          accessibilityRole="button"
          accessibilityLabel="Adjust Hijri date"
          style={({ pressed }) => [styles.tuneButton, pressed && styles.pressed]}>
          <AppIcon name="tune" size={20} color={Colors.darkGreen} />
        </Pressable>
      </Card>

      {/* Daily Progress Card */}
      <Card variant="mint" style={styles.progressCard}>
        <View style={styles.sectionHeaderRow}>
          <View style={styles.progressTitleRow}>
            <AppIcon name="spa" size={20} color={Colors.darkGreen} />
            <AppText variant="titleMd" color={Colors.primaryText}>
              Daily Progress
            </AppText>
          </View>
          <Pressable
            onPress={() => router.navigate('/(tabs)/progress')}
            hitSlop={8}
            accessibilityRole="link">
            <AppText variant="labelMd" color={Colors.darkGreen} style={styles.underlineLink}>
              View All
            </AppText>
          </Pressable>
        </View>

        <ProgressBar progress={progressRatio} height={8} />

        <View style={styles.sectionHeaderRow}>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            {completedToday} of 3 gentle steps today
          </AppText>
          <AppText variant="labelMd" color={Colors.darkGreen}>
            {progressPercent}%
          </AppText>
        </View>
      </Card>

      {/* Today's Parenting Guide (Featured Urdu Article) */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <AppText variant="titleLg">Today&apos;s Parenting Guide</AppText>
          <Pressable
            onPress={() => router.navigate('/(tabs)/learn')}
            hitSlop={8}
            accessibilityRole="link">
            <AppText variant="labelMd" color={Colors.darkGreen} style={styles.underlineLink}>
              Library
            </AppText>
          </Pressable>
        </View>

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

      {/* Today's Activity */}
      <View style={styles.section}>
        <AppText variant="titleLg">Today&apos;s Activity</AppText>
        <ActivityCard
          activity={dailyActivity}
          completed={isActivityCompleted(dailyActivity.id)}
          onStartPress={() =>
            router.push({ pathname: '/activity/[id]', params: { id: dailyActivity.id } })
          }
        />
      </View>

      {/* Community Highlights */}
      {highlightPost ? (
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <AppText variant="titleLg">Community Highlights</AppText>
            <Pressable
              onPress={() => router.navigate('/(tabs)/community')}
              hitSlop={8}
              accessibilityRole="link">
              <AppText variant="labelMd" color={Colors.darkGreen} style={styles.underlineLink}>
                See Feed
              </AppText>
            </Pressable>
          </View>

          <Card
            variant="lavender"
            onPress={() =>
              router.push({ pathname: '/community/[id]', params: { id: highlightPost.id } })
            }
            accessibilityLabel="Open highlighted community discussion"
            style={styles.highlightCard}>
            <View style={styles.sectionHeaderRow}>
              <AppText variant="labelMd" color={Colors.primaryText}>
                {highlightPost.authorName}
                {highlightPost.city ? ` • ${highlightPost.city}` : ''}
              </AppText>
              <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
                {highlightPost.comments.length} replies
              </AppText>
            </View>
            <AppText variant="bodyMd" color={Colors.primaryText} numberOfLines={2}>
              &ldquo;{highlightPost.body}&rdquo;
            </AppText>
          </Card>
        </View>
      ) : null}

      {/* Gentle Reminder (Daily Parenting Inspiration) */}
      <Card variant="mint" style={styles.reminderCard}>
        <View style={styles.reminderIconCircle}>
          <AppIcon name="auto_awesome" size={20} color={Colors.darkGreen} />
        </View>
        <View style={styles.reminderCopy}>
          <AppText variant="labelLg" color={Colors.darkGreen}>
            Gentle Reminder
          </AppText>
          <AppText variant="bodyMd" color={Colors.primaryText}>
            Every patient, loving moment with your child is a quiet blessing for your home.
          </AppText>
        </View>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.lg,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 8,
    right: 9,
  },
  pressed: {
    opacity: 0.85,
  },
  hijriCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    gap: Spacing.sm,
  },
  hijriWatermark: {
    position: 'absolute',
    right: -12,
    bottom: -16,
  },
  hijriLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  moonCircle: {
    width: 42,
    height: 42,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hijriTextBlock: {
    flex: 1,
    gap: 2,
  },
  hijriUrdu: {
    lineHeight: 30,
    writingDirection: 'rtl',
  },
  tuneButton: {
    width: 40,
    height: 40,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineWarm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressCard: {
    gap: 10,
  },
  progressTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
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
  underlineLink: {
    textDecorationLine: 'underline',
  },
  highlightCard: {
    gap: 6,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  reminderIconCircle: {
    width: 38,
    height: 38,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderCopy: {
    flex: 1,
    gap: 2,
  },
});
