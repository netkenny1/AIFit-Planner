import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenContainer } from '@/components/Layout/ScreenContainer';
import { PrimaryButton } from '@/components/UI/PrimaryButton';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { spacing } from '@/theme/spacing';

interface PrivacyNoticeScreenProps {
  navigation: any;
}

export const PrivacyNoticeScreen: React.FC<PrivacyNoticeScreenProps> = ({
  navigation,
}) => {
  const handleContinue = () => {
    navigation.navigate('OnboardingQuestions');
  };

  return (
    <ScreenContainer scrollable={false} safeArea={true}>
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <Text style={styles.title}>Privacy & Data Usage</Text>
            
            <Text style={styles.sectionTitle}>Information We Collect</Text>
            <Text style={styles.text}>
              The information you provide during onboarding, including your fitness goals, experience level, training preferences, and any images you upload, will be used to create and personalize your account experience.
            </Text>

            <Text style={styles.sectionTitle}>How We Use Your Data</Text>
            <Text style={styles.text}>
              Your data will be used to:
            </Text>
            <Text style={styles.bulletPoint}>
              • Generate personalized workout plans tailored to your goals
            </Text>
            <Text style={styles.bulletPoint}>
              • Track your progress and provide insights
            </Text>
            <Text style={styles.bulletPoint}>
              • Improve your app experience with AI-powered features
            </Text>
            <Text style={styles.bulletPoint}>
              • Connect you with friends and the fitness community
            </Text>

            <Text style={styles.sectionTitle}>Account Creation</Text>
            <Text style={styles.text}>
              All information collected during onboarding will be associated with the account you create when you sign up or sign in. This ensures a seamless and personalized experience from the moment you join.
            </Text>

            <Text style={styles.footerText}>
              By continuing, you acknowledge that you understand how your data will be used.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.buttonContainer}>
          <PrimaryButton title="I Understand" onPress={handleContinue} />
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xxl,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  text: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 24,
  },
  bulletPoint: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    marginLeft: spacing.md,
    lineHeight: 24,
  },
  footerText: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    marginTop: spacing.xl,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  buttonContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});

