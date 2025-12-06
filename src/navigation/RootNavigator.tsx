import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuthStore } from '@/store/authStore';
import { OnboardingNavigator } from './OnboardingNavigator';
import { AppNavigator } from './AppNavigator';
import { colors } from '@/theme/colors';

const RootStack = createStackNavigator();

export const RootNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const loadAuthState = useAuthStore((state) => state.loadAuthState);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const hasCompletedOnboarding = useAuthStore((state) => state.hasCompletedOnboarding);
  const hasSeenFirstLoginPrompt = useAuthStore((state) => state.hasSeenFirstLoginPrompt);

  useEffect(() => {
    const initialize = async () => {
      await loadAuthState();
      setIsLoading(false);
    };
    initialize();
  }, [loadAuthState]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  // Determine initial route
  const getInitialRoute = () => {
    if (!isAuthenticated || !hasCompletedOnboarding) {
      return 'Onboarding';
    }
    if (!hasSeenFirstLoginPrompt) {
      return 'MainApp';
    }
    return 'MainApp';
  };

  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName={getInitialRoute()}
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: colors.background },
        }}
      >
        <RootStack.Screen name="Onboarding" component={OnboardingNavigator} />
        <RootStack.Screen name="MainApp" component={AppNavigator} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});

