import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { deviceIntegrationService } from '@/services/deviceIntegrationService';
import { useAuthStore } from '@/store/authStore';
import { DeviceIntegrationSource } from '@/types';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { typography } from '@/theme/typography';

export const SettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [workoutRemindersEnabled, setWorkoutRemindersEnabled] = useState(true);
  const [socialAccountVisibility, setSocialAccountVisibility] = useState<'friendsOnly' | 'public'>('friendsOnly');
  const [autoShareWorkouts, setAutoShareWorkouts] = useState(false);
  const [nudgePermissions, setNudgePermissions] = useState<'closeFriendsOnly' | 'allFriends'>('allFriends');
  const [missedSessionVisibility, setMissedSessionVisibility] = useState(true);
  const [deviceIntegrations, setDeviceIntegrations] = useState<DeviceIntegrationSource[]>([]);
  
  const logout = useAuthStore((state) => state.logout);

  const handleLinkDevice = async (provider: 'appleHealth' | 'googleFit' | 'whoop') => {
    try {
      const integration = await deviceIntegrationService.linkProvider(provider);
      setDeviceIntegrations((prev) => [...prev, integration]);
    } catch (error) {
      console.error('Error linking device:', error);
    }
  };

  const handleUnlinkDevice = async (integrationId: string) => {
    try {
      await deviceIntegrationService.unlinkProvider(integrationId);
      setDeviceIntegrations((prev) => prev.filter((d) => d.id !== integrationId));
    } catch (error) {
      console.error('Error unlinking device:', error);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              // Navigation to auth screen is handled by RootNavigator based on auth state
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Enable Notifications</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: colors.cardBackgroundElevated, true: colors.accent }}
            thumbColor={colors.text}
          />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Workout Reminders</Text>
          <Switch
            value={workoutRemindersEnabled}
            onValueChange={setWorkoutRemindersEnabled}
            trackColor={{ false: colors.cardBackgroundElevated, true: colors.accent }}
            thumbColor={colors.text}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Social & Privacy</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Account Visibility</Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={[
                styles.radioButton,
                socialAccountVisibility === 'public' && styles.radioButtonActive,
              ]}
              onPress={() => setSocialAccountVisibility('public')}
            >
              <Text
                style={[
                  styles.radioButtonText,
                  socialAccountVisibility === 'public' && styles.radioButtonTextActive,
                ]}
              >
                Public
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.radioButton,
                socialAccountVisibility === 'friendsOnly' && styles.radioButtonActive,
              ]}
              onPress={() => setSocialAccountVisibility('friendsOnly')}
            >
              <Text
                style={[
                  styles.radioButtonText,
                  socialAccountVisibility === 'friendsOnly' && styles.radioButtonTextActive,
                ]}
              >
                Friends Only
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Auto-Share Workouts</Text>
          <Switch
            value={autoShareWorkouts}
            onValueChange={setAutoShareWorkouts}
            trackColor={{ false: colors.cardBackgroundElevated, true: colors.accent }}
            thumbColor={colors.text}
          />
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Who Can Send Nudges</Text>
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={[
                styles.radioButton,
                nudgePermissions === 'allFriends' && styles.radioButtonActive,
              ]}
              onPress={() => setNudgePermissions('allFriends')}
            >
              <Text
                style={[
                  styles.radioButtonText,
                  nudgePermissions === 'allFriends' && styles.radioButtonTextActive,
                ]}
              >
                All Friends
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.radioButton,
                nudgePermissions === 'closeFriendsOnly' && styles.radioButtonActive,
              ]}
              onPress={() => setNudgePermissions('closeFriendsOnly')}
            >
              <Text
                style={[
                  styles.radioButtonText,
                  nudgePermissions === 'closeFriendsOnly' && styles.radioButtonTextActive,
                ]}
              >
                Close Friends
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Show Missed Sessions</Text>
          <Switch
            value={missedSessionVisibility}
            onValueChange={setMissedSessionVisibility}
            trackColor={{ false: colors.cardBackgroundElevated, true: colors.accent }}
            thumbColor={colors.text}
          />
        </View>
        <Text style={styles.settingDescription}>
          Social features are for motivation and accountability. You control what is visible.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Connected Devices</Text>
        {deviceIntegrations.length === 0 ? (
          <View style={styles.deviceButtons}>
            <TouchableOpacity
              style={styles.deviceButton}
              onPress={() => handleLinkDevice('appleHealth')}
            >
              <Text style={styles.deviceButtonText}>Connect Apple Health</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deviceButton}
              onPress={() => handleLinkDevice('googleFit')}
            >
              <Text style={styles.deviceButtonText}>Connect Google Fit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deviceButton}
              onPress={() => handleLinkDevice('whoop')}
            >
              <Text style={styles.deviceButtonText}>Connect WHOOP</Text>
            </TouchableOpacity>
          </View>
        ) : (
          deviceIntegrations.map((integration) => (
            <View key={integration.id} style={styles.deviceRow}>
              <Text style={styles.deviceName}>{integration.provider}</Text>
              <TouchableOpacity
                style={styles.unlinkButton}
                onPress={() => handleUnlinkDevice(integration.id)}
              >
                <Text style={styles.unlinkButtonText}>Disconnect</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      <View style={styles.logoutSection}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Sign Out</Text>
        </TouchableOpacity>
        <Text style={styles.versionText}>Version 1.0.0</Text>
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
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.text,
  },
  section: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  settingLabel: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
  settingDescription: {
    ...typography.caption,
    color: colors.textTertiary,
    marginTop: spacing.sm,
    lineHeight: 18,
  },
  radioGroup: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  radioButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.border,
  },
  radioButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  radioButtonText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  radioButtonTextActive: {
    color: colors.background,
    fontWeight: '600',
  },
  deviceButtons: {
    gap: spacing.md,
  },
  deviceButton: {
    backgroundColor: colors.cardBackground,
    padding: spacing.md,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  deviceButtonText: {
    ...typography.button,
    color: colors.text,
  },
  deviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  deviceName: {
    ...typography.body,
    color: colors.text,
    textTransform: 'capitalize',
  },
  unlinkButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    backgroundColor: colors.cardBackgroundElevated,
  },
  unlinkButtonText: {
    ...typography.caption,
    color: colors.error,
    fontWeight: '600',
  },
  logoutSection: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  logoutButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.error,
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoutButtonText: {
    ...typography.button,
    color: colors.error,
  },
  versionText: {
    ...typography.caption,
    color: colors.textTertiary,
  },
});
