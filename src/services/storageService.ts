import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_PROFILE: '@aifit:user_profile',
  CURRENT_PLAN: '@aifit:current_plan',
  WORKOUT_HISTORY: '@aifit:workout_history',
  SETTINGS: '@aifit:settings',
  ONBOARDING_COMPLETE: '@aifit:onboarding_complete',
  AUTH_TOKEN: '@aifit:auth_token',
  TEMPORARY_ONBOARDING_DATA: '@aifit:temp_onboarding_data',
  FIRST_LOGIN_PROMPT_SEEN: '@aifit:first_login_prompt_seen',
};

export const storageService = {
  async saveUserProfile(profile: any): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
    } catch (error) {
      console.error('Error saving user profile:', error);
      throw error;
    }
  },

  async getUserProfile(): Promise<any | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading user profile:', error);
      return null;
    }
  },

  async saveCurrentPlan(plan: any): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_PLAN, JSON.stringify(plan));
    } catch (error) {
      console.error('Error saving plan:', error);
      throw error;
    }
  },

  async getCurrentPlan(): Promise<any | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_PLAN);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading plan:', error);
      return null;
    }
  },

  async saveWorkoutHistory(history: any[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.WORKOUT_HISTORY, JSON.stringify(history));
    } catch (error) {
      console.error('Error saving workout history:', error);
      throw error;
    }
  },

  async getWorkoutHistory(): Promise<any[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.WORKOUT_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading workout history:', error);
      return [];
    }
  },

  async saveSettings(settings: any): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (error) {
      console.error('Error saving settings:', error);
      throw error;
    }
  },

  async getSettings(): Promise<any | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading settings:', error);
      return null;
    }
  },

  async setOnboardingComplete(complete: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, JSON.stringify(complete));
    } catch (error) {
      console.error('Error saving onboarding status:', error);
      throw error;
    }
  },

  async isOnboardingComplete(): Promise<boolean> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
      return data ? JSON.parse(data) : false;
    } catch (error) {
      console.error('Error loading onboarding status:', error);
      return false;
    }
  },

  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
    } catch (error) {
      console.error('Error clearing storage:', error);
      throw error;
    }
  },

  async saveAuthToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    } catch (error) {
      console.error('Error saving auth token:', error);
      throw error;
    }
  },

  async getAuthToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    } catch (error) {
      console.error('Error loading auth token:', error);
      return null;
    }
  },

  async removeAuthToken(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    } catch (error) {
      console.error('Error removing auth token:', error);
      throw error;
    }
  },

  async saveTemporaryOnboardingData(data: any): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TEMPORARY_ONBOARDING_DATA, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving temporary onboarding data:', error);
      throw error;
    }
  },

  async getTemporaryOnboardingData(): Promise<any | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.TEMPORARY_ONBOARDING_DATA);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading temporary onboarding data:', error);
      return null;
    }
  },

  async clearTemporaryOnboardingData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.TEMPORARY_ONBOARDING_DATA);
    } catch (error) {
      console.error('Error clearing temporary onboarding data:', error);
      throw error;
    }
  },

  async setFirstLoginPromptSeen(seen: boolean): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.FIRST_LOGIN_PROMPT_SEEN, JSON.stringify(seen));
    } catch (error) {
      console.error('Error saving first login prompt status:', error);
      throw error;
    }
  },

  async hasSeenFirstLoginPrompt(): Promise<boolean> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.FIRST_LOGIN_PROMPT_SEEN);
      return data ? JSON.parse(data) : false;
    } catch (error) {
      console.error('Error loading first login prompt status:', error);
      return false;
    }
  },
};

