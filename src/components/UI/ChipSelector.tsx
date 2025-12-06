import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { borderRadius } from '../../theme/spacing';

interface ChipSelectorProps {
  options: { label: string; value: string }[];
  selected: string[];
  onSelect: (value: string) => void;
  multiSelect?: boolean;
}

const ChipSelectorComponent: React.FC<ChipSelectorProps> = ({
  options,
  selected,
  onSelect,
  multiSelect = true,
}) => {
  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const handleSelect = useCallback((value: string) => {
    onSelect(value);
  }, [onSelect]);

  return (
    <View style={styles.container}>
      {options.map((option: { label: string; value: string }) => {
        const isSelected = selectedSet.has(option.value);
        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.chip, isSelected && styles.chipSelected]}
            onPress={() => handleSelect(option.value)}
            activeOpacity={0.7}
          >
            <Text style={[styles.text, isSelected && styles.textSelected]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const ChipSelector = React.memo(ChipSelectorComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  chipSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  text: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  textSelected: {
    color: colors.background,
    fontWeight: '600',
  },
});

