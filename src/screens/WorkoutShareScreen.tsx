import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useWorkoutStore } from '@/store/workoutStore';
import { useSocialStore } from '@/store/socialStore';
import { WorkoutDay } from '@/types';
import { WorkoutSession } from '@/types/workout';

export const WorkoutShareScreen: React.FC<{ route: any; navigation: any }> = ({
  route,
  navigation,
}) => {
  const { sessionId, dayId, date } = route.params;
  const [caption, setCaption] = useState('');
  const [session, setSession] = useState<WorkoutSession | null>(null);
  const [day, setDay] = useState<WorkoutDay | null>(null);

  const { sessions, workoutDays } = useWorkoutStore();
  const { createPost } = useSocialStore();

  useEffect(() => {
    if (sessionId) {
      const foundSession = sessions.find((s) => s.id === sessionId);
      if (foundSession) {
        setSession(foundSession);
        const foundDay = workoutDays.find((d) => d.id === foundSession.planDayId);
        setDay(foundDay || null);
      }
    } else if (dayId) {
      const foundDay = workoutDays.find((d) => d.id === dayId);
      setDay(foundDay || null);
    }
  }, [sessionId, dayId, sessions, workoutDays]);

  const getWorkoutSummary = () => {
    if (session) {
      return {
        exercises: session.exercises.length,
        totalSets: session.exercises.reduce(
          (sum, ex) => sum + ex.sets.filter((s) => s.completed).length,
          0
        ),
      };
    }
    if (day) {
      return {
        exercises: day.exercises.length,
        totalSets: day.exercises.reduce((sum, ex) => sum + ex.sets.length, 0),
      };
    }
    return { exercises: 0, totalSets: 0 };
  };

  const handleShare = async () => {
    try {
      await createPost({
        type: 'workoutShare',
        caption: caption.trim() || `Completed ${day?.name || 'workout'}!`,
        relatedWorkoutSessionId: sessionId,
        visibility: 'friendsOnly',
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to share workout. Please try again.');
    }
  };

  const summary = getWorkoutSummary();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Share Workout</Text>
        <TouchableOpacity onPress={handleShare}>
          <Text style={styles.shareButton}>Share</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.workoutCard}>
          <Text style={styles.workoutName}>{day?.name || 'Workout'}</Text>
          {date && (
            <Text style={styles.workoutDate}>
              {new Date(date).toLocaleDateString()}
            </Text>
          )}
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{summary.exercises}</Text>
              <Text style={styles.statLabel}>Exercises</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{summary.totalSets}</Text>
              <Text style={styles.statLabel}>Sets</Text>
            </View>
          </View>
        </View>

        <View style={styles.captionSection}>
          <Text style={styles.sectionLabel}>Caption</Text>
          <TextInput
            style={styles.captionInput}
            placeholder="How did it go?"
            placeholderTextColor="#666666"
            value={caption}
            onChangeText={setCaption}
            multiline
            textAlignVertical="top"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  cancelButton: {
    color: '#888888',
    fontSize: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  shareButton: {
    color: '#00FFC3',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  workoutCard: {
    backgroundColor: '#101010',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  workoutName: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  workoutDate: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 16,
  },
  stats: {
    flexDirection: 'row',
    gap: 24,
  },
  stat: {
    alignItems: 'flex-start',
  },
  statValue: {
    color: '#00FFC3',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    color: '#888888',
    fontSize: 13,
  },
  captionSection: {
    marginBottom: 24,
  },
  sectionLabel: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 12,
    fontWeight: '500',
  },
  captionInput: {
    backgroundColor: '#101010',
    borderRadius: 8,
    padding: 16,
    color: '#ffffff',
    fontSize: 15,
    minHeight: 120,
  },
});

