import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { SectionHeader } from '../components/Layout/SectionHeader';
import { SetInputRow } from '../components/Workout/SetInputRow';
import { PrimaryButton } from '../components/UI/PrimaryButton';
import { Card } from '../components/UI/Card';
import { useWorkoutStore } from '../store/workoutStore';
import { SetLog } from '../types/workout';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface ExerciseDetailScreenProps {
  navigation: any;
  route: { params: { exercise: any; dayId: string } };
}

export const ExerciseDetailScreen: React.FC<ExerciseDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { exercise, dayId } = route.params;
  const { getExerciseHistory } = useWorkoutStore();
  const [sets, setSets] = useState<SetLog[]>([]);

  useEffect(() => {
    // Initialize sets
    const initialSets: SetLog[] = Array.from({ length: exercise.sets }, (_, i) => ({
      setNumber: i + 1,
      reps: 0,
      completed: false,
    }));
    setSets(initialSets);

    // Load last session data
    const history = getExerciseHistory(exercise.exerciseId);
    if (history.length > 0) {
      const lastSession = history[history.length - 1];
      if (lastSession.sets && lastSession.sets.length > 0) {
        const lastSets = lastSession.sets.map((s, i) => ({
          setNumber: i + 1,
          weight: s.weight,
          reps: s.reps,
          completed: false,
        }));
        setSets(lastSets);
      }
    }
  }, [exercise]);

  const updateSet = (index: number, updatedSet: SetLog) => {
    const newSets = [...sets];
    newSets[index] = updatedSet;
    setSets(newSets);
  };

  const handleSave = () => {
    // TODO: Save exercise log
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <SectionHeader title={exercise.name} />
      <Card>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Muscle group: </Text>
          {exercise.muscleGroup}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Equipment: </Text>
          {exercise.equipment}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Target: </Text>
          {exercise.sets} sets × {exercise.repsRange || exercise.targetReps || '8-12'} reps
        </Text>
        {exercise.restSeconds && (
          <Text style={styles.detailText}>
            <Text style={styles.label}>Rest: </Text>
            {exercise.restSeconds}s
          </Text>
        )}
      </Card>
      <SectionHeader title="Log your sets" />
      {sets.map((set, index) => (
        <SetInputRow
          key={index}
          setNumber={set.setNumber}
          set={set}
          onUpdate={(updated) => updateSet(index, updated)}
        />
      ))}
      <PrimaryButton title="Save workout" onPress={handleSave} />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  detailText: {
    ...typography.body,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  label: {
    color: colors.textSecondary,
  },
});

