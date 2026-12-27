import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import { AppIcon, AppText, Button, Card, InputField, ScreenContainer } from '@/components/ui';
import { Colors, Radii, Spacing } from '@/theme';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Screen 5: Forgot Password
 * Validates email locally and displays a gentle mock confirmation banner.
 * No email service or backend API is integrated.
 */
export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [errorText, setErrorText] = useState<string | undefined>();
  const [sent, setSent] = useState(false);

  const handleSendReset = () => {
    if (!EMAIL_PATTERN.test(email.trim())) {
      setErrorText('Please enter a valid email address.');
      setSent(false);
      return;
    }
    setErrorText(undefined);
    setSent(true);
  };

  return (
    <ScreenContainer
      scrollable
      keyboardAvoiding
      contentContainerStyle={styles.container}>
      <View style={styles.topSection}>
        <AppHeader
          showBack
          title="Password Reset"
          titleColor={Colors.darkGreen}
          onBack={() => router.back()}
        />

        <View style={styles.iconBadge}>
          <AppIcon name="lock_reset" size={28} color={Colors.darkGreen} />
        </View>

        <View style={styles.titleBlock}>
          <AppText variant="headlineLg">Reset Your Password</AppText>
          <AppText variant="bodyLg" color={Colors.onSurfaceVariant}>
            Enter the email address you used to create your account and we will send you a reset
            link.
          </AppText>
        </View>

        <InputField
          label="Email Address"
          leftIcon="mail"
          placeholder="ayesha@example.com"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errorText) setErrorText(undefined);
            if (sent) setSent(false);
          }}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={handleSendReset}
          errorText={errorText}
        />

        <Button
          variant="primary"
          label="Send Reset Link"
          onPress={handleSendReset}
        />

        {sent ? (
          <Card variant="mint" style={styles.confirmationCard}>
            <AppIcon name="check_circle" size={22} color={Colors.darkGreen} />
            <View style={styles.confirmationText}>
              <AppText variant="titleMd" color={Colors.darkGreen}>
                Reset link sent!
              </AppText>
              <AppText variant="bodyMd" color={Colors.primaryText}>
                Please check your inbox for a password reset link from Tarbiyah.
              </AppText>
            </View>
          </Card>
        ) : null}
      </View>

      <View style={styles.footerRow}>
        <Pressable
          onPress={() => router.replace('/(auth)/login')}
          hitSlop={8}
          accessibilityRole="link">
          <AppText variant="labelLg" color={Colors.darkGreen} style={styles.linkText}>
            Return to Log In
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
  iconBadge: {
    width: 56,
    height: 56,
    borderRadius: Radii.full,
    backgroundColor: Colors.lavender,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xs,
  },
  titleBlock: {
    gap: Spacing.xs,
  },
  confirmationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  confirmationText: {
    flex: 1,
    gap: 4,
  },
  footerRow: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Spacing.md,
  },
  linkText: {
    textDecorationLine: 'underline',
  },
});
