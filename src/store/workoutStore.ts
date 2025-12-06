import { create } from 'zustand';
import { WorkoutSession, ExerciseLogEntry } from '../types/workout';
import { WorkoutDay } from '../types';
import { storageService } from '../services/storageService';

interface WorkoutState {
  sessions: WorkoutSession[];
  exerciseHistory: Record<string, ExerciseLogEntry[]>;
  workoutDays: WorkoutDay[];
  currentPlan: any | null;
  isLoading: boolean;
  addSession: (session: WorkoutSession) => Promise<void>;
  updateSession: (sessionId: string, updates: Partial<WorkoutSession>) => Promise<void>;
  getSessionByDate: (date: string) => WorkoutSession | null;
  getExerciseHistory: (exerciseId: string) => ExerciseLogEntry[];
  getSessionStatusForDate: (date: string) => 'notPlanned' | 'planned' | 'completed' | 'missed';
  markSessionAsCompleted: (dayId: string, date: string) => Promise<void>;
  setWorkoutDays: (days: WorkoutDay[]) => void;
  setCurrentPlan: (plan: any) => void;
  loadHistory: () => Promise<void>;
  clearHistory: () => Promise<void>;
}

export const useWorkoutStore = create<WorkoutState>((set: (partial: Partial<WorkoutState> | ((state: WorkoutState) => Partial<WorkoutState>)) => void, get: () => WorkoutState) => ({
  sessions: [],
  exerciseHistory: {},
  workoutDays: [],
  currentPlan: null,
  isLoading: true,

  addSession: async (session: WorkoutSession) => {
    const current = get().sessions;
    const updated = [...current, session];
    
    // Update exercise history
    const history = { ...get().exerciseHistory };
    session.exercises.forEach((exercise: ExerciseLogEntry) => {
      if (!history[exercise.exerciseId]) {
        history[exercise.exerciseId] = [];
      }
      history[exercise.exerciseId].push(exercise);
    });

    set({ sessions: updated, exerciseHistory: history });
    await storageService.saveWorkoutHistory(updated);
  },

  updateSession: async (sessionId: string, updates: Partial<WorkoutSession>) => {
    const current = get().sessions;
    const updated = current.map((s: WorkoutSession) =>
      s.id === sessionId ? { ...s, ...updates } : s
    );
    set({ sessions: updated });
    await storageService.saveWorkoutHistory(updated);
  },

  getSessionByDate: (date: string) => {
    const sessions = get().sessions;
    return sessions.find((s: WorkoutSession) => s.date === date) || null;
  },

  getExerciseHistory: (exerciseId: string) => {
    return get().exerciseHistory[exerciseId] || [];
  },

  getSessionStatusForDate: (date: string) => {
    const session = get().getSessionByDate(date);
    if (session) {
      return session.completed ? 'completed' : 'planned';
    }
    const day = get().workoutDays.find((d) => d.scheduledDate === date);
    if (day) {
      return day.status;
    }
    return 'notPlanned';
  },

  markSessionAsCompleted: async (dayId: string, date: string) => {
    const day = get().workoutDays.find((d) => d.id === dayId);
    if (day) {
      const updatedDays = get().workoutDays.map((d) =>
        d.id === dayId ? { ...d, status: 'completed' as const } : d
      );
      set({ workoutDays: updatedDays });
    }
    // Also update or create session
    const existingSession = get().getSessionByDate(date);
    if (existingSession) {
      await get().updateSession(existingSession.id, { completed: true });
    }
  },

  setWorkoutDays: (days: WorkoutDay[]) => {
    set({ workoutDays: days });
  },

  setCurrentPlan: (plan: any) => {
    set({ currentPlan: plan });
  },

  loadHistory: async () => {
    set({ isLoading: true });
    try {
      const saved = await storageService.getWorkoutHistory();
      const history: Record<string, ExerciseLogEntry[]> = {};
      
      saved.forEach((session: WorkoutSession) => {
        session.exercises.forEach((exercise: ExerciseLogEntry) => {
          if (!history[exercise.exerciseId]) {
            history[exercise.exerciseId] = [];
          }
          history[exercise.exerciseId].push(exercise);
        });
      });

      set({ sessions: saved, exerciseHistory: history, isLoading: false });
    } catch (error) {
      console.error('Error loading workout history:', error);
      set({ sessions: [], exerciseHistory: {}, isLoading: false });
    }
  },

  clearHistory: async () => {
    set({ sessions: [], exerciseHistory: {} });
    await storageService.saveWorkoutHistory([]);
  },
}));
