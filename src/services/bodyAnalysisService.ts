import { aiService } from './aiService';
import { BodyAnalysisResult } from '../types/ai';

export const bodyAnalysisService = {
  async analyzeBodyComposition(
    imageBase64: string,
    userGoal?: string,
    experienceLevel?: string
  ): Promise<BodyAnalysisResult> {
    const context = `User goal: ${userGoal || 'general fitness'}. Experience level: ${experienceLevel || 'not specified'}.`;

    try {
      const response = await aiService.callImageAnalysisAI(imageBase64, context);
      
      // Try to parse JSON from the response
      let parsed: BodyAnalysisResult;
      try {
        // Extract JSON from markdown code blocks if present
        const jsonMatch = response.match(/```json\s*([\s\S]*?)\s*```/) || response.match(/```\s*([\s\S]*?)\s*```/);
        const jsonString = jsonMatch ? jsonMatch[1] : response;
        parsed = JSON.parse(jsonString);
      } catch {
        // If parsing fails, try to extract structured data from text
        parsed = {
          perceivedStrengths: this.extractList(response, 'strength', 'strong'),
          perceivedWeaknesses: this.extractList(response, 'weakness', 'weak', 'improve'),
          suggestedFocusMuscles: this.extractList(response, 'focus', 'suggest'),
          caveatsAndDisclaimers: 'This analysis is approximate and not a substitute for professional assessment.',
        };
      }

      // Ensure all required fields exist
      return {
        perceivedStrengths: parsed.perceivedStrengths || [],
        perceivedWeaknesses: parsed.perceivedWeaknesses || [],
        suggestedFocusMuscles: parsed.suggestedFocusMuscles || [],
        caveatsAndDisclaimers: parsed.caveatsAndDisclaimers || 'This analysis is approximate and not a substitute for professional assessment.',
        confidence: parsed.confidence,
      };
    } catch (error) {
      console.error('Error in body analysis:', error);
      throw new Error('Failed to analyze body composition. Please try again.');
    }
  },

  extractList(text: string, ...keywords: string[]): string[] {
    const lowerText = text.toLowerCase();
    const items: string[] = [];
    
    // Look for bullet points or numbered lists
    const listPattern = /[-•*]\s*([^\n]+)/g;
    let match;
    while ((match = listPattern.exec(text)) !== null) {
      const item = match[1].trim();
      if (keywords.some(kw => lowerText.includes(kw) || item.toLowerCase().includes(kw))) {
        items.push(item);
      }
    }
    
    return items.length > 0 ? items : ['Analysis in progress'];
  },
};

