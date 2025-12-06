import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  SocialUserSummary,
  FriendRequest,
  SocialPost,
  Friendship,
} from '@/types';
import { socialService } from '@/services/socialService';

interface SocialState {
  currentUserProfile: SocialUserSummary | null;
  friends: SocialUserSummary[];
  incomingRequests: FriendRequest[];
  outgoingRequests: FriendRequest[];
  feedPosts: SocialPost[];
  userPosts: SocialPost[];
  selectedFriendProfile: SocialUserSummary | null;
  isLoadingFeed: boolean;
  hasMoreFeed: boolean;
  feedCursor: string | null;

  // Actions
  loadFeed: (initial?: boolean) => Promise<void>;
  refreshFeed: () => Promise<void>;
  sendFriendRequest: (userId: string) => Promise<void>;
  acceptFriendRequest: (requestId: string) => Promise<void>;
  declineFriendRequest: (requestId: string) => Promise<void>;
  cancelOutgoingRequest: (requestId: string) => Promise<void>;
  removeFriend: (userId: string) => Promise<void>;
  createPost: (payload: {
    type: string;
    caption: string;
    mediaUrls?: string[];
    relatedWorkoutSessionId?: string;
    visibility: string;
  }) => Promise<void>;
  reactToPost: (postId: string, reactionType: string) => Promise<void>;
  loadFriendProfile: (userId: string) => Promise<void>;
  loadUserPosts: (userId: string) => Promise<void>;
  loadFriends: () => Promise<void>;
  loadFriendRequests: () => Promise<void>;
  setCurrentUserProfile: (profile: SocialUserSummary) => void;
}

export const useSocialStore = create<SocialState>((set: (partial: Partial<SocialState> | ((state: SocialState) => Partial<SocialState>)) => void, get: () => SocialState) => ({
  currentUserProfile: null,
  friends: [],
  incomingRequests: [],
  outgoingRequests: [],
  feedPosts: [],
  userPosts: [],
  selectedFriendProfile: null,
  isLoadingFeed: false,
  hasMoreFeed: true,
  feedCursor: null,

  loadFeed: async (initial = false) => {
    const state = get();
    if (state.isLoadingFeed) return;

    set({ isLoadingFeed: true });
    try {
      const cursor = initial ? null : state.feedCursor;
      const response = await socialService.getFeed(cursor);
      
      set((prev: SocialState) => ({
        feedPosts: initial
          ? response.posts
          : [...prev.feedPosts, ...response.posts],
        feedCursor: response.nextCursor || null,
        hasMoreFeed: !!response.nextCursor,
      }));
    } catch (error) {
      console.error('Error loading feed:', error);
    } finally {
      set({ isLoadingFeed: false });
    }
  },

  refreshFeed: async () => {
    await get().loadFeed(true);
  },

  sendFriendRequest: async (userId: string) => {
    try {
      await socialService.sendFriendRequest(userId);
      await get().loadFriendRequests();
    } catch (error) {
      console.error('Error sending friend request:', error);
      throw error;
    }
  },

  acceptFriendRequest: async (requestId: string) => {
    try {
      await socialService.respondToFriendRequest(requestId, true);
      await get().loadFriendRequests();
      await get().loadFriends();
    } catch (error) {
      console.error('Error accepting friend request:', error);
      throw error;
    }
  },

  declineFriendRequest: async (requestId: string) => {
    try {
      await socialService.respondToFriendRequest(requestId, false);
      await get().loadFriendRequests();
    } catch (error) {
      console.error('Error declining friend request:', error);
      throw error;
    }
  },

  cancelOutgoingRequest: async (requestId: string) => {
    try {
      // TODO: Implement cancel request endpoint
      set((state: SocialState) => ({
        outgoingRequests: state.outgoingRequests.filter((r: FriendRequest) => r.id !== requestId),
      }));
    } catch (error) {
      console.error('Error canceling friend request:', error);
      throw error;
    }
  },

  removeFriend: async (userId: string) => {
    try {
      await socialService.removeFriend(userId);
      await get().loadFriends();
    } catch (error) {
      console.error('Error removing friend:', error);
      throw error;
    }
  },

  createPost: async (payload: {
    type: string;
    caption: string;
    mediaUrls?: string[];
    relatedWorkoutSessionId?: string;
    visibility: string;
  }) => {
    try {
      const post = await socialService.createPost(payload);
      set((state: SocialState) => ({
        feedPosts: [post, ...state.feedPosts],
      }));
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  },

  reactToPost: async (postId: string, reactionType: string) => {
    try {
      await socialService.reactToPost(postId, reactionType);
      // Optimistically update the post
      set((state: SocialState) => ({
        feedPosts: state.feedPosts.map((post: SocialPost) => {
          if (post.id === postId) {
            const currentReaction = post.userReaction;
            const newReactionSummary = { ...post.reactionSummary };
            
            // Remove old reaction
            if (currentReaction) {
              newReactionSummary[currentReaction] = Math.max(0, (newReactionSummary[currentReaction] || 0) - 1);
            }
            
            // Add new reaction
            if (currentReaction !== reactionType) {
              newReactionSummary[reactionType as keyof typeof newReactionSummary] =
                (newReactionSummary[reactionType as keyof typeof newReactionSummary] || 0) + 1;
            }
            
            return {
              ...post,
              userReaction: currentReaction === reactionType ? undefined : (reactionType as any),
              reactionSummary: newReactionSummary,
            };
          }
          return post;
        }),
      }));
    } catch (error) {
      console.error('Error reacting to post:', error);
      throw error;
    }
  },

  loadFriendProfile: async (userId: string) => {
    try {
      // TODO: Implement get user profile endpoint
      const friend = get().friends.find((f: SocialUserSummary) => f.id === userId);
      if (friend) {
        set({ selectedFriendProfile: friend });
        await get().loadUserPosts(userId);
      }
    } catch (error) {
      console.error('Error loading friend profile:', error);
    }
  },

  loadUserPosts: async (userId: string) => {
    try {
      const posts = await socialService.getUserPosts(userId);
      set({ userPosts: posts });
    } catch (error) {
      console.error('Error loading user posts:', error);
    }
  },

  loadFriends: async () => {
    try {
      const friends = await socialService.getFriends();
      set({ friends });
    } catch (error) {
      console.error('Error loading friends:', error);
    }
  },

  loadFriendRequests: async () => {
    try {
      // TODO: Implement get friend requests endpoint
      // For now, using mock data structure
      const requests = await socialService.getFriendRequests();
      set({
        incomingRequests: requests.filter((r: FriendRequest) => r.status === 'pending' && r.toUserId === 'current-user'),
        outgoingRequests: requests.filter((r: FriendRequest) => r.status === 'pending' && r.fromUserId === 'current-user'),
      });
    } catch (error) {
      console.error('Error loading friend requests:', error);
    }
  },

  setCurrentUserProfile: (profile: SocialUserSummary) => {
    set({ currentUserProfile: profile });
  },
}));

