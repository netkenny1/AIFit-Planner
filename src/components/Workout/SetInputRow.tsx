import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { borderRadius } from '../../theme/spacing';
import { SetLog } from '../../types/workout';

interface SetInputRowProps {
  setNumber: number;
  set: SetLog;
  onUpdate: (set: SetLog) => void;
  suggestedWeight?: number;
  suggestedReps?: number;
}

export const SetInputRow: React.FC<SetInputRowProps> = ({
  setNumber,
  set,
  onUpdate,
  suggestedWeight,
  suggestedReps,
}) => {
  const updateWeight = (text: string) => {
    const weight = text ? parseFloat(text) : undefined;
    onUpdate({ ...set, weight });
  };

  const updateReps = (text: string) => {
    const reps = text ? parseInt(text, 10) : 0;
    onUpdate({ ...set, reps, completed: reps > 0 });
  };

  return (
    <View style={styles.container}>
      <View style={styles.setNumber}>
        <Text style={styles.setNumberText}>{setNumber}</Text>
      </View>
      <View style={styles.inputs}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Weight</Text>
          <TextInput
            style={styles.input}
            value={set.weight?.toString() || ''}
            onChangeText={updateWeight}
            placeholder={suggestedWeight?.toString() || '0'}
            placeholderTextColor={colors.textTertiary}
            keyboardType="numeric"
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Reps</Text>
          <TextInput
            style={styles.input}
            value={set.reps.toString()}
            onChangeText={updateReps}
            placeholder={suggestedReps?.toString() || '0'}
            placeholderTextColor={colors.textTertiary}
            keyboardType="numeric"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  setNumber: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: colors.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  setNumberText: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '600',
  },
  inputs: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.md,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  input: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.cardBackground,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
});

