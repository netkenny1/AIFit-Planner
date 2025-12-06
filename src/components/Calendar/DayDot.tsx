import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { format } from 'date-fns';

interface DayDotProps {
  date: Date;
  isTrainingDay: boolean;
  isToday: boolean;
}

export const DayDot: React.FC<DayDotProps> = ({
  date,
  isTrainingDay,
  isToday,
}) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.dot,
          isTrainingDay && styles.trainingDot,
          isToday && styles.todayDot,
        ]}
      >
        <Text
          style={[
            styles.dayText,
            isToday && styles.todayText,
            isTrainingDay && styles.trainingText,
          ]}
        >
          {format(date, 'd')}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  trainingDot: {
    backgroundColor: colors.accent + '30',
  },
  todayDot: {
    backgroundColor: colors.accent,
    borderWidth: 2,
    borderColor: colors.accent,
  },
  dayText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  todayText: {
    color: colors.background,
    fontWeight: '700',
  },
  trainingText: {
    color: colors.accent,
  },
});

