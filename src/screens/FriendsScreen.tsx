import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useSocialStore } from '@/store/socialStore';
import { FriendAvatarRow } from '@/components/Social/FriendAvatarRow';
import { FriendRequestRow } from '@/components/Social/FriendRequestRow';
import { EmptyState } from '@/components/Social/EmptyState';
import { SocialUserSummary, FriendRequest } from '@/types';
import { socialService } from '@/services/socialService';

type TabType = 'friends' | 'requests' | 'discover';

export const FriendsScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('friends');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SocialUserSummary[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const {
    friends,
    incomingRequests,
    outgoingRequests,
    loadFriends,
    loadFriendRequests,
    acceptFriendRequest,
    declineFriendRequest,
    sendFriendRequest,
  } = useSocialStore();

  useEffect(() => {
    loadFriends();
    loadFriendRequests();
  }, []);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length > 2) {
      setIsSearching(true);
      try {
        const results = await socialService.searchUsers(query);
        setSearchResults(results);
      } catch (error) {
        console.error('Error searching users:', error);
      } finally {
        setIsSearching(false);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleAcceptRequest = async (requestId: string) => {
    await acceptFriendRequest(requestId);
  };

  const handleDeclineRequest = async (requestId: string) => {
    await declineFriendRequest(requestId);
  };

  const handleAddFriend = async (userId: string) => {
    try {
      await sendFriendRequest(userId);
      // Remove from search results
      setSearchResults((prev) => prev.filter((u) => u.id !== userId));
    } catch (error) {
      console.error('Error sending friend request:', error);
    }
  };

  const renderFriend = ({ item }: { item: SocialUserSummary }) => (
    <FriendAvatarRow user={item} />
  );

  const renderRequest = ({ item }: { item: FriendRequest }) => (
    <FriendRequestRow
      request={item}
      onAccept={() => handleAcceptRequest(item.id)}
      onDecline={() => handleDeclineRequest(item.id)}
    />
  );

  const renderSearchResult = ({ item }: { item: SocialUserSummary }) => (
    <FriendAvatarRow
      user={item}
      rightAction={
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => handleAddFriend(item.id)}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      }
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'friends' && styles.tabActive]}
          onPress={() => setActiveTab('friends')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'friends' && styles.tabTextActive,
            ]}
          >
            Friends ({friends.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'requests' && styles.tabActive]}
          onPress={() => setActiveTab('requests')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'requests' && styles.tabTextActive,
            ]}
          >
            Requests ({incomingRequests.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'discover' && styles.tabActive]}
          onPress={() => setActiveTab('discover')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'discover' && styles.tabTextActive,
            ]}
          >
            Discover
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'discover' && (
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search users..."
            placeholderTextColor="#666666"
            value={searchQuery}
            onChangeText={handleSearch}
            autoCapitalize="none"
          />
        </View>
      )}

      {activeTab === 'friends' && (
        <FlatList
          data={friends}
          renderItem={renderFriend}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon="👥"
              title="No friends yet"
              message="Start following people to build your fitness community!"
            />
          }
        />
      )}

      {activeTab === 'requests' && (
        <FlatList
          data={incomingRequests}
          renderItem={renderRequest}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon="📬"
              title="No requests"
              message="You don't have any pending friend requests."
            />
          }
        />
      )}

      {activeTab === 'discover' && (
        <FlatList
          data={searchResults}
          renderItem={renderSearchResult}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon="🔍"
              title="Search for users"
              message="Type a username to find friends to connect with."
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#101010',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#00FFC3',
  },
  tabText: {
    color: '#888888',
    fontSize: 14,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#00FFC3',
    fontWeight: '600',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#101010',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  searchInput: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 12,
    color: '#ffffff',
    fontSize: 15,
  },
  listContent: {
    padding: 16,
  },
  addButton: {
    backgroundColor: '#00FFC3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
  },
});

