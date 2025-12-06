import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWorkoutStore } from '@/store/workoutStore';
import { useSocialStore } from '@/store/socialStore';
import { useNotificationStore } from '@/store/notificationStore';
import { NudgeBanner } from '@/components/Social/NudgeBanner';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const workoutStore = useWorkoutStore();
  const { currentPlan, workoutDays, getSessionStatusForDate } = workoutStore || {
    currentPlan: null,
    workoutDays: [],
    getSessionStatusForDate: () => 'notPlanned' as const,
  };
  const { currentUserProfile } = useSocialStore();
  const { appNotifications } = useNotificationStore();

  useEffect(() => {
    // Load initial data
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayStatus = getSessionStatusForDate ? getSessionStatusForDate(today) : 'notPlanned';
  const todayWorkout = workoutDays?.find((d) => d.scheduledDate === today) || null;

  const recentNudges = (appNotifications || [])
    .filter((n) => n && n.type === 'newNudge' && !n.isRead)
    .slice(0, 2);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Hey {currentUserProfile?.displayName || 'there'}!
        </Text>
        <Text style={styles.subtitle}>Ready to crush your goals today?</Text>
      </View>

      {recentNudges.length > 0 && (
        <View style={styles.nudgesSection}>
          {recentNudges.map((nudge) => (
            <NudgeBanner
              key={nudge.id}
              nudge={nudge as any}
              onPress={() => navigation.navigate('NudgeCenter')}
            />
          ))}
        </View>
      )}

      <View style={styles.todaySection}>
        <Text style={styles.sectionTitle}>Today's Workout</Text>
        {todayWorkout ? (
          <TouchableOpacity
            style={styles.workoutCard}
            onPress={() => navigation.navigate('WorkoutDay', { dayId: todayWorkout.id })}
          >
            <Text style={styles.workoutName}>{todayWorkout.name}</Text>
            <Text style={styles.workoutExercises}>
              {todayWorkout.exercises.length} exercises
            </Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {todayStatus === 'completed' ? 'Completed' : 'Start'}
              </Text>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={styles.emptyWorkoutCard}>
            <Text style={styles.emptyText}>No workout scheduled for today</Text>
            <TouchableOpacity
              style={styles.planButton}
              onPress={() => navigation.navigate('Calendar')}
            >
              <Text style={styles.planButtonText}>View Calendar</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Chat')}
          >
            <Ionicons name="chatbubbles-outline" size={32} color={colors.accent} style={styles.actionIcon} />
            <Text style={styles.actionLabel}>AI Coach</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('SocialFeed')}
          >
            <Ionicons name="people-outline" size={32} color={colors.accent} style={styles.actionIcon} />
            <Text style={styles.actionLabel}>Social Feed</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Calendar')}
          >
            <Ionicons name="calendar-outline" size={32} color={colors.accent} style={styles.actionIcon} />
            <Text style={styles.actionLabel}>Calendar</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={32} color={colors.accent} style={styles.actionIcon} />
            <Text style={styles.actionLabel}>Settings</Text>
          </TouchableOpacity>
        </View>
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
  header: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  greeting: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  nudgesSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  todaySection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h2,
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
    borderColor: colors.accent,
  },
  statusText: {
    ...typography.button,
    color: colors.text,
    fontSize: 14,
  },
  emptyWorkoutCard: {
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
    marginBottom: spacing.lg,
  },
  planButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 8,
  },
  planButtonText: {
    ...typography.button,
    color: colors.background,
  },
  quickActions: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionCard: {
    width: '47%', // Approximately half minus gap
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionIcon: {
    marginBottom: spacing.sm,
  },
  actionLabel: {
    ...typography.bodySmall,
    color: colors.text,
    fontWeight: '500',
  },
});
