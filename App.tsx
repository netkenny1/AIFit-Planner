import 'react-native-gesture-handler';
import React, { useEffect, ErrorInfo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, Text, StyleSheet } from 'react-native';
import { RootNavigator } from '@/navigation/RootNavigator';
import { useWorkoutStore } from '@/store/workoutStore';
import { useSocialStore } from '@/store/socialStore';
import { useNotificationStore } from '@/store/notificationStore';

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Something went wrong</Text>
          <Text style={styles.errorDetail}>{this.state.error?.message}</Text>
        </View>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  const loadWorkoutData = useWorkoutStore((state) => state.loadHistory);
  const loadNotifications = useNotificationStore((state) => state.loadNotifications);

  useEffect(() => {
    try {
      // Initialize stores with error handling
      if (loadWorkoutData) {
        loadWorkoutData().catch((err) => console.error('Error loading workout data:', err));
      }
      if (loadNotifications) {
        loadNotifications().catch((err) => console.error('Error loading notifications:', err));
      }

      // Initialize user profile (mock for now)
      try {
        useSocialStore.getState().setCurrentUserProfile({
          id: 'current-user',
          displayName: 'You',
          username: 'user',
          mainGoal: 'Build Muscle',
          trainingFrequencyPerWeek: 4,
          currentStreak: 5,
          workoutsThisWeek: 3,
        });
      } catch (err) {
        console.error('Error setting user profile:', err);
      }
    } catch (error) {
      console.error('Error initializing app:', error);
    }
  }, []);

  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </SafeAreaProvider>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    backgroundColor: '#0F0F0F',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  errorDetail: {
    color: '#D32F2F',
    fontSize: 14,
    textAlign: 'center',
  },
});
