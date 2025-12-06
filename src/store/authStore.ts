import { create } from 'zustand';
import { storageService } from '../services/storageService';
import { UserProfile } from '../types/user';

export interface OnboardingData {
  goals?: {
    primary?: string;
    secondary?: string[];
  };
  experienceLevel?: string;
  trainingLocation?: string;
  trainingFrequency?: number;
  gymName?: string;
  gymCity?: string;
  injuries?: string[];
  constraints?: string;
  bodyAnalysisImages?: string[];
  profileImage?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: {
    id: string;
    email: string;
    username: string;
  } | null;
  temporaryOnboardingData: OnboardingData | null;
  hasCompletedOnboarding: boolean;
  hasSeenFirstLoginPrompt: boolean;
  
  // Actions
  setTemporaryOnboardingData: (data: OnboardingData) => void;
  signup: (email: string, username: string, password: string) => Promise<void>;
  login: (emailOrUsername: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setOnboardingComplete: (complete: boolean) => Promise<void>;
  setFirstLoginPromptSeen: (seen: boolean) => Promise<void>;
  loadAuthState: () => Promise<void>;
  clearTemporaryOnboardingData: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: false,
  isLoading: true,
  user: null,
  temporaryOnboardingData: null,
  hasCompletedOnboarding: false,
  hasSeenFirstLoginPrompt: false,

  setTemporaryOnboardingData: (data: OnboardingData) => {
    set({ temporaryOnboardingData: data });
  },

  signup: async (email: string, username: string, password: string) => {
    try {
      // Mock signup - in real app, this would call an API
      const userId = `user_${Date.now()}`;
      const user = { id: userId, email, username };
      
      // Save auth token (mock)
      await storageService.saveAuthToken(`mock_token_${userId}`);
      
      // Get temporary onboarding data
      const onboardingData = get().temporaryOnboardingData;
      
      // Create user profile with onboarding data
      const goalMap: Record<string, 'aesthetic' | 'strength' | 'hybrid'> = {
        'Build Muscle': 'aesthetic',
        'Lose Weight': 'aesthetic',
        'Get Stronger': 'strength',
        'Improve Endurance': 'hybrid',
        'General Fitness': 'hybrid',
      };
      
      const experienceMap: Record<string, 'beginner' | 'intermediate' | 'advanced'> = {
        'Beginner': 'beginner',
        'Intermediate': 'intermediate',
        'Advanced': 'advanced',
      };
      
      const locationMap: Record<string, 'gym' | 'home' | 'both'> = {
        'Gym': 'gym',
        'Home': 'home',
        'Both': 'both',
      };
      
      const profile: UserProfile = {
        id: userId,
        email,
        username,
        goal: goalMap[onboardingData?.goals?.primary || ''] || 'hybrid',
        secondaryGoals: onboardingData?.goals?.secondary,
        experienceLevel: experienceMap[onboardingData?.experienceLevel || ''] || 'beginner',
        trainingLocation: locationMap[onboardingData?.trainingLocation || ''] || 'gym',
        trainingDaysPerWeek: onboardingData?.trainingFrequency || 3,
        gymName: onboardingData?.gymName,
        gymCity: onboardingData?.gymCity,
        injuries: onboardingData?.injuries,
        constraints: onboardingData?.constraints,
        hasCompletedOnboarding: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      // Save profile
      await storageService.saveUserProfile(profile);
      
      // Mark onboarding as complete
      await storageService.setOnboardingComplete(true);
      
      set({
        isAuthenticated: true,
        user,
        hasCompletedOnboarding: true,
        temporaryOnboardingData: null,
      });
    } catch (error) {
      console.error('Error during signup:', error);
      throw error;
    }
  },

  login: async (emailOrUsername: string, password: string) => {
    try {
      if (!emailOrUsername || !password) {
        throw new Error('Email/username and password are required');
      }

      // Mock login - in real app, this would call an API
      const profile = await storageService.getUserProfile();
      
      if (!profile) {
        throw new Error('No account found. Please sign up.');
      }

      // Check if email or username matches
      const emailMatch = profile.email?.toLowerCase() === emailOrUsername.toLowerCase();
      const usernameMatch = profile.username?.toLowerCase() === emailOrUsername.toLowerCase();
      
      if (!emailMatch && !usernameMatch) {
        throw new Error('Invalid email or username');
      }
      
      // In real app, verify password with backend
      // For mock, we'll just check if profile exists and credentials match
      const user = {
        id: profile.id,
        email: profile.email || emailOrUsername,
        username: profile.username || emailOrUsername,
      };
      
      // Save auth token (mock)
      await storageService.saveAuthToken(`mock_token_${user.id}`);
      
      // Load first login prompt status
      const hasSeenPrompt = await storageService.hasSeenFirstLoginPrompt();
      
      set({
        isAuthenticated: true,
        user,
        hasCompletedOnboarding: profile.hasCompletedOnboarding || false,
        hasSeenFirstLoginPrompt: hasSeenPrompt,
      });
    } catch (error: any) {
      console.error('Error during login:', error);
      throw error instanceof Error ? error : new Error('Login failed. Please try again.');
    }
  },

  logout: async () => {
    try {
      await storageService.removeAuthToken();
      set({
        isAuthenticated: false,
        user: null,
        hasCompletedOnboarding: false,
      });
    } catch (error) {
      console.error('Error during logout:', error);
      throw error;
    }
  },

  setOnboardingComplete: async (complete: boolean) => {
    await storageService.setOnboardingComplete(complete);
    set({ hasCompletedOnboarding: complete });
  },

  setFirstLoginPromptSeen: async (seen: boolean) => {
    await storageService.setFirstLoginPromptSeen(seen);
    set({ hasSeenFirstLoginPrompt: seen });
  },

  loadAuthState: async () => {
    set({ isLoading: true });
    try {
      const token = await storageService.getAuthToken();
      const onboardingComplete = await storageService.isOnboardingComplete();
      const firstLoginPromptSeen = await storageService.hasSeenFirstLoginPrompt();
      const profile = await storageService.getUserProfile();
      
      if (token && profile) {
        set({
          isAuthenticated: true,
          user: {
            id: profile.id,
            email: profile.email || '',
            username: profile.username || '',
          },
          hasCompletedOnboarding: onboardingComplete,
          hasSeenFirstLoginPrompt: firstLoginPromptSeen,
          isLoading: false,
        });
      } else {
        set({
          isAuthenticated: false,
          user: null,
          hasCompletedOnboarding: onboardingComplete,
          hasSeenFirstLoginPrompt: firstLoginPromptSeen,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error('Error loading auth state:', error);
      set({ isLoading: false });
    }
  },

  clearTemporaryOnboardingData: () => {
    set({ temporaryOnboardingData: null });
  },
}));

