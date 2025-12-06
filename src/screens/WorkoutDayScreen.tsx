import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useWorkoutStore } from '@/store/workoutStore';
import { WorkoutDay, Exercise } from '@/types';
import { format } from 'date-fns';

export const WorkoutDayScreen: React.FC<{ route: any; navigation: any }> = ({
  route,
  navigation,
}) => {
  const { dayId } = route.params;
  const [day, setDay] = useState<WorkoutDay | null>(null);
  const { workoutDays, markSessionAsCompleted } = useWorkoutStore();

  useEffect(() => {
    const foundDay = workoutDays.find((d) => d.id === dayId);
    setDay(foundDay || null);
  }, [dayId, workoutDays]);

  const handleCompleteWorkout = () => {
    if (!day) return;

    const today = new Date().toISOString().split('T')[0];
    markSessionAsCompleted(day.id, today);

    Alert.alert(
      'Workout Completed!',
      'Great job! Would you like to share this session?',
      [
        { text: 'Not Now', style: 'cancel' },
        {
          text: 'Share',
          onPress: () => {
            navigation.navigate('WorkoutShare', {
              dayId: day.id,
              sessionId: `session-${Date.now()}`,
              date: today,
            });
          },
        },
      ]
    );
  };

  if (!day) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Workout not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.workoutName}>{day.name}</Text>
        {day.scheduledDate && (
          <Text style={styles.date}>
            {format(new Date(day.scheduledDate), 'EEEE, MMMM d')}
          </Text>
        )}
      </View>

      <View style={styles.exercisesSection}>
        {day.exercises.map((exercise, index) => (
          <View key={exercise.id} style={styles.exerciseCard}>
            <Text style={styles.exerciseName}>
              {index + 1}. {exercise.name}
            </Text>
            {exercise.muscleGroups && exercise.muscleGroups.length > 0 && (
              <Text style={styles.muscleGroups}>
                {exercise.muscleGroups.join(', ')}
              </Text>
            )}
            <View style={styles.setsContainer}>
              {exercise.sets.map((set, setIndex) => (
                <View key={set.id} style={styles.setRow}>
                  <Text style={styles.setNumber}>Set {setIndex + 1}</Text>
                  {set.reps && (
                    <Text style={styles.setDetail}>{set.reps} reps</Text>
                  )}
                  {set.weight && (
                    <Text style={styles.setDetail}>{set.weight} lbs</Text>
                  )}
                  {set.duration && (
                    <Text style={styles.setDetail}>{set.duration}s</Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.completeButton}
        onPress={handleCompleteWorkout}
      >
        <Text style={styles.completeButtonText}>Mark as Completed</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  workoutName: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  date: {
    color: '#888888',
    fontSize: 16,
  },
  exercisesSection: {
    padding: 20,
  },
  exerciseCard: {
    backgroundColor: '#101010',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  exerciseName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  muscleGroups: {
    color: '#888888',
    fontSize: 13,
    marginBottom: 12,
  },
  setsContainer: {
    gap: 8,
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    gap: 12,
  },
  setNumber: {
    color: '#00FFC3',
    fontSize: 14,
    fontWeight: '600',
    minWidth: 60,
  },
  setDetail: {
    color: '#ffffff',
    fontSize: 14,
  },
  completeButton: {
    backgroundColor: '#00FFC3',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  completeButtonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '700',
  },
  errorText: {
    color: '#ffffff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 40,
  },
});
