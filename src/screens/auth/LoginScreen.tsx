import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { ScreenContainer } from '@/components/Layout/ScreenContainer';
import { PrimaryButton } from '@/components/UI/PrimaryButton';
import { TextInputField } from '@/components/UI/TextInputField';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { spacing } from '@/theme/spacing';

interface LoginScreenProps {
  navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  navigation,
}) => {
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((state) => state.login);
  const hasSeenFirstLoginPrompt = useAuthStore((state) => state.hasSeenFirstLoginPrompt);

  const handleLogin = async () => {
    // Validation
    if (!emailOrUsername.trim()) {
      Alert.alert('Error', 'Please enter your email or username');
      return;
    }

    if (!password.trim()) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await login(emailOrUsername.trim(), password);
      
      // Small delay to ensure state is updated
      setTimeout(() => {
        const hasSeenPrompt = useAuthStore.getState().hasSeenFirstLoginPrompt;
        if (!hasSeenPrompt) {
          navigation.replace('ImageUploadPrompt');
        } else {
          // Navigate to main app - use root navigator
          const rootNavigator = navigation.getParent()?.getParent();
          if (rootNavigator) {
            rootNavigator.reset({
              index: 0,
              routes: [{ name: 'MainApp', params: { screen: 'MainTabs' } }],
            });
          }
        }
      }, 100);
    } catch (error: any) {
      const errorMessage = error?.message || 'Invalid credentials. Please try again.';
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable={true} safeArea={true}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Sign In</Text>
          <Text style={styles.subtitle}>Welcome back</Text>
        </View>

        <View style={styles.form}>
          <TextInputField
            label="Email or Username"
            value={emailOrUsername}
            onChangeText={setEmailOrUsername}
            placeholder="Enter your email or username"
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInputField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            autoCapitalize="none"
          />
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="Sign In"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={styles.footerLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xxl,
  },
  header: {
    marginBottom: spacing.xxl,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  form: {
    flex: 1,
    marginTop: spacing.xl,
  },
  buttonContainer: {
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: spacing.xl,
  },
  footerText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  footerLink: {
    ...typography.body,
    color: colors.accent,
    fontWeight: '600',
  },
});

