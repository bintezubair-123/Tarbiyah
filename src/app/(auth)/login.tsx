import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import { AppText, Button, InputField, ScreenContainer } from '@/components/ui';
import { useAppState } from '@/context';
import { Colors, Spacing } from '@/theme';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LoginErrors {
  email?: string;
  password?: string;
}

/**
 * Screen 4: Login
 * Mock local authentication for returning mothers — validates email and password,
 * then navigates straight to Home if onboarding is complete (or Step 1 otherwise).
 */
export default function LoginScreen() {
  const { hasCompletedOnboarding, signInLocal } = useAppState();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});

  const proceedAfterLogin = (nextEmail?: string) => {
    signInLocal(nextEmail ? { email: nextEmail } : undefined);
    if (hasCompletedOnboarding) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/(auth)/onboarding/child-info');
    }
  };

  const handleLogin = () => {
    const nextErrors: LoginErrors = {};
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      nextErrors.password = 'Please enter your password (at least 6 characters).';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    proceedAfterLogin(email.trim().toLowerCase());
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
          <AppText variant="headlineLg">Welcome Back!</AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant}>
            Sign in to continue your daily parenting journey.
          </AppText>
        </View>

        <View style={styles.form}>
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
            placeholder="Enter your password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            autoCapitalize="none"
            returnKeyType="done"
            onSubmitEditing={handleLogin}
            errorText={errors.password}
          />

          <View style={styles.forgotWrap}>
            <Pressable
              onPress={() => router.push('/(auth)/forgot-password')}
              hitSlop={8}
              accessibilityRole="link">
              <AppText variant="labelMd" color={Colors.darkGreen}>
                Forgot Password?
              </AppText>
            </Pressable>
          </View>
        </View>

        <View style={styles.actions}>
          <Button variant="primary" label="Log In" onPress={handleLogin} />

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
            label="Log In with Google"
            onPress={() => proceedAfterLogin()}
          />
        </View>
      </View>

      <View style={styles.footerRow}>
        <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
          New to Tarbiyah?{' '}
        </AppText>
        <Pressable
          onPress={() => router.replace('/(auth)/signup')}
          hitSlop={8}
          accessibilityRole="link">
          <AppText variant="labelLg" color={Colors.darkGreen} style={styles.linkText}>
            Create Account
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
  forgotWrap: {
    alignItems: 'flex-end',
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
