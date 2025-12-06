import React, { useEffect, useCallback, useMemo } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useSocialStore } from '@/store/socialStore';
import { PostCard } from '@/components/Social/PostCard';
import { EmptyState } from '@/components/Social/EmptyState';
import { SocialPost } from '@/types';

export const SocialFeedScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const feedPosts = useSocialStore((state) => state.feedPosts);
  const isLoadingFeed = useSocialStore((state) => state.isLoadingFeed);
  const hasMoreFeed = useSocialStore((state) => state.hasMoreFeed);
  const loadFeed = useSocialStore((state) => state.loadFeed);
  const refreshFeed = useSocialStore((state) => state.refreshFeed);
  const reactToPost = useSocialStore((state) => state.reactToPost);

  useEffect(() => {
    loadFeed(true);
  }, [loadFeed]);

  const handleReaction = useCallback((postId: string, reactionType: string) => {
    reactToPost(postId, reactionType);
  }, [reactToPost]);

  const handleLoadMore = useCallback(() => {
    if (hasMoreFeed && !isLoadingFeed) {
      loadFeed(false);
    }
  }, [hasMoreFeed, isLoadingFeed, loadFeed]);

  const renderPost = useCallback(({ item }: { item: SocialPost }) => (
    <PostCard
      post={item}
      onReaction={(reactionType) => handleReaction(item.id, reactionType)}
    />
  ), [handleReaction]);

  const keyExtractor = useCallback((item: SocialPost) => item.id, []);

  const emptyComponent = useMemo(() => (
    <EmptyState
      icon=""
      title="No posts yet"
      message="Start following friends to see their workouts and progress updates!"
    />
  ), []);

  if (feedPosts.length === 0 && !isLoadingFeed) {
    return (
      <View style={styles.container}>
        {emptyComponent}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={feedPosts}
        renderItem={renderPost}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoadingFeed}
            onRefresh={refreshFeed}
            tintColor="#00FFC3"
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        initialNumToRender={10}
        windowSize={10}
        getItemLayout={(data, index) => ({
          length: 300, // Approximate item height
          offset: 300 * index,
          index,
        })}
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('PostComposer')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  listContent: {
    padding: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#00FFC3',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#00FFC3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  fabText: {
    color: '#000000',
    fontSize: 28,
    fontWeight: '300',
  },
});

