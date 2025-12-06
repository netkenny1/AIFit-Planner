import { create } from 'zustand';
import { storageService } from '../services/storageService';

interface Settings {
  notificationsEnabled: boolean;
  reminderTime: { hour: number; minute: number };
  usePhotosForAnalysis: boolean;
  theme: 'dark' | 'light';
}

interface SettingsState {
  settings: Settings;
  isLoading: boolean;
  updateSettings: (updates: Partial<Settings>) => Promise<void>;
  loadSettings: () => Promise<void>;
}

const defaultSettings: Settings = {
  notificationsEnabled: true,
  reminderTime: { hour: 8, minute: 0 },
  usePhotosForAnalysis: true,
  theme: 'dark',
};

export const useSettingsStore = create<SettingsState>((set: (partial: Partial<SettingsState> | ((state: SettingsState) => Partial<SettingsState>)) => void, get: () => SettingsState) => ({
  settings: defaultSettings,
  isLoading: true,

  updateSettings: async (updates: Partial<Settings>) => {
    const current = get().settings;
    const updated = { ...current, ...updates };
    set({ settings: updated });
    await storageService.saveSettings(updated);
  },

  loadSettings: async () => {
    set({ isLoading: true });
    try {
      const saved = await storageService.getSettings();
      set({ settings: saved || defaultSettings, isLoading: false });
    } catch (error) {
      console.error('Error loading settings:', error);
      set({ settings: defaultSettings, isLoading: false });
    }
  },
}));

