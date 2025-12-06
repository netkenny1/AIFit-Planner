import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWorkoutStore } from '@/store/workoutStore';
import { WorkoutDay } from '@/types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export const CalendarScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { workoutDays, getSessionStatusForDate } = useWorkoutStore();

  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(selectedDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getDayWorkout = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return workoutDays.find((d) => d.scheduledDate === dateStr);
  };

  const getDayStatus = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return getSessionStatusForDate(dateStr);
  };

  const renderDay = (date: Date) => {
    const workout = getDayWorkout(date);
    const status = getDayStatus(date);
    const isToday = isSameDay(date, new Date());
    const isSelected = isSameDay(date, selectedDate);

    return (
      <TouchableOpacity
        key={date.toISOString()}
        style={[
          styles.dayCell,
          isToday && styles.dayCellToday,
          isSelected && styles.dayCellSelected,
        ]}
        onPress={() => setSelectedDate(date)}
      >
        <Text style={[styles.dayNumber, isToday && styles.dayNumberToday, isSelected && styles.dayNumberSelected]}>
          {format(date, 'd')}
        </Text>
        {workout && (
          <View
            style={[
              styles.statusDot,
              status === 'completed' && styles.statusDotCompleted,
              status === 'missed' && styles.statusDotMissed,
            ]}
          />
        )}
      </TouchableOpacity>
    );
  };

  const selectedWorkout = getDayWorkout(selectedDate);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.calendarHeader}>
        <Text style={styles.monthTitle}>
          {format(selectedDate, 'MMMM yyyy')}
        </Text>
        <TouchableOpacity style={styles.addWorkoutButton} onPress={() => { /* TODO: Add workout logic */ }}>
          <Ionicons name="add" size={24} color={colors.background} />
        </TouchableOpacity>
      </View>

      <View style={styles.calendarGrid}>
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <View key={day} style={styles.weekdayHeader}>
            <Text style={styles.weekdayText}>{day}</Text>
          </View>
        ))}
        {daysInMonth.map((date) => renderDay(date))}
      </View>

      <View style={styles.detailsSection}>
        <Text style={styles.detailsTitle}>
          {format(selectedDate, 'EEEE, MMMM d')}
        </Text>
        {selectedWorkout ? (
          <TouchableOpacity
            style={styles.workoutCard}
            onPress={() =>
              navigation.navigate('WorkoutDay', { dayId: selectedWorkout.id })
            }
          >
            <Text style={styles.workoutName}>{selectedWorkout.name}</Text>
            <Text style={styles.workoutExercises}>
              {selectedWorkout.exercises.length} exercises
            </Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {getDayStatus(selectedDate) === 'completed'
                  ? 'Completed'
                  : 'Start Workout'}
              </Text>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No workout scheduled</Text>
            <TouchableOpacity style={styles.createWorkoutButton}>
              <Text style={styles.createWorkoutButtonText}>Add Workout</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  calendarHeader: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  monthTitle: {
    ...typography.h2,
    color: colors.text,
  },
  addWorkoutButton: {
    backgroundColor: colors.accent,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
  },
  weekdayHeader: {
    width: '14.28%',
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  weekdayText: {
    ...typography.caption,
    color: colors.textTertiary,
    fontWeight: '600',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    marginVertical: 2,
  },
  dayCellToday: {
    backgroundColor: colors.cardBackgroundElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dayCellSelected: {
    backgroundColor: colors.accent,
  },
  dayNumber: {
    ...typography.bodySmall,
    color: colors.text,
  },
  dayNumberToday: {
    color: colors.text,
    fontWeight: '700',
  },
  dayNumberSelected: {
    color: colors.background,
    fontWeight: '700',
  },
  statusDot: {
    position: 'absolute',
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.textTertiary,
  },
  statusDotCompleted: {
    backgroundColor: colors.success,
  },
  statusDotMissed: {
    backgroundColor: colors.error,
  },
  detailsSection: {
    flex: 1,
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  detailsTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  workoutCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  workoutName: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  workoutExercises: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.cardBackgroundElevated,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusText: {
    ...typography.button,
    color: colors.text,
    fontSize: 14,
  },
  emptyCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  createWorkoutButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  createWorkoutButtonText: {
    ...typography.button,
    color: colors.accent,
    fontSize: 14,
  },
});
