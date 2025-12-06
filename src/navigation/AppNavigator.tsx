import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { colors } from '@/theme/colors';
import { ImageUploadPromptScreen } from '@/screens/ImageUploadPromptScreen';

// Screens
import { HomeScreen } from '@/screens/HomeScreen';
import { SocialFeedScreen } from '@/screens/SocialFeedScreen';
import { CalendarScreen } from '@/screens/CalendarScreen';
import { ChatScreen } from '@/screens/ChatScreen';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { FriendsScreen } from '@/screens/FriendsScreen';
import { FriendProfileScreen } from '@/screens/FriendProfileScreen';
import { PostComposerScreen } from '@/screens/PostComposerScreen';
import { ProgressPostComposerScreen } from '@/screens/ProgressPostComposerScreen';
import { WorkoutShareScreen } from '@/screens/WorkoutShareScreen';
import { NudgeCenterScreen } from '@/screens/NudgeCenterScreen';
import { NotificationsScreen } from '@/screens/NotificationsScreen';
import { WorkoutDayScreen } from '@/screens/WorkoutDayScreen';

const Tab = createBottomTabNavigator();
const SocialStack = createStackNavigator();
const HomeStack = createStackNavigator();
const CalendarStack = createStackNavigator();
const MainStack = createStackNavigator();

const SocialStackNavigator = () => (
  <SocialStack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      },
      headerTintColor: colors.text,
      headerTitleStyle: {
        fontWeight: '600',
      },
    }}
  >
    <SocialStack.Screen
      name="SocialFeed"
      component={SocialFeedScreen}
      options={{
        title: 'Social Feed',
        headerRight: ({ navigation }: any) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('PostComposer')}
            style={{ marginRight: 16 }}
          >
            <Ionicons name="add-circle-outline" size={28} color={colors.accent} />
          </TouchableOpacity>
        ),
      }}
    />
    <SocialStack.Screen
      name="PostComposer"
      component={PostComposerScreen}
      options={{ title: 'Create Post' }}
    />
    <SocialStack.Screen
      name="ProgressPostComposer"
      component={ProgressPostComposerScreen}
      options={{ title: 'Progress Update' }}
    />
    <SocialStack.Screen
      name="WorkoutShare"
      component={WorkoutShareScreen}
      options={{ title: 'Share Workout' }}
    />
    <SocialStack.Screen
      name="Friends"
      component={FriendsScreen}
      options={{ title: 'Friends' }}
    />
    <SocialStack.Screen
      name="FriendProfile"
      component={FriendProfileScreen}
      options={{ title: 'Profile' }}
    />
    <SocialStack.Screen
      name="NudgeCenter"
      component={NudgeCenterScreen}
      options={{ title: 'Nudges' }}
    />
    <SocialStack.Screen
      name="Notifications"
      component={NotificationsScreen}
      options={{ title: 'Notifications' }}
    />
  </SocialStack.Navigator>
);

const HomeStackNavigator = () => (
  <HomeStack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      },
      headerTintColor: colors.text,
      headerTitleStyle: {
        fontWeight: '600',
      },
    }}
  >
    <HomeStack.Screen
      name="HomeMain"
      component={HomeScreen}
      options={{ headerShown: false }}
    />
    <HomeStack.Screen
      name="WorkoutDay"
      component={WorkoutDayScreen}
      options={{ title: 'Workout' }}
    />
  </HomeStack.Navigator>
);

const CalendarStackNavigator = () => (
  <CalendarStack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      },
      headerTintColor: colors.text,
      headerTitleStyle: {
        fontWeight: '600',
      },
    }}
  >
    <CalendarStack.Screen
      name="CalendarMain"
      component={CalendarScreen}
      options={{ headerShown: false }}
    />
    <CalendarStack.Screen
      name="WorkoutDay"
      component={WorkoutDayScreen}
      options={{ title: 'Workout' }}
    />
  </CalendarStack.Navigator>
);

const MainTabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Social') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Calendar') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopWidth: 1,
          borderTopColor: colors.border,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Social" component={SocialStackNavigator} />
      <Tab.Screen name="Calendar" component={CalendarStackNavigator} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

const MainAppNavigator = () => {
  return (
    <MainStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <MainStack.Screen name="MainTabs" component={MainTabsNavigator} />
      <MainStack.Screen name="ImageUploadPrompt" component={ImageUploadPromptScreen} />
    </MainStack.Navigator>
  );
};

export const AppNavigator = () => {
  return <MainAppNavigator />;
};
