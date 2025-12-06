import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '../UI/Card';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { PlanDay } from '../../types/workout';
import { formatDuration } from '../../utils/formatting';

interface WorkoutCardProps {
  day: PlanDay;
  onPress: () => void;
}

const WorkoutCardComponent: React.FC<WorkoutCardProps> = ({ day, onPress }) => {
  const formattedDuration = useMemo(
    () => day.estimatedDurationMinutes ? formatDuration(day.estimatedDurationMinutes) : null,
    [day.estimatedDurationMinutes]
  );

  const exerciseText = useMemo(
    () => `${day.exercises.length} ${day.exercises.length === 1 ? 'exercise' : 'exercises'}`,
    [day.exercises.length]
  );

  return (
    <Card onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.label}>{day.label}</Text>
        {formattedDuration && (
          <Text style={styles.duration}>{formattedDuration}</Text>
        )}
      </View>
      <View style={styles.muscleGroups}>
        {day.targetMuscleGroups.map((group, index) => (
          <View key={`${group}-${index}`} style={styles.tag}>
            <Text style={styles.tagText}>{group}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.exerciseCount}>{exerciseText}</Text>
    </Card>
  );
};

export const WorkoutCard = React.memo(WorkoutCardComponent);

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    ...typography.h3,
    color: colors.text,
  },
  duration: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  muscleGroups: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.sm,
  },
  tag: {
    backgroundColor: colors.accent + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagText: {
    ...typography.caption,
    color: colors.accent,
  },
  exerciseCount: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
});

