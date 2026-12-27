import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CommentItem, EmptyState } from '@/components/features';
import { AppIcon, AppText, Avatar, Badge, Button, Card } from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, EnglishTypography, Radii, Spacing } from '@/theme';

/**
 * Screen 17: Post Details (Discussion)
 * Full post view with bookmark/report/block header controls, interactive likes,
 * comments list, and a sticky bottom reply composer bar.
 */
export default function PostDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    posts,
    likedPostIds,
    isPostBookmarked,
    togglePostBookmark,
    togglePostLike,
    addComment,
    blockAuthor,
  } = useAppState();

  const [replyText, setReplyText] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const post = posts.find((item) => item.id === id) ?? null;

  if (!post) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.headerPad}>
          <Button
            variant="icon"
            icon="arrow_back"
            onPress={() => router.back()}
            accessibilityLabel="Go back"
            style={styles.iconBtn}
          />
        </View>
        <EmptyState
          icon="forum"
          title="Discussion Unavailable"
          description="This post may have been hidden or removed."
          actionLabel="Return to Community"
          onActionPress={() => router.back()}
        />
      </SafeAreaView>
    );
  }

  const liked = likedPostIds.includes(post.id);
  const bookmarked = isPostBookmarked(post.id);
  const subtitle = post.city ? `${post.city} • ${post.timeAgo}` : post.timeAgo;
  const repliesLabel = post.comments.length === 1 ? '1 Reply' : `${post.comments.length} Replies`;

  const handleReport = () => {
    setNotice('Post reported for gentle moderation review.');
  };

  const handleBlock = () => {
    if (post.isAnonymous) {
      Alert.alert('Anonymous Post', 'Anonymous posts cannot be blocked by author name.');
      return;
    }
    Alert.alert(
      'Hide Author?',
      `Hide all posts by ${post.authorName} from your Mothers' Circle feed?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Hide Posts',
          style: 'destructive',
          onPress: () => {
            blockAuthor(post.authorName);
            router.back();
          },
        },
      ]
    );
  };

  const handleSendReply = () => {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    addComment(post.id, trimmed);
    setReplyText('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <View style={styles.topLeft}>
            <Button
              variant="icon"
              icon="arrow_back"
              onPress={() => router.back()}
              accessibilityLabel="Go back"
              style={styles.iconBtn}
            />
            <AppText variant="titleLg">Discussion</AppText>
          </View>

          <View style={styles.topRight}>
            <Pressable
              onPress={() => togglePostBookmark(post.id)}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Save post'}
              style={[styles.iconBtn, bookmarked && styles.iconBtnActive]}>
              <AppIcon
                name={bookmarked ? 'bookmark' : 'bookmark_border'}
                size={20}
                color={Colors.darkGreen}
              />
            </Pressable>

            <Button
              variant="icon"
              icon="flag"
              onPress={handleReport}
              accessibilityLabel="Report post"
              style={styles.iconBtn}
            />

            <Button
              variant="icon"
              icon="block"
              onPress={handleBlock}
              accessibilityLabel="Block author"
              style={styles.iconBtn}
            />
          </View>
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {notice ? (
            <Card variant="mint" padding={12} style={styles.noticeBanner}>
              <AppText variant="labelMd" color={Colors.darkGreen} style={styles.flex}>
                {notice}
              </AppText>
              <Pressable onPress={() => setNotice(null)} hitSlop={8}>
                <AppText variant="labelMd" color={Colors.darkGreen} style={styles.underline}>
                  Dismiss
                </AppText>
              </Pressable>
            </Card>
          ) : null}

          {/* Post Card */}
          <Card variant="default" style={styles.postCard}>
            <View style={styles.authorRow}>
              <View style={styles.authorLeft}>
                <Avatar
                  name={post.authorName}
                  size={44}
                  tone={post.isAnonymous ? 'terracotta' : 'mint'}
                />
                <View style={styles.authorMeta}>
                  <AppText variant="titleMd">{post.authorName}</AppText>
                  <AppText variant="labelSm" color={Colors.onSurfaceVariant}>
                    {subtitle}
                  </AppText>
                </View>
              </View>
              <Badge label={post.category} tone="lavender" />
            </View>

            <AppText variant="bodyLg" color={Colors.primaryText}>
              {post.body}
            </AppText>

            <View style={styles.metricsFooter}>
              <View style={styles.metricsLeft}>
                <Pressable
                  onPress={() => togglePostLike(post.id)}
                  hitSlop={8}
                  accessibilityRole="button"
                  style={styles.likeButton}>
                  <AppIcon
                    name={liked ? 'favorite' : 'favorite_border'}
                    size={20}
                    color={liked ? Colors.error : Colors.onSurfaceVariant}
                  />
                  <AppText
                    variant="labelMd"
                    color={liked ? Colors.error : Colors.onSurfaceVariant}>
                    {post.likesCount} Likes
                  </AppText>
                </Pressable>

                <AppText variant="labelMd" color={Colors.onSurfaceVariant}>
                  {repliesLabel}
                </AppText>
              </View>

              <Pressable onPress={() => router.push('/bookmarks')} hitSlop={8}>
                <AppText variant="labelMd" color={Colors.darkGreen} style={styles.underline}>
                  Saved Posts
                </AppText>
              </Pressable>
            </View>
          </Card>

          {/* Comments List */}
          <View style={styles.commentsSection}>
            <AppText variant="titleMd">Comments</AppText>
            {post.comments.length > 0 ? (
              post.comments.map((comment) => (
                <CommentItem key={comment.id} comment={comment} />
              ))
            ) : (
              <Card variant="mint" padding={14}>
                <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
                  No replies yet — share a kind, supportive note below.
                </AppText>
              </Card>
            )}
          </View>
        </ScrollView>

        {/* Sticky Reply Composer */}
        <View style={styles.composerBar}>
          <TextInput
            value={replyText}
            onChangeText={setReplyText}
            placeholder="Write a supportive reply..."
            placeholderTextColor={Colors.secondaryText}
            style={styles.composerInput}
            returnKeyType="send"
            onSubmitEditing={handleSendReply}
          />
          <Pressable
            onPress={handleSendReply}
            disabled={replyText.trim().length === 0}
            accessibilityRole="button"
            accessibilityLabel="Send reply"
            style={({ pressed }) => [
              styles.sendBtn,
              replyText.trim().length === 0 && styles.sendBtnDisabled,
              pressed && styles.pressed,
            ]}>
            <AppIcon name="send" size={20} color={Colors.white} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.warmCream,
  },
  flex: {
    flex: 1,
  },
  headerPad: {
    paddingHorizontal: Spacing.pageMargin,
    paddingTop: Spacing.sm,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.pageMargin,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  topLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconBtn: {
    width: 42,
    height: 42,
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
  scrollContent: {
    paddingHorizontal: Spacing.pageMargin,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  noticeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  underline: {
    textDecorationLine: 'underline',
  },
  postCard: {
    gap: 14,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  authorLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  authorMeta: {
    flex: 1,
    gap: 2,
  },
  metricsFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineSubtle,
  },
  metricsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  commentsSection: {
    gap: 10,
  },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.pageMargin,
    paddingVertical: 10,
    backgroundColor: Colors.warmCream,
    borderTopWidth: 1,
    borderTopColor: Colors.outlineSubtle,
  },
  composerInput: {
    flex: 1,
    minHeight: 46,
    backgroundColor: Colors.white,
    borderRadius: Radii.full,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    ...EnglishTypography.bodyMd,
    color: Colors.primaryText,
  },
  sendBtn: {
    width: 46,
    height: 46,
    borderRadius: Radii.full,
    backgroundColor: Colors.darkGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.85,
  },
});
