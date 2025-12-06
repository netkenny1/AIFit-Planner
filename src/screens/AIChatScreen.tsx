import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { SectionHeader } from '../components/Layout/SectionHeader';
import { MessageBubble } from '../components/Chat/MessageBubble';
import { ChatInput } from '../components/Chat/ChatInput';
import { usePlanStore } from '../store/planStore';
import { useUserStore } from '../store/userStore';
import { aiService } from '../services/aiService';
import { ChatMessage } from '../types/ai';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

interface AIChatScreenProps {
  navigation: any;
}

export const AIChatScreen: React.FC<AIChatScreenProps> = ({ navigation }) => {
  const { currentPlan } = usePlanStore();
  const { profile } = useUserStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    // Initialize with welcome message
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      role: 'assistant',
      content: "Hi! I'm your AI fitness coach. Ask me anything about your workouts, form, or training plan!",
      timestamp: new Date().toISOString(),
    };
    setMessages([welcomeMessage]);
  }, []);

  const buildContext = (): string => {
    let context = '';
    if (profile) {
      context += `User profile: ${profile.goal} goal, ${profile.experienceLevel} level, ${profile.trainingDaysPerWeek} days/week.\n`;
    }
    if (currentPlan) {
      context += `Current plan: ${currentPlan.name}, ${currentPlan.splitDays.length} day split.\n`;
      context += `Today's workout: ${currentPlan.splitDays[0]?.label || 'N/A'}\n`;
    }
    return context;
  };

  const handleSend = async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const systemPrompt = `You are an expert fitness coach and personal trainer. 
      Provide helpful, evidence-based advice about:
      - Exercise form and technique
      - Workout programming and periodization
      - Recovery and nutrition (high-level only)
      - Training adjustments and modifications
      
      Always:
      - Prioritize safety and proper form
      - Base advice on generally accepted strength training principles
      - Indicate when something is opinion vs. strong evidence
      - Remind users to consult professionals for medical issues
      - Be encouraging and supportive`;

      const context = buildContext();
      const response = await aiService.callTextAI(content, systemPrompt, context);

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScreenContainer scrollable={false} safeArea={false}>
        <SectionHeader title="AI Coach" />
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MessageBubble message={item} />}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        />
      </ScreenContainer>
      <ChatInput onSend={handleSend} disabled={loading} />
      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="small" color={colors.accent} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  messagesList: {
    paddingBottom: spacing.md,
  },
  loading: {
    position: 'absolute',
    bottom: 80,
    right: spacing.md,
  },
});

