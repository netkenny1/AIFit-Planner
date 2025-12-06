import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SocialUserSummary } from '@/types';

interface FriendAvatarRowProps {
  user: SocialUserSummary;
  onPress?: () => void;
  showNudgeButton?: boolean;
  onNudge?: () => void;
  rightAction?: React.ReactNode;
}

export const FriendAvatarRow: React.FC<FriendAvatarRowProps> = ({
  user,
  onPress,
  showNudgeButton = false,
  onNudge,
  rightAction,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {user.avatarUrl ? (
        <Image source={{ uri: user.avatarUrl }} style={styles.avatar} />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>
            {user.displayName[0]?.toUpperCase() || 'U'}
          </Text>
        </View>
      )}
      
      <View style={styles.info}>
        <Text style={styles.name}>{user.displayName}</Text>
        <Text style={styles.goal}>{user.mainGoal}</Text>
        {user.workoutsThisWeek !== undefined && (
          <Text style={styles.stats}>
            {user.workoutsThisWeek} workouts this week
            {user.currentStreak && ` • ${user.currentStreak} day streak`}
          </Text>
        )}
      </View>
      
      {showNudgeButton && onNudge && (
        <TouchableOpacity
          style={styles.nudgeButton}
          onPress={onNudge}
        >
          <Text style={styles.nudgeIcon}>N</Text>
        </TouchableOpacity>
      )}
      
      {rightAction && <View style={styles.rightAction}>{rightAction}</View>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#101010',
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#00FFC3',
    fontSize: 20,
    fontWeight: '600',
  },
  info: {
    flex: 1,
  },
  name: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  goal: {
    color: '#888888',
    fontSize: 13,
    marginBottom: 4,
  },
  stats: {
    color: '#666666',
    fontSize: 12,
  },
  nudgeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  nudgeIcon: {
    fontSize: 20,
  },
  rightAction: {
    marginLeft: 8,
  },
});

