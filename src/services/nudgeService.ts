import { NudgeAlert, NudgeType } from '@/types';
import * as Notifications from 'expo-notifications';

// TODO: Replace with actual API base URL
const API_BASE_URL = 'https://api.aifitplanner.com'; // TODO: Set via EXPO_PUBLIC_API_URL

interface NudgableEvent {
  friendId: string;
  friendName: string;
  missedDate: string;
  planDayName?: string;
  planDayId?: string;
}

class NudgeService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    try {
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
    if (endpoint.includes('/nudges/user/')) {
      return [] as T;
    }
    if (endpoint.includes('/nudges/nudgable')) {
      return [] as T;
    }
    return {} as T;
  }

  /**
   * Detects which friends have missed sessions and can be nudged
   */
  async getNudgableEventsForFriends(
    friendIdList: string[],
    dateRange: { start: string; end: string }
  ): Promise<NudgableEvent[]> {
    // TODO: Implement real API call that checks friend workout logs
    // For now, this is a stub that would need backend support
    return this.request<NudgableEvent[]>(
      `/api/nudges/nudgable?friends=${friendIdList.join(',')}&start=${dateRange.start}&end=${dateRange.end}`
    );
  }

  /**
   * Sends a nudge to a friend
   */
  async sendNudge(params: {
    fromUserId: string;
    toUserId: string;
    relatedPlanDayId?: string;
    relatedDate: string;
    nudgeType: NudgeType;
    messageShort: string;
  }): Promise<NudgeAlert> {
    const nudge = await this.request<NudgeAlert>('/api/nudges', {
      method: 'POST',
      body: JSON.stringify(params),
    });

    // Send push notification
    await this.sendPushNotificationForNudge(nudge, params.toUserId);

    return nudge;
  }

  /**
   * Gets all nudges for the current user
   */
  async getNudgesForUser(userId: string): Promise<NudgeAlert[]> {
    // TODO: Implement real API call
    return this.request<NudgeAlert[]>(`/api/nudges/user/${userId}`);
  }

  /**
   * Marks a nudge as seen
   */
  async markNudgeSeen(nudgeId: string): Promise<void> {
    // TODO: Implement real API call
    return this.request<void>(`/api/nudges/${nudgeId}/seen`, {
      method: 'PATCH',
    });
  }

  /**
   * Sends a push notification for a nudge
   */
  private async sendPushNotificationForNudge(
    nudge: NudgeAlert,
    toUserId: string
  ): Promise<void> {
    try {
      // TODO: Get push token for user from backend
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'You got a nudge!',
          body: nudge.messageShort,
          data: { nudgeId: nudge.id, type: 'nudge' },
        },
        trigger: null, // Send immediately
      });
    } catch (error) {
      console.error('Error sending push notification:', error);
    }
  }

  /**
   * Quick preset nudge messages
   */
  getQuickNudgeMessages(): Array<{ type: NudgeType; message: string }> {
    return [
      { type: 'hype', message: 'You got this' },
      { type: 'toughLove', message: 'Do not skip legs' },
      { type: 'gentle', message: 'Just one hour, go now' },
      { type: 'reminder', message: 'Future you will thank you' },
    ];
  }

  /**
   * Detects missed sessions from workout store
   * This is a local check that can be used before calling the API
   */
  detectMissedSessionsLocally(
    friendId: string,
    dateRange: { start: string; end: string }
  ): NudgableEvent[] {
    // This would need access to friend's workout data
    // For now, this is a placeholder that would be implemented
    // when friend workout data is available
    return [];
  }
}

export const nudgeService = new NudgeService();

