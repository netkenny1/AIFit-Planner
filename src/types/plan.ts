import { PlanDay } from './workout';
import { GoalType } from './user';

export interface Plan {
  id: string;
  name: string;
  goal: GoalType;
  splitDays: PlanDay[];
  isAIGenerated: boolean;
  createdAt: string;
  updatedAt: string;
}

