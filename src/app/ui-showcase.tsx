import { useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { IslamicStarMotif, TarbiyahLogo } from '@/components/brand';
import {
  ActivityCard,
  ArticleCard,
  ChildProfileCard,
  CommentItem,
  CommunityPostCard,
  EmptyState,
  NotificationCard,
  ProgressBar,
} from '@/components/features';
import { AppHeader, TarbiyahTabBar } from '@/components/navigation';
import {
  AppText,
  Avatar,
  Badge,
  Button,
  Card,
  Chip,
  InputField,
  ScreenContainer,
  SearchBar,
  SegmentedControl,
  SettingRow,
  ToggleRow,
  UrduText,
} from '@/components/ui';
import { useAppState } from '@/context';
import {
  MOCK_ACTIVITIES,
  MOCK_ARTICLES,
  MOCK_CHILD_PROFILES,
  MOCK_NOTIFICATIONS,
  URDU_CATEGORIES,
} from '@/data';
import { Colors, Radii, Spacing } from '@/theme';
import type { HijriOffset } from '@/types';
import { formatGregorianDate, formatHijriDateUrdu } from '@/utils/hijri';

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <AppText variant="headlineMd" color={Colors.darkGreen}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {children}
    </View>
  );
}

const SWATCHES = [
  { label: 'Primary', hex: Colors.primaryGreen, darkText: false },
  { label: 'Dark Green', hex: Colors.darkGreen, darkText: false },
  { label: 'Soft Mint', hex: Colors.softMint, darkText: true },
  { label: 'Warm Cream', hex: Colors.warmCream, darkText: true },
  { label: 'Muted Gold', hex: Colors.mutedGold, darkText: true },
  { label: 'Gold Tint', hex: Colors.goldTint, darkText: true },
  { label: 'Terracotta', hex: Colors.softTerracotta, darkText: true },
  { label: 'Terra Tint', hex: Colors.terracottaTint, darkText: true },
  { label: 'Lavender', hex: Colors.lavender, darkText: true },
  { label: 'Error', hex: Colors.error, darkText: false },
] as const;

const HIJRI_OPTIONS: { value: HijriOffset; label: string }[] = [
  { value: -1, label: '-1 Day' },
  { value: 0, label: 'Default (0)' },
  { value: 1, label: '+1 Day' },
];

const BOOKMARK_FILTERS = [
  { value: 'all', label: 'All (4)' },
  { value: 'articles', label: 'Articles (2)' },
  { value: 'posts', label: 'Posts (2)' },
] as const;

