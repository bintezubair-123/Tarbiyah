import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import { AppText, Avatar, Button, InputField, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Spacing } from '@/theme';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Screen 20: Edit Profile
 * Allows mothers to update their display name and email locally (AsyncStorage).
 */
export default function EditProfileScreen() {
  const { user, updateUser } = useAppState();

  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [errors, setErrors] = useState<{ fullName?: string; email?: string }>({});

  const handleSave = () => {
    const nextErrors: { fullName?: string; email?: string } = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    updateUser({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
    });
    router.back();
  };

  return (
    <ScreenContainer keyboardAvoiding contentContainerStyle={styles.content}>
      <AppHeader showBack title="Edit Profile" onBack={() => router.back()} />

      <View style={styles.avatarBlock}>
        <Avatar
          name={fullName || user.fullName}
          size={92}
          tone="mint"
          bordered
          borderColor={Colors.primaryGreen}
        />
        <Pressable
          onPress={() =>
            Alert.alert(
              'Optional Photo',
              'Tarbiyah keeps profiles private and photo-free in this local version.'
            )
          }
          hitSlop={8}>
          <AppText variant="labelMd" color={Colors.darkGreen}>
            Change Photo (Optional)
          </AppText>
        </Pressable>
      </View>

      <View style={styles.form}>
        <InputField
          label="Full Name"
          value={fullName}
          onChangeText={(text) => {
            setFullName(text);
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
          }}
          autoCapitalize="words"
          errorText={errors.fullName}
        />

        <InputField
          label="Email Address"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          errorText={errors.email}
        />
      </View>

      <View style={styles.footer}>
        <Button variant="primary" label="Save Changes" onPress={handleSave} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  avatarBlock: {
    alignItems: 'center',
    gap: 12,
    paddingVertical: Spacing.sm,
  },
  form: {
    gap: Spacing.md,
  },
  footer: {
    paddingTop: Spacing.sm,
  },
});
