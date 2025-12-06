import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NudgeAlert } from '@/types';

interface NudgeBannerProps {
  nudge: NudgeAlert;
  onPress?: () => void;
  onDismiss?: () => void;
}

export const NudgeBanner: React.FC<NudgeBannerProps> = ({
  nudge,
  onPress,
  onDismiss,
}) => {
  const getNudgeIcon = () => {
    switch (nudge.nudgeType) {
      case 'hype':
        return 'HYPE';
      case 'toughLove':
        return 'TOUGH';
      case 'gentle':
        return 'GENTLE';
      case 'reminder':
        return 'REMINDER';
      default:
        return 'NUDGE';
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.icon}>{getNudgeIcon()}</Text>
      
      <View style={styles.content}>
        <Text style={styles.message}>{nudge.messageShort}</Text>
        {nudge.fromUser && (
          <Text style={styles.fromUser}>from @{nudge.fromUser.username}</Text>
        )}
      </View>
      
      {onDismiss && (
        <TouchableOpacity
          style={styles.dismissButton}
          onPress={onDismiss}
        >
          <Text style={styles.dismissText}>×</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#00FFC3',
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  message: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  fromUser: {
    color: '#888888',
    fontSize: 12,
  },
  dismissButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dismissText: {
    color: '#666666',
    fontSize: 20,
    fontWeight: '300',
  },
});

