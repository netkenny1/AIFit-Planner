import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ScreenContainer } from '@/components/Layout/ScreenContainer';
import { PrimaryButton } from '@/components/UI/PrimaryButton';
import { SecondaryButton } from '@/components/UI/SecondaryButton';
import { ChipSelector } from '@/components/UI/ChipSelector';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { spacing } from '@/theme/spacing';

interface OnboardingQuestionsScreenProps {
  navigation: any;
}

type QuestionStep = 1 | 2 | 3 | 4 | 5 | 6;

export const OnboardingQuestionsScreen: React.FC<OnboardingQuestionsScreenProps> = ({
  navigation,
}) => {
  const [step, setStep] = useState<QuestionStep>(1);
  const [answers, setAnswers] = useState({
    primaryGoal: '',
    secondaryGoals: [] as string[],
    experienceLevel: '',
    trainingLocation: '',
    trainingFrequency: 0,
    gymName: '',
    gymCity: '',
    injuries: [] as string[],
    constraints: '',
  });

  const setTemporaryOnboardingData = useAuthStore((state) => state.setTemporaryOnboardingData);

  const primaryGoalOptions = ['Build Muscle', 'Lose Weight', 'Get Stronger', 'Improve Endurance', 'General Fitness'];
  const secondaryGoalOptions = ['Flexibility', 'Mobility', 'Cardio Health', 'Athletic Performance', 'Rehabilitation'];
  const experienceLevelOptions = ['Beginner', 'Intermediate', 'Advanced'];
  const trainingLocationOptions = ['Gym', 'Home', 'Both'];
  const frequencyOptions = [2, 3, 4, 5, 6];
  const injuryOptions = ['Lower Back', 'Knee', 'Shoulder', 'Neck', 'Ankle', 'Wrist', 'None'];

  const handleNext = () => {
    if (step < 6) {
      setStep((step + 1) as QuestionStep);
    } else {
      // Save answers to temporary onboarding data
      setTemporaryOnboardingData({
        goals: {
          primary: answers.primaryGoal,
          secondary: answers.secondaryGoals,
        },
        experienceLevel: answers.experienceLevel.toLowerCase(),
        trainingLocation: answers.trainingLocation.toLowerCase(),
        trainingFrequency: answers.trainingFrequency,
        gymName: answers.gymName,
        gymCity: answers.gymCity,
        injuries: answers.injuries,
        constraints: answers.constraints,
      });
      navigation.navigate('OnboardingImageUpload');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((step - 1) as QuestionStep);
    } else {
      navigation.goBack();
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>What's your primary fitness goal?</Text>
            <ChipSelector
              options={primaryGoalOptions.map((opt) => ({ label: opt, value: opt }))}
              selected={answers.primaryGoal ? [answers.primaryGoal] : []}
              onSelect={(value) => setAnswers({ ...answers, primaryGoal: value })}
              multiSelect={false}
            />
          </View>
        );
      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>Any secondary goals? (Optional)</Text>
            <ChipSelector
              options={secondaryGoalOptions.map((opt) => ({ label: opt, value: opt }))}
              selected={answers.secondaryGoals}
              onSelect={(value) => {
                const newGoals = answers.secondaryGoals.includes(value)
                  ? answers.secondaryGoals.filter((g) => g !== value)
                  : [...answers.secondaryGoals, value];
                setAnswers({ ...answers, secondaryGoals: newGoals });
              }}
              multiSelect={true}
            />
          </View>
        );
      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>What's your experience level?</Text>
            <ChipSelector
              options={experienceLevelOptions.map((opt) => ({ label: opt, value: opt }))}
              selected={answers.experienceLevel ? [answers.experienceLevel] : []}
              onSelect={(value) => setAnswers({ ...answers, experienceLevel: value })}
              multiSelect={false}
            />
          </View>
        );
      case 4:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>Where do you prefer to train?</Text>
            <ChipSelector
              options={trainingLocationOptions.map((opt) => ({ label: opt, value: opt }))}
              selected={answers.trainingLocation ? [answers.trainingLocation] : []}
              onSelect={(value) => setAnswers({ ...answers, trainingLocation: value })}
              multiSelect={false}
            />
            {answers.trainingLocation === 'Gym' && (
              <View style={styles.additionalInfo}>
                <Text style={styles.additionalLabel}>Gym Name (Optional)</Text>
                <View style={styles.textInput}>
                  <Text style={styles.textInputValue}>{answers.gymName || 'Enter gym name'}</Text>
                </View>
                <Text style={styles.additionalLabel}>City (Optional)</Text>
                <View style={styles.textInput}>
                  <Text style={styles.textInputValue}>{answers.gymCity || 'Enter city'}</Text>
                </View>
              </View>
            )}
          </View>
        );
      case 5:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>How many days per week do you want to train?</Text>
            <ChipSelector
              options={frequencyOptions.map((f) => ({ label: `${f} days`, value: `${f}` }))}
              selected={answers.trainingFrequency ? [`${answers.trainingFrequency}`] : []}
              onSelect={(value) => {
                const frequency = parseInt(value);
                setAnswers({ ...answers, trainingFrequency: frequency });
              }}
              multiSelect={false}
            />
          </View>
        );
      case 6:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.question}>Any injuries or limitations? (Optional)</Text>
            <ChipSelector
              options={injuryOptions.map((opt) => ({ label: opt, value: opt }))}
              selected={answers.injuries}
              onSelect={(value) => {
                const newInjuries = answers.injuries.includes(value)
                  ? answers.injuries.filter((i) => i !== value)
                  : value === 'None'
                  ? ['None']
                  : [...answers.injuries.filter((i) => i !== 'None'), value];
                setAnswers({ ...answers, injuries: newInjuries });
              }}
              multiSelect={true}
            />
            <Text style={styles.additionalLabel}>Additional constraints or notes (Optional)</Text>
            <View style={styles.textInput}>
              <Text style={styles.textInputValue}>{answers.constraints || 'Enter any additional information'}</Text>
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return !!answers.primaryGoal;
      case 2:
        return true; // Optional
      case 3:
        return !!answers.experienceLevel;
      case 4:
        return !!answers.trainingLocation;
      case 5:
        return answers.trainingFrequency > 0;
      case 6:
        return true; // Optional
      default:
        return false;
    }
  };

  return (
    <ScreenContainer scrollable={false} safeArea={true}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.progressText}>
            Step {step} of 6
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${(step / 6) * 100}%` }]} />
          </View>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {renderStep()}
        </ScrollView>

        <View style={styles.buttonContainer}>
          <SecondaryButton
            title="Back"
            onPress={handleBack}
            fullWidth={false}
          />
          <PrimaryButton
            title={step === 6 ? 'Continue' : 'Next'}
            onPress={handleNext}
            disabled={!canProceed()}
            fullWidth={false}
          />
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
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  progressText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  stepContainer: {
    flex: 1,
  },
  question: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xl,
  },
  additionalInfo: {
    marginTop: spacing.lg,
  },
  additionalLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  textInput: {
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 48,
    justifyContent: 'center',
  },
  textInputValue: {
    ...typography.body,
    color: colors.textTertiary,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});

