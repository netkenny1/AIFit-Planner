import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppNotification } from '@/types';

interface NotificationState {
  appNotifications: AppNotification[];
  unreadCount: number;
  isLoading: boolean;

  // Actions
  loadNotifications: () => Promise<void>;
  markNotificationRead: (notificationId: string) => void;
  clearAllNotifications: () => void;
  addNotification: (notification: AppNotification) => void;
  getUnreadCount: () => number;
}

export const useNotificationStore = create<NotificationState>((set: (partial: Partial<NotificationState> | ((state: NotificationState) => Partial<NotificationState>)) => void, get: () => NotificationState) => ({
  appNotifications: [],
  unreadCount: 0,
  isLoading: false,

  loadNotifications: async () => {
    set({ isLoading: true });
    try {
      const stored = await AsyncStorage.getItem('app_notifications');
      const notifications: AppNotification[] = stored ? JSON.parse(stored) : [];
      
      set({
        appNotifications: notifications,
        unreadCount: notifications.filter((n) => !n.isRead).length,
      });
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  markNotificationRead: (notificationId: string) => {
    set((state: NotificationState) => {
      const updated = state.appNotifications.map((n: AppNotification) =>
        n.id === notificationId ? { ...n, isRead: true } : n
      );
      return {
        appNotifications: updated,
        unreadCount: updated.filter((n: AppNotification) => !n.isRead).length,
      };
    });
    
    // Persist to storage
    AsyncStorage.setItem(
      'app_notifications',
      JSON.stringify(get().appNotifications)
    );
  },

  clearAllNotifications: () => {
    set({
      appNotifications: [],
      unreadCount: 0,
    });
    AsyncStorage.removeItem('app_notifications');
  },

  addNotification: (notification: AppNotification) => {
    set((state: NotificationState) => {
      const updated = [notification, ...state.appNotifications];
      return {
        appNotifications: updated,
        unreadCount: updated.filter((n: AppNotification) => !n.isRead).length,
      };
    });
    
    // Persist to storage
    AsyncStorage.setItem(
      'app_notifications',
      JSON.stringify(get().appNotifications)
    );
  },

  getUnreadCount: () => {
    return get().appNotifications.filter((n: AppNotification) => !n.isRead).length;
  },
}));

