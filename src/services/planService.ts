import { aiService } from './aiService';
import { Plan } from '../types/plan';
import { PlanDay } from '../types/workout';
import { UserProfile } from '../types/user';

export const planService = {
  async generateWorkoutPlan(
    userProfile: UserProfile,
    focusMuscles?: string[]
  ): Promise<Plan> {
    const systemPrompt = `You are an expert fitness coach and workout plan designer. 
    Generate structured, evidence-based workout plans that are safe and effective.
    Always return your response as valid JSON with this exact structure:
    {
      "name": "Plan name",
      "splitDays": [
        {
          "dayId": "day1",
          "label": "Day label (e.g., 'Push A')",
          "targetMuscleGroups": ["chest", "shoulders", "triceps"],
          "exercises": [
            {
              "exerciseId": "ex1",
              "name": "Exercise name",
              "muscleGroup": "chest",
              "equipment": "barbell",
              "sets": 4,
              "repsRange": "8-10",
              "restSeconds": 90,
              "isCore": true,
              "isAccessory": false
            }
          ]
        }
      ]
    }`;

    const prompt = this.buildPlanPrompt(userProfile, focusMuscles);

    try {
      const response = await aiService.callTextAI(prompt, systemPrompt);
      
      // Parse JSON from response
      let planData: any;
      try {
        const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/) || response.match(/```\s*([\s\S]*?)\s*```/);
        const jsonString = jsonMatch ? jsonMatch[1] : response;
        planData = JSON.parse(jsonString);
      } catch (error) {
        throw new Error('Failed to parse AI response as JSON. Please try again.');
      }

      // Build Plan object
      const plan: Plan = {
        id: `plan_${Date.now()}`,
        name: planData.name || `${userProfile.goal} Plan`,
        goal: userProfile.goal,
        splitDays: this.normalizePlanDays(planData.splitDays || []),
        isAIGenerated: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return plan;
    } catch (error) {
      console.error('Error generating plan:', error);
      throw error;
    }
  },

  async reviewExistingPlan(
    userPlan: Plan,
    userProfile: UserProfile
  ): Promise<{ suggestions: string[]; improvements: Partial<Plan> }> {
    const systemPrompt = `You are an expert fitness coach reviewing an existing workout plan.
    Analyze the plan for:
    1. Muscle group imbalances
    2. Volume distribution issues
    3. Exercise selection quality
    4. Progression opportunities
    
    Return JSON with:
    {
      "suggestions": ["suggestion 1", "suggestion 2"],
      "improvements": { partial plan structure }
    }`;

    const prompt = `Review this workout plan:
    ${JSON.stringify(userPlan, null, 2)}
    
    User profile: ${JSON.stringify(userProfile, null, 2)}
    
    Provide constructive feedback and specific improvement suggestions.`;

    try {
      const response = await aiService.callTextAI(prompt, systemPrompt);
      const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/) || response.match(/```\s*([\s\S]*?)\s*```/);
      const jsonString = jsonMatch ? jsonMatch[1] : response;
      return JSON.parse(jsonString);
    } catch (error) {
      console.error('Error reviewing plan:', error);
      return { suggestions: [], improvements: {} };
    }
  },

  buildPlanPrompt(userProfile: UserProfile, focusMuscles?: string[]): string {
    let prompt = `Create a ${userProfile.goal} workout plan for a ${userProfile.experienceLevel} lifter.\n\n`;
    
    prompt += `Training context:\n`;
    prompt += `- Days per week: ${userProfile.trainingDaysPerWeek}\n`;
    prompt += `- Location: ${userProfile.trainingLocation}\n`;
    if (userProfile.preferredSplit) {
      prompt += `- Preferred split: ${userProfile.preferredSplit}\n`;
    }
    if (userProfile.gymName) {
      prompt += `- Gym: ${userProfile.gymName}\n`;
    }
    
    if (focusMuscles && focusMuscles.length > 0) {
      prompt += `\nFocus areas (prioritize these muscle groups): ${focusMuscles.join(', ')}\n`;
    }
    
    if (userProfile.injuries && userProfile.injuries.length > 0) {
      prompt += `\nInjuries/constraints: ${userProfile.injuries.join(', ')}\n`;
    }
    if (userProfile.constraints) {
      prompt += `Additional constraints: ${userProfile.constraints}\n`;
    }
    
    prompt += `\nGenerate a complete, structured workout plan with exercises, sets, reps, and rest periods.`;
    
    return prompt;
  },

  normalizePlanDays(days: any[]): PlanDay[] {
    return days.map((day, index) => ({
      dayId: day.dayId || `day${index + 1}`,
      label: day.label || `Day ${index + 1}`,
      targetMuscleGroups: Array.isArray(day.targetMuscleGroups) ? day.targetMuscleGroups : [],
      exercises: Array.isArray(day.exercises) ? day.exercises.map((ex: any, exIndex: number) => ({
        exerciseId: ex.exerciseId || `ex${index + 1}_${exIndex + 1}`,
        name: ex.name || 'Exercise',
        muscleGroup: ex.muscleGroup || 'general',
        equipment: ex.equipment || 'bodyweight',
        sets: typeof ex.sets === 'number' ? ex.sets : 3,
        repsRange: ex.repsRange || ex.targetReps ? `${ex.targetReps || 10}` : '8-12',
        targetReps: ex.targetReps,
        restSeconds: typeof ex.restSeconds === 'number' ? ex.restSeconds : 60,
        isCore: ex.isCore !== undefined ? ex.isCore : true,
        isAccessory: ex.isAccessory !== undefined ? ex.isAccessory : false,
        notes: ex.notes,
      })) : [],
      estimatedDurationMinutes: day.estimatedDurationMinutes,
    }));
  },
};

