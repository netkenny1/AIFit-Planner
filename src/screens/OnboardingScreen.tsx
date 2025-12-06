import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { PrimaryButton } from '../components/UI/PrimaryButton';
import { storageService } from '../services/storageService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface OnboardingScreenProps {
  navigation: any;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  const handleComplete = async () => {
    await storageService.setOnboardingComplete(true);
    navigation.replace('MainTabs');
  };

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Text style={styles.title}>Train smarter with AI</Text>
        <View style={styles.bullets}>
          <Text style={styles.bullet}>• Personalized workout plans</Text>
          <Text style={styles.bullet}>• AI-powered body analysis</Text>
          <Text style={styles.bullet}>• Real-time coaching support</Text>
        </View>
        <PrimaryButton title="Get started" onPress={handleComplete} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  bullets: {
    marginBottom: spacing.xxl,
    alignItems: 'flex-start',
  },
  bullet: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
});

