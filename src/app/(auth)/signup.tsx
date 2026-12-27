import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import { AppText, Button, InputField, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Spacing } from '@/theme';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

/**
 * Screen 3: Sign Up
 * Mock account creation persisting the mother's name and email locally,
 * then proceeding directly into Onboarding Step 1 (Child Information).
 */
export default function SignUpScreen() {
  const { signInLocal } = useAppState();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const handleSignUp = () => {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    signInLocal({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      joinedLabel: 'Joined December 2026',
    });
    router.push('/(auth)/onboarding/child-info');
  };

  const handleGoogleMock = () => {
    signInLocal({
      fullName: fullName.trim() || 'Ayesha Siddiqui',
      email: email.trim().toLowerCase() || 'ayesha.siddiqui@example.com',
      joinedLabel: 'Joined December 2026',
    });
    router.push('/(auth)/onboarding/child-info');
  };

  return (
    <ScreenContainer
      scrollable
      keyboardAvoiding
      contentContainerStyle={styles.container}>
      <View style={styles.topSection}>
        <AppHeader
          showBack
          title="Tarbiyah"
          titleColor={Colors.darkGreen}
          onBack={() => router.back()}
        />

        <View style={styles.titleBlock}>
          <AppText variant="headlineLg">Create Your Account</AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant}>
            Join a warm community of mothers growing together.
          </AppText>
        </View>

        <View style={styles.form}>
          <InputField
            label="Full Name"
            placeholder="Ayesha Siddiqui"
            value={fullName}
            onChangeText={(text) => {
              setFullName(text);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            autoCapitalize="words"
            returnKeyType="next"
            errorText={errors.fullName}
          />

          <InputField
            label="Email Address"
            leftIcon="mail"
            placeholder="ayesha@example.com"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            errorText={errors.email}
          />

          <InputField
            label="Password"
            leftIcon="lock"
            isPassword
            placeholder="At least 8 characters"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            autoCapitalize="none"
            returnKeyType="next"
            errorText={errors.password}
          />

          <InputField
            label="Confirm Password"
            leftIcon="lock"
            isPassword
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChangeText={(text) => {
              setConfirmPassword(text);
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={handleSignUp}
            errorText={errors.confirmPassword}
          />
        </View>

        <View style={styles.actions}>
          <Button variant="primary" label="Create Account" onPress={handleSignUp} />

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <AppText variant="labelSm" color={Colors.secondaryText}>
              or
            </AppText>
            <View style={styles.dividerLine} />
          </View>

          <Button
            variant="secondary"
            icon="account_circle"
            label="Continue with Google"
            onPress={handleGoogleMock}
          />
        </View>
      </View>

      <View style={styles.footerRow}>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          Already have an account?{' '}
        </AppText>
        <Pressable
          onPress={() => router.replace('/(auth)/login')}
          hitSlop={8}
          accessibilityRole="link">
          <AppText variant="labelLg" color={Colors.darkGreen} style={styles.linkText}>
            Log In
          </AppText>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'space-between',
    gap: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  topSection: {
    gap: Spacing.md,
  },
  titleBlock: {
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  form: {
    gap: Spacing.md,
    marginTop: Spacing.xs,
  },
  actions: {
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.outlineSubtle,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Spacing.sm,
  },
  linkText: {
    textDecorationLine: 'underline',
  },
});
