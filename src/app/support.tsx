import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/navigation';
import {
  AppIcon,
  AppText,
  Button,
  Card,
  ScreenContainer,
  SettingRow,
} from '@/components/ui';
import { MOCK_FAQS } from '@/data';
import { Colors, Radii, Spacing } from '@/theme';

/**
 * Screen 23: Help & Support
 * Expandable FAQ accordions, Contact Support confirmation banner,
 * and inline Privacy Policy / Terms details.
 */
export default function HelpAndSupportScreen() {
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(MOCK_FAQS[0]?.id ?? null);
  const [supportSent, setSupportSent] = useState(false);
  const [expandedPolicy, setExpandedPolicy] = useState<'privacy' | 'terms' | null>(null);

  return (
    <ScreenContainer contentContainerStyle={styles.content}>
      <AppHeader showBack title="Help & Support" onBack={() => router.back()} />

      <View style={styles.section}>
        <AppText variant="titleMd">Frequently Asked Questions</AppText>
        <View style={styles.faqList}>
          {MOCK_FAQS.map((faq) => {
            const isOpen = expandedFaqId === faq.id;
            return (
              <Card key={faq.id} variant={isOpen ? 'mint' : 'default'} style={styles.faqCard}>
                <Pressable
                  onPress={() => setExpandedFaqId(isOpen ? null : faq.id)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isOpen }}
                  style={styles.faqHeader}>
                  <AppIcon
                    name={isOpen ? 'expand_more' : 'chevron_right'}
                    size={20}
                    color={Colors.darkGreen}
                  />
                  <AppText variant="titleMd" color={Colors.primaryText} style={styles.flex}>
                    {faq.question}
                  </AppText>
                </Pressable>
                {isOpen ? (
                  <AppText variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.faqAnswer}>
                    {faq.answer}
                  </AppText>
                ) : null}
              </Card>
            );
          })}
        </View>
      </View>

      {/* Contact Support Card */}
      <Card variant="mint" style={styles.supportCard}>
        <View style={styles.supportTop}>
          <View style={styles.supportIconCircle}>
            <AppIcon name="support_agent" size={24} color={Colors.darkGreen} />
          </View>
          <View style={styles.supportCopy}>
            <AppText variant="titleMd" color={Colors.darkGreen}>
              Need More Help?
            </AppText>
            <AppText variant="bodyMd" color={Colors.onSurfaceVariant}>
              Our support team is here for you.
            </AppText>
          </View>
        </View>

        <Button
          variant="primary"
          label="Contact Support"
          onPress={() => setSupportSent(true)}
        />

        {supportSent ? (
          <AppText variant="labelSm" color={Colors.darkGreen} style={styles.centerText}>
            Support request opened — our team replies within 24 hours.
          </AppText>
        ) : null}
      </Card>

      {/* Legal Info */}
      <Card variant="default" padding={0} style={styles.legalCard}>
        <SettingRow
          title="Privacy Policy"
          trailingIcon={expandedPolicy === 'privacy' ? 'expand_more' : 'chevron_right'}
          onPress={() =>
            setExpandedPolicy((prev) => (prev === 'privacy' ? null : 'privacy'))
          }
        />
        {expandedPolicy === 'privacy' ? (
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.policyBody}>
            Your family details stay private and are never shared with third parties. All data in
            this preview is stored locally on your device.
          </AppText>
        ) : null}
        <View style={styles.divider} />
        <SettingRow
          title="Terms and Conditions"
          trailingIcon={expandedPolicy === 'terms' ? 'expand_more' : 'chevron_right'}
          onPress={() =>
            setExpandedPolicy((prev) => (prev === 'terms' ? null : 'terms'))
          }
        />
        {expandedPolicy === 'terms' ? (
          <AppText variant="bodyMd" color={Colors.onSurfaceVariant} style={styles.policyBody}>
            Tarbiyah provides educational parenting guidance and a respectful community space for
            mothers.
          </AppText>
        ) : null}
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.md,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xl,
  },
  section: {
    gap: 10,
  },
  faqList: {
    gap: 10,
  },
  faqCard: {
    gap: 8,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  faqAnswer: {
    paddingLeft: 28,
  },
  flex: {
    flex: 1,
  },
  supportCard: {
    gap: 12,
  },
  supportTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  supportIconCircle: {
    width: 48,
    height: 48,
    borderRadius: Radii.full,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.outlineSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  supportCopy: {
    flex: 1,
    gap: 2,
  },
  centerText: {
    textAlign: 'center',
  },
  legalCard: {
    overflow: 'hidden',
  },
  policyBody: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 14,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.outlineSubtle,
  },
});
