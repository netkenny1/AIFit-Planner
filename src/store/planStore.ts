import { create } from 'zustand';
import { Plan } from '../types/plan';
import { storageService } from '../services/storageService';

interface PlanState {
  currentPlan: Plan | null;
  isLoading: boolean;
  setPlan: (plan: Plan) => Promise<void>;
  updatePlan: (updates: Partial<Plan>) => Promise<void>;
  loadPlan: () => Promise<void>;
  clearPlan: () => Promise<void>;
}

export const usePlanStore = create<PlanState>((set: (partial: Partial<PlanState> | ((state: PlanState) => Partial<PlanState>)) => void, get: () => PlanState) => ({
  currentPlan: null,
  isLoading: true,

  setPlan: async (plan: Plan) => {
    set({ currentPlan: plan });
    await storageService.saveCurrentPlan(plan);
  },

  updatePlan: async (updates: Partial<Plan>) => {
    const current = get().currentPlan;
    if (!current) return;

    const updated: Plan = {
      ...current,
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    set({ currentPlan: updated });
    await storageService.saveCurrentPlan(updated);
  },

  loadPlan: async () => {
    set({ isLoading: true });
    try {
      const saved = await storageService.getCurrentPlan();
      set({ currentPlan: saved, isLoading: false });
    } catch (error) {
      console.error('Error loading plan:', error);
      set({ currentPlan: null, isLoading: false });
    }
  },

  clearPlan: async () => {
    set({ currentPlan: null });
    // Optionally clear from storage
  },
}));

