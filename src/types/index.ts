// Core Workout Types
export interface WorkoutPlan {
  id: string;
  userId: string;
  name: string;
  splitType: 'pushPullLegs' | 'upperLower' | 'fullBody' | 'broSplit' | 'custom';
  daysPerWeek: number;
  durationWeeks: number;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutDay {
  id: string;
  planId: string;
  dayNumber: number;
  name: string;
  exercises: Exercise[];
  scheduledDate?: string;
  status: 'notPlanned' | 'planned' | 'completed' | 'missed';
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroups: string[];
  equipment: string[];
  instructions?: string;
  sets: ExerciseSet[];
}

export interface ExerciseSet {
  id: string;
  reps?: number;
  weight?: number;
  duration?: number; // for time-based exercises
  restSeconds?: number;
  completed: boolean;
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  userId: string;
  planDayId: string;
  date: string;
  startTime: string;
  endTime?: string;
  exercises: Exercise[];
  notes?: string;
  caloriesBurned?: number;
  heartRateAvg?: number;
}

export interface BodyAnalysis {
  id: string;
  userId: string;
  imageUrl: string;
  analysisDate: string;
  estimatedBodyFat?: number;
  muscleMass?: number;
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
    arms?: number;
    thighs?: number;
  };
  aiInsights?: string;
}

export interface GymLocation {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance?: number;
  amenities?: string[];
}

// Social Types
export interface SocialUserSummary {
  id: string;
  displayName: string;
  username: string;
  avatarUrl?: string;
  bioShort?: string;
  mainGoal: string;
  trainingFrequencyPerWeek: number;
  currentStreak?: number;
  workoutsThisWeek?: number;
  mainLiftPRs?: {
    bench?: number;
    squat?: number;
    deadlift?: number;
  };
  planVisibility?: 'public' | 'friendsOnly' | 'private';
  splitType?: string;
  trainingDaysPerWeek?: number;
}

export interface FriendRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'declined' | 'blocked';
  createdAt: string;
  fromUser?: SocialUserSummary;
  toUser?: SocialUserSummary;
}

export interface Friendship {
  id: string;
  userId: string;
  friendId: string;
  createdAt: string;
}

export type PostType = 'workoutShare' | 'progressPhoto' | 'textUpdate' | 'milestone';
export type PostVisibility = 'friendsOnly' | 'public' | 'private';
export type ReactionType = 'fire' | 'clap' | 'flex' | 'heart' | 'muscle' | 'rocket';

export interface SocialPost {
  id: string;
  authorId: string;
  type: PostType;
  relatedWorkoutSessionId?: string;
  caption: string;
  mediaUrls: string[];
  likeCount: number;
  reactionSummary: Record<ReactionType, number>;
  commentCount: number;
  createdAt: string;
  visibility: PostVisibility;
  author?: SocialUserSummary;
  relatedWorkoutSession?: WorkoutSession;
  userReaction?: ReactionType;
}

export interface Reaction {
  id: string;
  postId: string;
  userId: string;
  reactionType: ReactionType;
  createdAt: string;
}

export type NudgeType = 'reminder' | 'hype' | 'gentle' | 'toughLove';

export interface NudgeAlert {
  id: string;
  fromUserId: string;
  toUserId: string;
  relatedPlanDayId?: string;
  relatedDate: string;
  messageShort: string;
  nudgeType: NudgeType;
  createdAt: string;
  hasBeenSeen: boolean;
  deliveredAsPushNotification: boolean;
  fromUser?: SocialUserSummary;
}

export interface DeviceIntegrationSource {
  id: string;
  userId: string;
  provider: 'appleHealth' | 'googleFit' | 'whoop' | 'other';
  linkedAt: string;
  isActive: boolean;
}

export interface DeviceTrainingDataSummary {
  provider: string;
  date: string;
  totalActiveMinutes: number;
  estimatedCalories: number;
  heartRateHighlights?: {
    average: number;
    max: number;
  };
  recoveryScore?: number;
  readinessScore?: number;
}

// Notification Types
export type NotificationType = 
  | 'newFriendRequest'
  | 'friendRequestAccepted'
  | 'newNudge'
  | 'reactionOnPost'
  | 'commentOnPost'
  | 'workoutReminder'
  | 'sessionMissed';

export interface AppNotification {
  id: string;
  type: NotificationType;
  userId: string;
  title: string;
  message: string;
  relatedEntityId?: string;
  relatedEntityType?: string;
  createdAt: string;
  isRead: boolean;
  actionUrl?: string;
}

// Chat Types
export interface ChatMessage {
  id: string;
  userId: string;
  message: string;
  timestamp: string;
  isFromAI: boolean;
}

// Settings Types
export interface UserSettings {
  notificationsEnabled: boolean;
  workoutRemindersEnabled: boolean;
  socialAccountVisibility: 'friendsOnly' | 'public';
  autoShareWorkouts: boolean;
  nudgePermissions: 'closeFriendsOnly' | 'allFriends';
  missedSessionVisibility: boolean;
  deviceIntegrations: DeviceIntegrationSource[];
}

// Re-export types from other files for convenience
export * from './user';
export * from './plan';
export * from './workout';
export * from './ai';

