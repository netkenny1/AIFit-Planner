import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { ExercisePlan } from '../../types/workout';

interface ExerciseRowProps {
  exercise: ExercisePlan;
  onPress: () => void;
  completed?: boolean;
}

export const ExerciseRow: React.FC<ExerciseRowProps> = ({
  exercise,
  onPress,
  completed = false,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name}>{exercise.name}</Text>
          <Ionicons name="sparkles" size={16} color={colors.accent} />
        </View>
        <View style={styles.details}>
          <Text style={styles.detailText}>{exercise.muscleGroup}</Text>
          <Text style={styles.separator}>•</Text>
          <Text style={styles.detailText}>{exercise.equipment}</Text>
          <Text style={styles.separator}>•</Text>
          <Text style={styles.detailText}>
            {exercise.sets} sets × {exercise.repsRange || exercise.targetReps || '8-12'} reps
          </Text>
        </View>
      </View>
      {completed && (
        <View style={styles.checkmark}>
          <Ionicons name="checkmark-circle" size={24} color={colors.success} />
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.cardBackground,
    padding: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  name: {
    ...typography.body,
    color: colors.text,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  separator: {
    ...typography.bodySmall,
    color: colors.textTertiary,
    marginHorizontal: spacing.xs,
  },
  checkmark: {
    marginLeft: spacing.sm,
  },
});