export default function UiShowcaseScreen() {
  const {
    posts,
    likedPostIds,
    isArticleBookmarked,
    toggleArticleBookmark,
    isPostBookmarked,
    togglePostBookmark,
    togglePostLike,
    settings,
    setHijriOffset,
    updateSettings,
  } = useAppState();

  const [searchValue, setSearchValue] = useState('');
  const [selectedUrduCategory, setSelectedUrduCategory] = useState('islami-tarbiyat');
  const [selectedEnglishChip, setSelectedEnglishChip] = useState('Parenting Tips');
  const [bookmarkFilter, setBookmarkFilter] = useState<'all' | 'articles' | 'posts'>('all');
  const [nameInput, setNameInput] = useState('Ayesha Siddiqui');
  const [passwordInput, setPasswordInput] = useState('tarbiyah123');
  const [urduNote, setUrduNote] = useState('');
  const [previewTabIndex, setPreviewTabIndex] = useState(0);
  const [feedback, setFeedback] = useState<string>('Tap any control to test touch feedback.');
  const [readIds, setReadIds] = useState<string[]>([]);

  const featuredArticle = MOCK_ARTICLES[0];
  const compactArticle = MOCK_ARTICLES[1];
  const dailyActivity = MOCK_ACTIVITIES[0];
  const samplePost = posts[0];
  const anonymousPost = posts[1];

  const previewTabRoutes = [
    { key: 'home-preview', name: 'index' },
    { key: 'learn-preview', name: 'learn' },
    { key: 'community-preview', name: 'community' },
    { key: 'progress-preview', name: 'progress' },
    { key: 'profile-preview', name: 'profile' },
  ];

  return (
    <ScreenContainer
      edges={['top', 'left', 'right']}
      contentContainerStyle={styles.scrollContent}>
      {/* Temporary banner */}
      <Card variant="gold" style={styles.banner}>
        <View style={styles.bannerRow}>
          <Badge label="Temporary Preview" tone="white" icon="auto_awesome" />
          <AppText variant="labelSm" color={Colors.darkGreen}>
            Phase 2 QA
          </AppText>
        </View>
        <AppText variant="titleLg">Tarbiyah UI Component Showcase</AppText>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          Inspect spacing, colors, shadows, touch targets, Material Symbols, and Urdu Nastaliq
          line-height directly on Android.
        </AppText>
        <AppText variant="labelSm" color={Colors.darkGreen}>
          Status: {feedback}
        </AppText>
      </Card>

      {/* Brand & Headers */}
      <Section title="Brand Marks & Headers" subtitle="SVG logos, geometric motifs, AppHeader">
        <Card variant="default" style={styles.stackSm}>
          <View style={styles.brandRow}>
            <TarbiyahLogo framed frameSize={72} />
            <TarbiyahLogo size={48} />
            <TarbiyahLogo size={32} showBud={false} />
            <IslamicStarMotif size={44} variant="filled" />
            <IslamicStarMotif size={52} variant="watermark" opacity={0.6} />
          </View>
        </Card>

        <Card variant="default" padding={12} style={styles.stackXs}>
          <AppHeader
            title="Welcome, Ayesha"
            subtitle="Good Morning!"
            rightSlot={
              <Button
                variant="icon"
                icon="notifications"
                accessibilityLabel="Notifications"
                onPress={() => setFeedback('Notification icon button pressed')}
              />
            }
          />
          <View style={styles.divider} />
          <AppHeader
            showBack
            title="Article Details"
            onBack={() => setFeedback('Back button pressed')}
            rightSlot={
              <Button
                variant="icon"
                icon="bookmark_border"
                accessibilityLabel="Bookmark"
                onPress={() => setFeedback('Bookmark icon button pressed')}
              />
            }
          />
        </Card>
      </Section>

      {/* Color Tokens */}
      <Section title="Color Palette" subtitle="Exact Tarbiyah design tokens">
        <View style={styles.swatchGrid}>
          {SWATCHES.map((swatch) => (
            <View
              key={swatch.label}
              style={[styles.swatch, { backgroundColor: swatch.hex }]}>
              <AppText
                variant="labelSm"
                color={swatch.darkText ? Colors.primaryText : Colors.white}>
                {swatch.label}
              </AppText>
              <AppText
                variant="labelSm"
                color={swatch.darkText ? Colors.onSurfaceVariant : Colors.softMint}
                style={styles.swatchHex}>
                {swatch.hex}
              </AppText>
            </View>
          ))}
        </View>
      </Section>

      {/* Typography */}
      <Section
        title="English Typography (Nunito)"
        subtitle="Weight-specific Android font keys, no faux bold">
        <Card variant="default" style={styles.stackXs}>
          <AppText variant="displayLg">Display Lg 32/38</AppText>
          <AppText variant="headlineLg">Headline Lg 24/32</AppText>
          <AppText variant="headlineMd">Headline Md 20/28</AppText>
          <AppText variant="titleLg">Title Lg 18/24</AppText>
          <AppText variant="titleMd">Title Md 16/22</AppText>
          <AppText variant="bodyLg">Body Lg 15/22 — Every little step matters.</AppText>
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
            Body Md 14/20 — Warm, calm, encouraging guidance.
          </AppText>
          <AppText variant="labelLg">Label Lg 15/20 — Start Activity</AppText>
          <AppText variant="labelMd">Label Md 12/16 — Ages 3–5 years</AppText>
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            Label Sm 12/14 — 4 min read
          </AppText>
        </Card>
      </Section>

      <Section
        title="Urdu Typography (Noto Nastaliq Urdu)"
        subtitle="Check ascenders, descenders, and diacritics for clipping">
        <Card variant="gold" style={styles.stackSm}>
          <AppText variant="labelSm" color={Colors.darkGreen}>
            urduHeadline (20/42) — Bordered box checks clipping:
          </AppText>
          <View style={styles.clipCheckBox}>
            <UrduText variant="urduHeadline">بچوں کی بات توجہ سے سنیں</UrduText>
          </View>

          <AppText variant="labelSm" color={Colors.darkGreen}>
            urduTitle (17/36):
          </AppText>
          <View style={styles.clipCheckBox}>
            <UrduText variant="urduTitle">
              آج اپنے بچے کے ساتھ دس منٹ گزاریں
            </UrduText>
          </View>

          <AppText variant="labelSm" color={Colors.darkGreen}>
            urduBody (15/34) with heavy diacritics & salawat:
          </AppText>
          <View style={styles.clipCheckBox}>
            <UrduText variant="urduBody">
              نبی کریم صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ بچوں کی بات پوری توجہ اور محبت سے سنتے تھے۔ جب آپ بچے کی آنکھوں میں دیکھ کر مسکراتی ہیں تو اس کا اعتماد بڑھتا ہے۔
            </UrduText>
          </View>

          <AppText variant="labelSm" color={Colors.darkGreen}>
            urduCaption (13/28):
          </AppText>
          <View style={styles.clipCheckBox}>
            <UrduText variant="urduCaption">
              آج کا عملی مشورہ: پہلے صبر اور دعا کے ساتھ بچے کی پوری بات سنیں۔
            </UrduText>
          </View>
        </Card>
      </Section>

      {/* Buttons */}
      <Section title="Buttons" subtitle="Minimum 48–52dp touch targets">
        <Card variant="default" style={styles.stackSm}>
          <Button
            variant="primary"
            label="Primary Button (Get Started)"
            trailingIcon="arrow_forward"
            onPress={() => setFeedback('Primary button pressed')}
          />
          <Button
            variant="secondary"
            label="Secondary Button (Log In with Google)"
            icon="account_circle"
            onPress={() => setFeedback('Secondary button pressed')}
          />
          <Button
            variant="soft"
            label="Soft Mint Button (Edit Profile)"
            icon="edit"
            onPress={() => setFeedback('Soft button pressed')}
          />
          <Button
            variant="danger"
            label="Danger Button (Delete Account)"
            icon="delete_forever"
            onPress={() => setFeedback('Danger button pressed')}
          />
          <Button
            variant="ghost"
            label="Ghost Button (Return to Log In)"
            onPress={() => setFeedback('Ghost button pressed')}
          />
          <View style={styles.inlineRow}>
            <Button
              variant="primary"
              label="Loading"
              loading
              fullWidth={false}
              style={styles.flex}
            />
            <Button
              variant="secondary"
              label="Disabled"
              disabled
              fullWidth={false}
              style={styles.flex}
            />
            <Button
              variant="icon"
              icon="share"
              accessibilityLabel="Share"
              onPress={() => setFeedback('Icon button pressed')}
            />
          </View>
        </Card>
      </Section>

      {/* Inputs & Search */}
      <Section title="Input Fields & Search Bar" subtitle="English LTR + local Urdu RTL input">
        <Card variant="default" style={styles.stackSm}>
          <SearchBar
            value={searchValue}
            onChangeText={setSearchValue}
            placeholder="Search Urdu articles..."
          />
          <InputField
            label="Full Name"
            leftIcon="person"
            value={nameInput}
            onChangeText={setNameInput}
            placeholder="Ayesha Siddiqui"
          />
          <InputField
            label="Password (toggle visibility)"
            leftIcon="lock"
            isPassword
            value={passwordInput}
            onChangeText={setPasswordInput}
            placeholder="At least 8 characters"
          />
          <InputField
            label="Email with Validation Error"
            leftIcon="mail"
            value="ayesha@"
            errorText="Please enter a valid email address."
            editable={false}
          />
          <InputField
            label="Urdu Reflection Note (RTL Multiline)"
            isUrdu
            multiline
            value={urduNote}
            onChangeText={setUrduNote}
            placeholder="اپنے احساسات یہاں لکھیں (اختیاری)..."
            inputBackgroundColor={Colors.warmCream}
          />
        </Card>
      </Section>

      {/* Chips & Segmented Controls */}
      <Section title="Chips & Segmented Controls" subtitle="Interactive English & Urdu RTL pills">
        <Card variant="default" style={styles.stackSm}>
          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            English Community Categories
          </AppText>
          <View style={styles.wrapRow}>
            {['Parenting Tips', 'Behaviour', 'School & Habits', 'Support'].map((cat) => (
              <Chip
                key={cat}
                label={cat}
                selected={selectedEnglishChip === cat}
                onPress={() => {
                  setSelectedEnglishChip(cat);
                  setFeedback(`Selected chip: ${cat}`);
                }}
              />
            ))}
          </View>

          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            Urdu Category Filter Chips (RTL Horizontal Scroll)
          </AppText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.rtlChipScroll}>
            {URDU_CATEGORIES.map((cat) => (
              <Chip
                key={cat.id}
                label={cat.labelUrdu}
                isUrdu
                selected={selectedUrduCategory === cat.id}
                onPress={() => {
                  setSelectedUrduCategory(cat.id);
                  setFeedback(`Selected Urdu chip: ${cat.labelUrdu}`);
                }}
              />
            ))}
          </ScrollView>

          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            Hijri Date Adjustment (Live Preview)
          </AppText>
          <SegmentedControl
            options={HIJRI_OPTIONS}
            selectedValue={settings.hijriOffset}
            onChange={(val) => {
              setHijriOffset(val);
              setFeedback(`Hijri offset set to ${val}`);
            }}
            variant="soft"
          />
          <Card variant="gold" padding={12} style={styles.hijriPreviewRow}>
            <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
              {formatGregorianDate()}
            </AppText>
            <UrduText variant="urduTitle" color={Colors.primaryText}>
              {formatHijriDateUrdu(new Date(), settings.hijriOffset)}
            </UrduText>
          </Card>

          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            Bookmarks Filter
          </AppText>
          <SegmentedControl
            options={BOOKMARK_FILTERS}
            selectedValue={bookmarkFilter}
            onChange={(val) => setBookmarkFilter(val)}
            variant="pill"
          />
        </Card>
      </Section>

      {/* Cards, Badges, Avatars */}
      <Section title="Cards, Badges & Avatars" subtitle="All surface variants & ambient shadows">
        <View style={styles.stackSm}>
          <Card variant="default" elevated>
            <AppText variant="titleMd">Default Elevated Card</AppText>
            <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
              White surface, #D9E6D7 border, warm ambient shadow.
            </AppText>
          </Card>
          <View style={styles.twoCol}>
            <Card variant="mint" style={styles.flex}>
              <AppText variant="labelLg">Mint Card</AppText>
            </Card>
            <Card variant="gold" style={styles.flex}>
              <AppText variant="labelLg">Gold Card</AppText>
            </Card>
          </View>
          <View style={styles.twoCol}>
            <Card variant="terracotta" style={styles.flex}>
              <AppText variant="labelLg">Terracotta</AppText>
            </Card>
            <Card variant="lavender" style={styles.flex}>
              <AppText variant="labelLg">Lavender</AppText>
            </Card>
          </View>
          <View style={styles.twoCol}>
            <Card variant="selected" style={styles.flex}>
              <AppText variant="labelLg" color={Colors.darkGreen}>
                Selected
              </AppText>
            </Card>
            <Card variant="warning" style={styles.flex}>
              <AppText variant="labelLg" color={Colors.onErrorContainer}>
                Warning
              </AppText>
            </Card>
          </View>
        </View>

        <Card variant="default" style={styles.stackSm}>
          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            Badges
          </AppText>
          <View style={styles.wrapRow}>
            <Badge label="2 New" tone="mint" />
            <Badge label="+20 Care Points" tone="gold" icon="auto_awesome" />
            <Badge label="Behaviour" tone="terracotta" />
            <Badge label="Bedtime" tone="lavender" />
            <Badge label="4 Saved" tone="white" />
            <Badge label="Permanent" tone="danger" />
            <Badge label="اسلامی تربیت" tone="mint" isUrdu />
            <View style={styles.dotSample}>
              <Badge dot />
              <AppText variant="labelSm">Unread Dot</AppText>
            </View>
          </View>

          <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
            Avatars
          </AppText>
          <View style={styles.inlineRow}>
            <Avatar name="Ayesha Siddiqui" size={56} tone="mint" bordered />
            <Avatar name="Fatima Z." size={44} tone="gold" />
            <Avatar name="Anonymous Mother" size={40} tone="terracotta" />
            <Avatar name="Hina M." size={36} tone="lavender" />
          </View>
        </Card>
      </Section>

      {/* Rows & Progress Bar */}
      <Section title="ToggleRow, SettingRow & ProgressBar">
        <Card variant="default" padding={0} style={styles.rowGroup}>
          <ToggleRow
            title="Daily Reminders"
            subtitle="Gentle daily parenting nudge"
            value={settings.dailyRemindersEnabled}
            onValueChange={(next) => updateSettings({ dailyRemindersEnabled: next })}
          />
          <View style={styles.divider} />
          <ToggleRow
            title="Community Notifications"
            value={settings.communityNotificationsEnabled}
            onValueChange={(next) => updateSettings({ communityNotificationsEnabled: next })}
          />
          <View style={styles.divider} />
          <SettingRow
            title="Child Profiles"
            subtitle="2 age groups configured"
            leftIcon="child_care"
            onPress={() => setFeedback('Child Profiles row pressed')}
          />
          <View style={styles.divider} />
          <SettingRow
            title="Delete Account"
            leftIcon="delete_outline"
            destructive
            onPress={() => setFeedback('Delete Account row pressed')}
          />
        </Card>

        <Card variant="mint" style={styles.stackSm}>
          <View style={styles.bannerRow}>
            <AppText variant="titleMd" color={Colors.darkGreen}>
              Daily Progress
            </AppText>
            <AppText variant="labelMd" color={Colors.darkGreen}>
              66%
            </AppText>
          </View>
          <ProgressBar progress={0.66} />
          <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
            2 of 3 gentle steps today
          </AppText>
          <ProgressBar progress={0.28} fillColor={Colors.mutedGold} />
          <ProgressBar progress={1} />
        </Card>
      </Section>

      {/* Domain Cards using live mock data */}
      <Section title="ArticleCard (Live Mock Data)" subtitle="Featured, compact & bookmark variants">
        <View style={styles.stackMd}>
          <ArticleCard
            article={featuredArticle}
            variant="featured"
            bookmarked={isArticleBookmarked(featuredArticle.id)}
            onToggleBookmark={() => toggleArticleBookmark(featuredArticle.id)}
            onPress={() => setFeedback('Featured ArticleCard pressed')}
          />
          <ArticleCard
            article={compactArticle}
            variant="compact"
            bookmarked={isArticleBookmarked(compactArticle.id)}
            onToggleBookmark={() => toggleArticleBookmark(compactArticle.id)}
            onPress={() => setFeedback('Compact ArticleCard pressed')}
          />
        </View>
      </Section>

      <Section title="ActivityCard" subtitle="Active & completed states">
        <View style={styles.stackMd}>
          <ActivityCard
            activity={dailyActivity}
            onStartPress={() => setFeedback('Start Activity pressed')}
          />
          <ActivityCard
            activity={MOCK_ACTIVITIES[1]}
            completed
            onStartPress={() => setFeedback('Completed ActivityCard pressed')}
          />
        </View>
      </Section>

      <Section title="CommunityPostCard & CommentItem" subtitle="Interactive likes & bookmarks">
        <View style={styles.stackMd}>
          {samplePost ? (
            <CommunityPostCard
              post={samplePost}
              liked={likedPostIds.includes(samplePost.id)}
              bookmarked={isPostBookmarked(samplePost.id)}
              onToggleLike={() => togglePostLike(samplePost.id)}
              onToggleBookmark={() => togglePostBookmark(samplePost.id)}
              onMenuPress={() => setFeedback('Post overflow menu pressed')}
              onPress={() => setFeedback('CommunityPostCard pressed')}
            />
          ) : null}
          {samplePost?.comments[0] ? <CommentItem comment={samplePost.comments[0]} /> : null}
          {anonymousPost ? (
            <CommunityPostCard
              post={anonymousPost}
              compactBookmark
              bookmarked={isPostBookmarked(anonymousPost.id)}
              onToggleBookmark={() => togglePostBookmark(anonymousPost.id)}
              onPress={() => setFeedback('Bookmark post card pressed')}
            />
          ) : null}
        </View>
      </Section>

      <Section title="ChildProfileCard & NotificationCard">
        <View style={styles.stackSm}>
          {MOCK_CHILD_PROFILES.map((child) => (
            <ChildProfileCard
              key={child.id}
              child={child}
              onEdit={() => setFeedback(`Edit child ${child.ageGroup}`)}
              onDelete={() => setFeedback(`Delete child ${child.ageGroup}`)}
            />
          ))}
        </View>

        <View style={styles.stackSm}>
          {MOCK_NOTIFICATIONS.slice(0, 3).map((notif) => {
            const isRead = !notif.unread || readIds.includes(notif.id);
            return (
              <NotificationCard
                key={notif.id}
                notification={{ ...notif, unread: !isRead }}
                onPress={() => {
                  setReadIds((prev) => (prev.includes(notif.id) ? prev : [...prev, notif.id]));
                  setFeedback(`Marked "${notif.title}" read locally`);
                }}
              />
            );
          })}
        </View>
      </Section>

      <Section title="EmptyState">
        <Card variant="default">
          <EmptyState
            icon="bookmarks"
            title="No Saved Articles Yet"
            description="Bookmark your favourite Urdu parenting guides to read them quietly anytime."
            actionLabel="Explore Articles"
            onActionPress={() => setFeedback('Explore Articles pressed')}
          />
        </Card>
      </Section>

      {/* Inline TarbiyahTabBar Preview */}
      <Section
        title="TarbiyahTabBar Preview (Inline)"
        subtitle="Real custom 5-tab bar used in Phase 4 (tap tabs below)">
        <View style={styles.tabBarPreviewFrame}>
          <TarbiyahTabBar
            state={{ index: previewTabIndex, routes: previewTabRoutes }}
            descriptors={{}}
            emitter={{
              emit: () => ({ type: 'tabPress', defaultPrevented: false }),
            }}
            navigateToTab={(routeKey) => {
              const idx = previewTabRoutes.findIndex((r) => r.key === routeKey);
              if (idx >= 0) {
                setPreviewTabIndex(idx);
                setFeedback(`Tab preview switched to: ${previewTabRoutes[idx].name}`);
              }
            }}
          />
        </View>
      </Section>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    gap: Spacing.lg,
    paddingTop: Spacing.sm,
    // Leaves clearance above the starter NativeTabs bar in Expo Go
    paddingBottom: 120,
  },
  banner: {
    gap: Spacing.sm,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  section: {
    gap: 12,
  },
  sectionHeader: {
    gap: 2,
  },
  stackXs: {
    gap: 6,
  },
  stackSm: {
    gap: 12,
  },
  stackMd: {
    gap: Spacing.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineSubtle,
  },
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  swatch: {
    width: '48%',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    padding: 12,
    gap: 2,
  },
  swatchHex: {
    opacity: 0.85,
  },
  clipCheckBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.mutedGold,
    borderRadius: Radii.default,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: Colors.white,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    alignItems: 'center',
  },
  rtlChipScroll: {
    flexDirection: 'row-reverse',
    gap: Spacing.sm,
    paddingVertical: 2,
  },
  hijriPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  twoCol: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  flex: {
    flex: 1,
  },
  dotSample: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowGroup: {
    overflow: 'hidden',
  },
  tabBarPreviewFrame: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
  },
});
