import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import {
  AppIcon,
  AppText,
  Button,
  Card,
  Chip,
  InputField,
  ScreenContainer,
  ToggleRow,
} from '@/components/ui';
import { useAppState } from '@/context';
import { COMMUNITY_CATEGORIES } from '@/data';
import { Colors, Spacing } from '@/theme';
import type { CommunityCategory } from '@/types';

const COMPOSER_CATEGORIES: CommunityCategory[] = COMMUNITY_CATEGORIES.filter(
  (c) => c !== 'Bedtime'
);

/**
 * Screen 16: Create Post
 * Text-only supportive Mothers' Circle post composer with category chips,
 * anonymous posting toggle, community guidelines reminder, and local persistence.
 */
export default function CreatePostScreen() {
  const { addPost } = useAppState();

  const [category, setCategory] = useState<CommunityCategory>('Parenting Tips');
  const [body, setBody] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [errorText, setErrorText] = useState<string | undefined>();

  const handlePublish = () => {
    if (body.trim().length < 10) {
      setErrorText('Please share at least a short sentence (10+ characters).');
      return;
    }

    const newPost = addPost({
      category,
      body: body.trim(),
      isAnonymous,
    });

    router.replace({ pathname: '/community/[id]', params: { id: newPost.id } });
  };

  return (
    <ScreenContainer keyboardAvoiding contentContainerStyle={styles.content}>
      <AppHeader showBack title="Create Post" onBack={() => router.back()} />

      <View style={styles.section}>
        <AppText variant="labelLg">Select Category</AppText>
        <View style={styles.chipsWrap}>
          {COMPOSER_CATEGORIES.map((item) => (
            <Chip
              key={item}
              label={item}
              selected={category === item}
              onPress={() => setCategory(item)}
            />
          ))}
        </View>
      </View>

      <InputField
        label="Share Your Thoughts (Text Only)"
        multiline
        value={body}
        onChangeText={(text) => {
          setBody(text);
          if (errorText) setErrorText(undefined);
        }}
        placeholder="Ask a question or share a gentle win with other mothers..."
        errorText={errorText}
        containerStyle={styles.inputBlock}
      />

      <Card variant="default" padding={0} style={styles.toggleCard}>
        <ToggleRow
          title="Post Anonymously"
          subtitle='Hide your name and show "Anonymous Mother"'
          value={isAnonymous}
          onValueChange={setIsAnonymous}
        />
      </Card>

      <Card variant="mint" padding={14} style={styles.guidelinesCard}>
        <AppIcon name="shield" size={20} color={Colors.darkGreen} />
        <AppText variant="bodyMd" color={Colors.primaryText} style={styles.flex}>
          Community Guidelines: Be kind, supportive, and protect children&apos;s privacy.
        </AppText>
      </Card>

      <View style={styles.footer}>
        <Button variant="primary" label="Publish" onPress={handlePublish} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  section: {
    gap: Spacing.sm,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  inputBlock: {
    marginTop: Spacing.xs,
  },
  toggleCard: {
    overflow: 'hidden',
  },
  guidelinesCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  flex: {
    flex: 1,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: Spacing.sm,
  },
});
