import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSocialStore } from '@/store/socialStore';
import { nudgeService } from '@/services/nudgeService';
import { NudgeBanner } from '@/components/Social/NudgeBanner';
import { FriendAvatarRow } from '@/components/Social/FriendAvatarRow';
import { NudgeButton } from '@/components/Social/NudgeButton';
import { EmptyState } from '@/components/Social/EmptyState';
import { NudgeAlert, SocialUserSummary } from '@/types';

interface NudgableFriend extends SocialUserSummary {
  missedDate?: string;
  planDayId?: string;
}

export const NudgeCenterScreen: React.FC = () => {
  const [nudges, setNudges] = useState<NudgeAlert[]>([]);
  const [nudgableFriends, setNudgableFriends] = useState<NudgableFriend[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { friends } = useSocialStore();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // TODO: Get current user ID from auth store
      const userId = 'current-user';
      const [receivedNudges, nudgable] = await Promise.all([
        nudgeService.getNudgesForUser(userId),
        getNudgableFriends(),
      ]);
      setNudges(receivedNudges);
      setNudgableFriends(nudgable);
    } catch (error) {
      console.error('Error loading nudge data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getNudgableFriends = async (): Promise<NudgableFriend[]> => {
    // Get friends who have missed sessions recently
    const dateRange = {
      start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0],
    };

    try {
      const events = await nudgeService.getNudgableEventsForFriends(
        friends.map((f) => f.id),
        dateRange
      );

      return friends
        .filter((f) => events.some((e) => e.friendId === f.id))
        .map((f) => {
          const event = events.find((e) => e.friendId === f.id);
          return {
            ...f,
            missedDate: event?.missedDate,
            planDayId: event?.planDayId,
          };
        });
    } catch (error) {
      console.error('Error getting nudgable friends:', error);
      return [];
    }
  };

  const handleSendNudge = async (friend: NudgableFriend, message: string, type: string) => {
    try {
      await nudgeService.sendNudge({
        fromUserId: 'current-user', // TODO: Get from auth store
        toUserId: friend.id,
        relatedPlanDayId: friend.planDayId,
        relatedDate: friend.missedDate || new Date().toISOString().split('T')[0],
        nudgeType: type as any,
        messageShort: message,
      });
      Alert.alert('Success', 'Nudge sent!');
      loadData();
    } catch (error) {
      Alert.alert('Error', 'Failed to send nudge. Please try again.');
    }
  };

  const quickNudges = nudgeService.getQuickNudgeMessages();

  const renderNudgableFriend = ({ item }: { item: NudgableFriend }) => (
    <View style={styles.friendCard}>
      <FriendAvatarRow user={item} />
      <View style={styles.quickNudges}>
        {quickNudges.map((nudge, index) => (
          <TouchableOpacity
            key={index}
            style={styles.quickNudgeButton}
            onPress={() => handleSendNudge(item, nudge.message, nudge.type)}
          >
            <Text style={styles.quickNudgeText}>{nudge.message}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderNudge = ({ item }: { item: NudgeAlert }) => (
    <NudgeBanner
      nudge={item}
      onPress={() => {
        // TODO: Navigate to friend profile or workout details
      }}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Friends You Can Nudge</Text>
        {nudgableFriends.length === 0 ? (
          <EmptyState
            icon="✅"
            title="All caught up!"
            message="Your friends are staying on track. No missed sessions to nudge about."
          />
        ) : (
          <FlatList
            data={nudgableFriends}
            renderItem={renderNudgableFriend}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nudges You Received</Text>
        {nudges.length === 0 ? (
          <EmptyState
            icon="💬"
            title="No nudges"
            message="You haven't received any nudges yet."
          />
        ) : (
          <FlatList
            data={nudges}
            renderItem={renderNudge}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  friendCard: {
    backgroundColor: '#101010',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  quickNudges: {
    marginTop: 12,
    gap: 8,
  },
  quickNudgeButton: {
    backgroundColor: '#1a1a1a',
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#00FFC3',
  },
  quickNudgeText: {
    color: '#00FFC3',
    fontSize: 13,
    textAlign: 'center',
  },
});

