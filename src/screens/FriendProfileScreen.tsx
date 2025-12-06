import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  ScrollView,
} from 'react-native';
import { useSocialStore } from '@/store/socialStore';
import { ProfileHeader } from '@/components/Profile/ProfileHeader';
import { ProfileStatsRow } from '@/components/Profile/ProfileStatsRow';
import { ProfileTabs } from '@/components/Profile/ProfileTabs';
import { PostCard } from '@/components/Social/PostCard';
import { EmptyState } from '@/components/Social/EmptyState';
import { SocialPost } from '@/types';

type TabType = 'feed' | 'workouts' | 'progress';

export const FriendProfileScreen: React.FC<{ route: any }> = ({ route }) => {
  const { userId } = route.params;
  const [activeTab, setActiveTab] = useState<TabType>('feed');
  
  const selectedFriendProfile = useSocialStore((state) => state.selectedFriendProfile);
  const userPosts = useSocialStore((state) => state.userPosts);
  const loadFriendProfile = useSocialStore((state) => state.loadFriendProfile);
  const reactToPost = useSocialStore((state) => state.reactToPost);

  useEffect(() => {
    loadFriendProfile(userId);
  }, [userId, loadFriendProfile]);

  const filteredPosts = useMemo(() => {
    return userPosts.filter((post) => {
      switch (activeTab) {
        case 'workouts':
          return post.type === 'workoutShare';
        case 'progress':
          return post.type === 'progressPhoto';
        default:
          return true;
      }
    });
  }, [userPosts, activeTab]);

  const handleReaction = useCallback((postId: string, reactionType: string) => {
    reactToPost(postId, reactionType);
  }, [reactToPost]);

  const renderPost = useCallback(({ item }: { item: SocialPost }) => (
    <PostCard
      post={item}
      onReaction={(reactionType) => handleReaction(item.id, reactionType)}
    />
  ), [handleReaction]);

  const keyExtractor = useCallback((item: SocialPost) => item.id, []);

  const emptyComponent = useMemo(() => (
    <EmptyState
      icon="📝"
      title="No posts yet"
      message={`${selectedFriendProfile?.displayName || 'User'} hasn't shared anything yet.`}
    />
  ), [selectedFriendProfile?.displayName]);

  if (!selectedFriendProfile) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="👤"
          title="User not found"
          message="This user profile could not be loaded."
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <ProfileHeader user={selectedFriendProfile} />
      <ProfileStatsRow user={selectedFriendProfile} />
      <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />
      
      <FlatList
        data={filteredPosts}
        renderItem={renderPost}
        keyExtractor={keyExtractor}
        scrollEnabled={false}
        contentContainerStyle={styles.postsContent}
        ListEmptyComponent={emptyComponent}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        initialNumToRender={10}
        windowSize={10}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  postsContent: {
    padding: 16,
  },
});

