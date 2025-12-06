import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { SectionHeader } from '../components/Layout/SectionHeader';
import { PrimaryButton } from '../components/UI/PrimaryButton';
import { ChipSelector } from '../components/UI/ChipSelector';
import { TextInputField } from '../components/UI/TextInputField';
import { useUserStore } from '../store/userStore';
import { usePlanStore } from '../store/planStore';
import { planService } from '../services/planService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface PlanSetupScreenProps {
  navigation: any;
}

export const PlanSetupScreen: React.FC<PlanSetupScreenProps> = ({ navigation }) => {
  const { profile, updateProfile } = useUserStore();
  const { setPlan } = usePlanStore();
  const [loading, setLoading] = useState(false);
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [preferredSplit, setPreferredSplit] = useState('');

  const daysOptions = [
    { label: '3 days', value: '3' },
    { label: '4 days', value: '4' },
    { label: '5 days', value: '5' },
    { label: '6 days', value: '6' },
  ];

  const splitOptions = [
    { label: 'Push/Pull/Legs', value: 'push_pull_legs' },
    { label: 'Upper/Lower', value: 'upper_lower' },
    { label: 'Full Body', value: 'full_body' },
    { label: 'Let AI decide', value: 'auto' },
  ];

  const handleGenerate = async () => {
    if (!profile || selectedDays.length === 0) {
      Alert.alert('Missing information', 'Please select training days per week');
      return;
    }

    setLoading(true);
    try {
      const daysPerWeek = parseInt(selectedDays[0], 10);
      await updateProfile({
        trainingDaysPerWeek: daysPerWeek,
        preferredSplit: preferredSplit || undefined,
      });

      const updatedProfile = { ...profile, trainingDaysPerWeek: daysPerWeek, preferredSplit };
      const plan = await planService.generateWorkoutPlan(updatedProfile);
      await setPlan(plan);

      navigation.navigate('PlanOverview');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to generate plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <SectionHeader
        title="Create your plan"
        subtitle="Tell us about your training preferences"
      />
      <View style={styles.section}>
        <Text style={styles.label}>Days per week</Text>
        <ChipSelector
          options={daysOptions}
          selected={selectedDays}
          onSelect={(value) => setSelectedDays([value])}
          multiSelect={false}
        />
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Preferred split</Text>
        <ChipSelector
          options={splitOptions}
          selected={preferredSplit ? [preferredSplit] : []}
          onSelect={(value) => setPreferredSplit(value)}
          multiSelect={false}
        />
      </View>
      <PrimaryButton
        title={loading ? 'Generating...' : 'Generate my plan with AI'}
        onPress={handleGenerate}
        loading={loading}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: spacing.xl,
  },
  label: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.sm,
  },
});

