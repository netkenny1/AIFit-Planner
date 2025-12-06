import { create } from 'zustand';
import { UserProfile, GoalType, ExperienceLevel, TrainingLocation } from '../types/user';
import { storageService } from '../services/storageService';
import { useAuthStore } from './authStore';

interface UserState {
  profile: UserProfile | null;
  isLoading: boolean;
  setProfile: (profile: UserProfile) => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  loadProfile: () => Promise<void>;
  clearProfile: () => Promise<void>;
}

const defaultProfile: UserProfile = {
  id: `user_${Date.now()}`,
  goal: 'hybrid',
  experienceLevel: 'beginner',
  trainingLocation: 'gym',
  trainingDaysPerWeek: 3,
  hasCompletedOnboarding: false,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export const useUserStore = create<UserState>((set: (partial: Partial<UserState> | ((state: UserState) => Partial<UserState>)) => void, get: () => UserState) => ({
  profile: null,
  isLoading: true,

  setProfile: async (profile: UserProfile) => {
    set({ profile });
    await storageService.saveUserProfile(profile);
  },

  updateProfile: async (updates: Partial<UserProfile>) => {
    const current = get().profile;
    if (!current) return;

    const updated: UserProfile = {
      ...current,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    set({ profile: updated });
    await storageService.saveUserProfile(updated);
  },

  loadProfile: async () => {
    set({ isLoading: true });
    try {
      const saved = await storageService.getUserProfile();
      if (saved) {
        set({ profile: saved, isLoading: false });
      } else {
        set({ profile: defaultProfile, isLoading: false });
      }
    } catch (error) {
      console.error('Error loading profile:', error);
      set({ profile: defaultProfile, isLoading: false });
    }
  },

  clearProfile: async () => {
    set({ profile: null });
    await storageService.saveUserProfile(defaultProfile);
  },
}));

