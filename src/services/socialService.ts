import {
  SocialPost,
  SocialUserSummary,
  FriendRequest,
} from '@/types';

// TODO: Replace with actual API base URL from environment variables
// For Expo, use Constants.expoConfig.extra.apiUrl or environment variables
const API_BASE_URL = 'https://api.aifitplanner.com'; // TODO: Set via EXPO_PUBLIC_API_URL

interface FeedResponse {
  posts: SocialPost[];
  nextCursor: string | null;
}

class SocialService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    try {
      // TODO: Add authentication token to headers
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          // Authorization: `Bearer ${token}`,
          ...options.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      return response.json();
    } catch (error) {
      // Return empty/mock data if API is not available (for development)
      console.warn(`API call failed for ${endpoint}, using mock data:`, error);
      return this.getMockResponse<T>(endpoint);
    }
  }

  private getMockResponse<T>(endpoint: string): T {
    // Return appropriate mock data based on endpoint
    if (endpoint.includes('/feed')) {
      return { posts: [], nextCursor: null } as T;
    }
    if (endpoint.includes('/posts')) {
      return [] as T;
    }
    if (endpoint.includes('/friends')) {
      return [] as T;
    }
    if (endpoint.includes('/friend-requests')) {
      return [] as T;
    }
    return {} as T;
  }

  async getFeed(cursor?: string | null): Promise<FeedResponse> {
    // TODO: Implement real API call
    // For now, return mock data structure
    const params = cursor ? `?cursor=${cursor}` : '';
    return this.request<FeedResponse>(`/api/social/feed${params}`);
  }

  async getUserPosts(userId: string): Promise<SocialPost[]> {
    // TODO: Implement real API call
    return this.request<SocialPost[]>(`/api/social/users/${userId}/posts`);
  }

  async createPost(payload: {
    type: string;
    caption: string;
    mediaUrls?: string[];
    relatedWorkoutSessionId?: string;
    visibility: string;
  }): Promise<SocialPost> {
    // TODO: Implement real API call with multipart/form-data for images
    return this.request<SocialPost>('/api/social/posts', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async reactToPost(postId: string, reactionType: string): Promise<void> {
    // TODO: Implement real API call
    return this.request<void>(`/api/social/posts/${postId}/reactions`, {
      method: 'POST',
      body: JSON.stringify({ reactionType }),
    });
  }

  async getFriends(): Promise<SocialUserSummary[]> {
    // TODO: Implement real API call
    return this.request<SocialUserSummary[]>('/api/social/friends');
  }

  async searchUsers(query: string): Promise<SocialUserSummary[]> {
    // TODO: Implement real API call
    return this.request<SocialUserSummary[]>(
      `/api/social/users/search?q=${encodeURIComponent(query)}`
    );
  }

  async sendFriendRequest(userId: string): Promise<FriendRequest> {
    // TODO: Implement real API call
    return this.request<FriendRequest>('/api/social/friend-requests', {
      method: 'POST',
      body: JSON.stringify({ toUserId: userId }),
    });
  }

  async respondToFriendRequest(
    requestId: string,
    accept: boolean
  ): Promise<void> {
    // TODO: Implement real API call
    return this.request<void>(
      `/api/social/friend-requests/${requestId}/respond`,
      {
        method: 'POST',
        body: JSON.stringify({ accept }),
      }
    );
  }

  async removeFriend(userId: string): Promise<void> {
    // TODO: Implement real API call
    return this.request<void>(`/api/social/friends/${userId}`, {
      method: 'DELETE',
    });
  }

  async getFriendRequests(): Promise<FriendRequest[]> {
    // TODO: Implement real API call
    return this.request<FriendRequest[]>('/api/social/friend-requests');
  }
}

export const socialService = new SocialService();

