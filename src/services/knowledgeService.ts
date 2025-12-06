import { aiService } from './aiService';
import { GoalType, ExperienceLevel } from '../types/user';

export const knowledgeService = {
  async getGoalFocusedTips(
    goal: GoalType,
    experienceLevel: ExperienceLevel
  ): Promise<string[]> {
    const systemPrompt = `You are a fitness knowledge expert providing evidence-based tips.
    Base your advice on:
    - ACSM (American College of Sports Medicine) guidelines
    - WHO recommendations
    - Peer-reviewed strength training literature
    - Consensus from recognized fitness organizations
    
    Always:
    - Indicate when something is opinion vs. strong evidence
    - Avoid medical diagnosis
    - Suggest consulting professionals for medical conditions
    - Keep tips concise and actionable
    
    Return tips as a JSON array of strings.`;

    const prompt = `Provide 5-7 evidence-based fitness tips for:
    - Goal: ${goal}
    - Experience level: ${experienceLevel}
    
    Cover: training volume, intensity, frequency, recovery, and high-level nutrition hints.
    Return as JSON array: ["tip 1", "tip 2", ...]`;

    try {
      const response = await aiService.callTextAI(prompt, systemPrompt);
      const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/) || response.match(/\[[\s\S]*\]/);
      const jsonString = jsonMatch ? jsonMatch[1] || jsonMatch[0] : response;
      const tips = JSON.parse(jsonString);
      return Array.isArray(tips) ? tips : [tips];
    } catch (error) {
      console.error('Error getting tips:', error);
      // Return fallback tips
      return this.getFallbackTips(goal, experienceLevel);
    }
  },

  getFallbackTips(goal: GoalType, experienceLevel: ExperienceLevel): string[] {
    const baseTips = [
      'Aim for 7-9 hours of sleep per night for optimal recovery and muscle growth.',
      'Stay hydrated - drink water throughout the day, especially around workouts.',
      'Allow 48-72 hours of rest between training the same muscle groups.',
      'Focus on progressive overload - gradually increase weight, reps, or sets over time.',
    ];

    if (goal === 'strength') {
      baseTips.push('Prioritize compound movements (squats, deadlifts, presses) for maximum strength gains.');
      baseTips.push('Use lower rep ranges (3-6) with heavier weights for strength development.');
    } else if (goal === 'aesthetic') {
      baseTips.push('Include both compound and isolation exercises for balanced muscle development.');
      baseTips.push('Use moderate rep ranges (8-12) with controlled tempo for muscle hypertrophy.');
    }

    if (experienceLevel === 'beginner') {
      baseTips.push('Start with 2-3 training days per week to allow your body to adapt.');
      baseTips.push('Focus on learning proper form before increasing weight.');
    }

    return baseTips;
  },
};

