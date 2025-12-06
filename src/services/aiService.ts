// Expo environment variables are available at build time
// For development, use .env file with EXPO_PUBLIC_ prefix
const OPENAI_API_KEY = (process.env as any)?.EXPO_PUBLIC_OPENAI_API_KEY || '';
const OPENAI_API_URL = (process.env as any)?.EXPO_PUBLIC_OPENAI_API_URL || 'https://api.openai.com/v1/chat/completions';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export const aiService = {
  async callTextAI(
    prompt: string,
    systemPrompt?: string,
    context?: string
  ): Promise<string> {
    if (!OPENAI_API_KEY) {
      throw new Error('OpenAI API key not configured. Please set EXPO_PUBLIC_OPENAI_API_KEY in your .env file.');
    }

    const messages: ChatMessage[] = [];

    if (systemPrompt) {
      messages.push({ role: 'system', content: systemPrompt });
    }

    if (context) {
      messages.push({ role: 'system', content: `Context: ${context}` });
    }

    messages.push({ role: 'user', content: prompt });

    try {
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4-turbo-preview',
          messages,
          temperature: 0.7,
          max_tokens: 2000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`AI API error: ${response.status} ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No response from AI';
    } catch (error) {
      console.error('Error calling AI service:', error);
      throw error;
    }
  },

  async callImageAnalysisAI(
    imageBase64: string,
    context: string
  ): Promise<string> {
    if (!OPENAI_API_KEY) {
      throw new Error('OpenAI API key not configured. Please set EXPO_PUBLIC_OPENAI_API_KEY in your .env file.');
    }

    const systemPrompt = `You are a fitness analysis AI. Analyze body composition images to provide helpful, approximate visual assessments. 
    Focus on:
    1. Identifying visually apparent muscle development (strengths)
    2. Identifying areas that may need more development (weaknesses)
    3. Suggesting focus areas based on the user's goals
    4. Always include disclaimers that this is approximate and not medical advice
    
    Return your analysis as a JSON object with these exact keys:
    - perceivedStrengths: array of strings
    - perceivedWeaknesses: array of strings
    - suggestedFocusMuscles: array of strings
    - caveatsAndDisclaimers: string`;

    const userPrompt = `Analyze this body composition image. Context: ${context}. 
    Provide a structured assessment focusing on muscle development and aesthetic balance.`;

    try {
      const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4-vision-preview',
          messages: [
            { role: 'system', content: systemPrompt },
            {
              role: 'user',
              content: [
                { type: 'text', text: userPrompt },
                {
                  type: 'image_url',
                  image_url: {
                    url: `data:image/jpeg;base64,${imageBase64}`,
                  },
                },
              ],
            },
          ],
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`AI API error: ${response.status} ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No response from AI';
    } catch (error) {
      console.error('Error calling image analysis AI:', error);
      throw error;
    }
  },
};

