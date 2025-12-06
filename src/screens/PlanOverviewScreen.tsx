import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { SectionHeader } from '../components/Layout/SectionHeader';
import { WorkoutCard } from '../components/Workout/WorkoutCard';
import { PrimaryButton } from '../components/UI/PrimaryButton';
import { usePlanStore } from '../store/planStore';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface PlanOverviewScreenProps {
  navigation: any;
}

export const PlanOverviewScreen: React.FC<PlanOverviewScreenProps> = ({ navigation }) => {
  const { currentPlan } = usePlanStore();

  if (!currentPlan) {
    return (
      <ScreenContainer>
        <Text style={styles.emptyText}>No plan available</Text>
        <PrimaryButton
          title="Create a plan"
          onPress={() => navigation.navigate('PlanSetup')}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <SectionHeader
        title={currentPlan.name}
        subtitle={`${currentPlan.splitDays.length} day split • ${currentPlan.goal} focus`}
      />
      {currentPlan.splitDays.map((day) => (
        <WorkoutCard
          key={day.dayId}
          day={day}
          onPress={() => navigation.navigate('WorkoutDay', { dayId: day.dayId })}
        />
      ))}
      <View style={styles.actions}>
        <PrimaryButton
          title="Regenerate plan"
          onPress={() => navigation.navigate('PlanSetup')}
        />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginVertical: spacing.xl,
  },
  actions: {
    marginTop: spacing.lg,
  },
});

