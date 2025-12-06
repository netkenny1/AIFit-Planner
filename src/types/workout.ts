export interface ExercisePlan {
  exerciseId: string;
  name: string;
  muscleGroup: string;
  equipment: string;
  sets: number;
  repsRange?: string;
  targetReps?: number;
  restSeconds: number;
  isCore: boolean;
  isAccessory: boolean;
  notes?: string;
}

export interface PlanDay {
  dayId: string;
  label: string;
  targetMuscleGroups: string[];
  exercises: ExercisePlan[];
  estimatedDurationMinutes?: number;
}

export interface ExerciseLogEntry {
  id: string;
  exerciseId: string;
  exerciseName: string;
  date: string;
  sets: SetLog[];
  rpe?: number;
  notes?: string;
}

export interface SetLog {
  setNumber: number;
  weight?: number;
  reps: number;
  completed: boolean;
}

export interface WorkoutSession {
  id: string;
  planDayId: string;
  date: string;
  exercises: ExerciseLogEntry[];
  completed: boolean;
  durationMinutes?: number;
  notes?: string;
}

