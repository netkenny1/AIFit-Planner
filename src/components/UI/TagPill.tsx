import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { borderRadius } from '../../theme/spacing';

interface TagPillProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export const TagPill: React.FC<TagPillProps> = ({
  label,
  selected = false,
  onPress,
}) => {
  return (
    <View
      style={[
        styles.pill,
        selected && styles.pillSelected,
        onPress && styles.pressable,
      ]}
      onTouchEnd={onPress}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  pillSelected: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  pressable: {
    // Add pressable styling if needed
  },
  text: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  textSelected: {
    color: colors.background,
  },
});

