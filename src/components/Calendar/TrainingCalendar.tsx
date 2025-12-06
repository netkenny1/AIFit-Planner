import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { DayDot } from './DayDot';
import { format, isToday, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval, getDay } from 'date-fns';

interface TrainingCalendarProps {
  trainingDates: string[];
  onDatePress: (date: Date) => void;
  currentMonth?: Date;
}

export const TrainingCalendar: React.FC<TrainingCalendarProps> = ({
  trainingDates,
  onDatePress,
  currentMonth = new Date(),
}) => {
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const firstDayOfWeek = getDay(monthStart);

  const isTrainingDay = (date: Date): boolean => {
    return trainingDates.some((d) => isSameDay(new Date(d), date));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.monthTitle}>{format(currentMonth, 'MMMM yyyy')}</Text>
      </View>
      <View style={styles.weekDays}>
        {weekDays.map((day) => (
          <View key={day} style={styles.weekDay}>
            <Text style={styles.weekDayText}>{day}</Text>
          </View>
        ))}
      </View>
      <View style={styles.daysContainer}>
        {Array(firstDayOfWeek)
          .fill(null)
          .map((_, i) => (
            <View key={`empty-${i}`} style={styles.day} />
          ))}
        {days.map((day) => {
          const isTraining = isTrainingDay(day);
          const isTodayDate = isToday(day);
          return (
            <TouchableOpacity
              key={day.toISOString()}
              style={styles.day}
              onPress={() => onDatePress(day)}
            >
              <DayDot
                date={day}
                isTrainingDay={isTraining}
                isToday={isTodayDate}
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  monthTitle: {
    ...typography.h3,
    color: colors.text,
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  weekDay: {
    flex: 1,
    alignItems: 'center',
  },
  weekDayText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  day: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

