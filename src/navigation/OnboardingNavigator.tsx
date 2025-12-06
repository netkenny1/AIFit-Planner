import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { FeaturePresentationScreen } from '@/screens/onboarding/FeaturePresentationScreen';
import { PrivacyNoticeScreen } from '@/screens/onboarding/PrivacyNoticeScreen';
import { OnboardingQuestionsScreen } from '@/screens/onboarding/OnboardingQuestionsScreen';
import { OnboardingImageUploadScreen } from '@/screens/onboarding/OnboardingImageUploadScreen';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { SignupScreen } from '@/screens/auth/SignupScreen';
import { ImageUploadPromptScreen } from '@/screens/ImageUploadPromptScreen';
import { colors } from '@/theme/colors';

const OnboardingStack = createStackNavigator();

export const OnboardingNavigator = () => {
  return (
    <OnboardingStack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <OnboardingStack.Screen
        name="FeaturePresentation"
        component={FeaturePresentationScreen}
      />
      <OnboardingStack.Screen
        name="PrivacyNotice"
        component={PrivacyNoticeScreen}
      />
      <OnboardingStack.Screen
        name="OnboardingQuestions"
        component={OnboardingQuestionsScreen}
      />
      <OnboardingStack.Screen
        name="OnboardingImageUpload"
        component={OnboardingImageUploadScreen}
      />
      <OnboardingStack.Screen
        name="Login"
        component={LoginScreen}
      />
      <OnboardingStack.Screen
        name="Signup"
        component={SignupScreen}
      />
      <OnboardingStack.Screen
        name="ImageUploadPrompt"
        component={ImageUploadPromptScreen}
      />
    </OnboardingStack.Navigator>
  );
};

