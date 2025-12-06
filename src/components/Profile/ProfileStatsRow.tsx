import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SocialUserSummary } from '@/types';

interface ProfileStatsRowProps {
  user: SocialUserSummary;
}

export const ProfileStatsRow: React.FC<ProfileStatsRowProps> = ({
  user,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.stat}>
        <Text style={styles.statValue}>
          {user.currentStreak || 0}
        </Text>
        <Text style={styles.statLabel}>Day Streak</Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.stat}>
        <Text style={styles.statValue}>
          {user.workoutsThisWeek || 0}
        </Text>
        <Text style={styles.statLabel}>This Week</Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.stat}>
        <Text style={styles.statValue}>
          {user.trainingFrequencyPerWeek}
        </Text>
        <Text style={styles.statLabel}>Per Week</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: '#101010',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  stat: {
    alignItems: 'center',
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
  divider: {
    width: 1,
    backgroundColor: '#1a1a1a',
  },
});

