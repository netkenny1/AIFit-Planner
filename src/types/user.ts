export type GoalType = 'aesthetic' | 'strength' | 'hybrid';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type TrainingLocation = 'gym' | 'home' | 'both';

export interface UserProfile {
  id: string;
  email?: string;
  username?: string;
  goal: GoalType;
  secondaryGoals?: string[];
  experienceLevel: ExperienceLevel;
  trainingLocation: TrainingLocation;
  gymName?: string;
  gymCity?: string;
  trainingDaysPerWeek: number;
  preferredSplit?: string;
  injuries?: string[];
  constraints?: string;
  hasCompletedOnboarding: boolean;
  createdAt: string;
  updatedAt: string;
}

