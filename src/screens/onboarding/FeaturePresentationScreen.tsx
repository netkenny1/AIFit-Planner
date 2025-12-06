import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Animated,
  Image,
} from 'react-native';
import { ScreenContainer } from '@/components/Layout/ScreenContainer';
import { PrimaryButton } from '@/components/UI/PrimaryButton';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { spacing } from '@/theme/spacing';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface FeatureSlide {
  title: string;
  description: string;
  imageUrl?: string;
}

const slides: FeatureSlide[] = [
  {
    title: 'Personalized AI Workout Plans',
    description: 'Get custom workout plans tailored to your goals, experience level, and schedule. Our AI adapts to your progress and preferences.',
    imageUrl: 'https://images.unsplash.com/photo-1517836357043-4b5e1c4e8c6d?w=800&h=600&fit=crop',
  },
  {
    title: 'Body Analysis & Progress Tracking',
    description: 'Track your fitness journey with AI-powered body analysis. Upload photos to monitor your transformation over time.',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  },
  {
    title: 'Social Features & Community',
    description: 'Connect with friends, share your workouts, and stay motivated together. Get nudges and celebrate milestones.',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
  },
  {
    title: 'AI Chat Coaching',
    description: 'Get instant answers to your fitness questions. Our AI coach provides guidance, form tips, and workout adjustments.',
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
  },
  {
    title: 'Calendar & Workout Scheduling',
    description: 'Plan your training week with our smart calendar. Never miss a workout with reminders and progress tracking.',
    imageUrl: 'https://images.unsplash.com/photo-1517836357043-4b5e1c4e8c6d?w=800&h=600&fit=crop',
  },
];

interface FeaturePresentationScreenProps {
  navigation: any;
}

export const FeaturePresentationScreen: React.FC<FeaturePresentationScreenProps> = ({
  navigation,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(0));
  const scrollViewRef = useRef<ScrollView>(null);
  const slideFadeAnims = slides.map(() => new Animated.Value(0));

  useEffect(() => {
    // Fade in on mount
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Fade in first slide
    Animated.timing(slideFadeAnims[0], {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    
    if (index !== currentIndex) {
      // Fade out current slide
      Animated.timing(slideFadeAnims[currentIndex], {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();

      setCurrentIndex(index);

      // Fade in new slide
      Animated.timing(slideFadeAnims[index], {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      const nextIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({
        x: nextIndex * SCREEN_WIDTH,
        animated: true,
      });
    } else {
      navigation.navigate('PrivacyNotice');
    }
  };

  const handleSkip = () => {
    navigation.navigate('PrivacyNotice');
  };

  return (
    <ScreenContainer scrollable={false} safeArea={true}>
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.skipContainer}>
          <Text style={styles.skipText} onPress={handleSkip}>
            Skip
          </Text>
        </View>

        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.scrollView}
        >
          {slides.map((slide, index) => (
            <Animated.View
              key={index}
              style={[
                styles.slide,
                { opacity: slideFadeAnims[index] },
              ]}
            >
              {slide.imageUrl && (
                <View style={styles.imageContainer}>
                  <Image
                    source={{ uri: slide.imageUrl }}
                    style={styles.image}
                    resizeMode="cover"
                  />
                </View>
              )}
              <View style={styles.content}>
                <View style={styles.textContainer}>
                  <View style={styles.accentBox}>
                    <View style={styles.gradientOverlay} />
                    <Text style={styles.title}>{slide.title}</Text>
                  </View>
                  <View style={styles.descriptionBox}>
                    <View style={styles.gradientOverlayLight} />
                    <Text style={styles.description}>{slide.description}</Text>
                  </View>
                </View>
              </View>
            </Animated.View>
          ))}
        </ScrollView>

        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                currentIndex === index && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
            onPress={handleNext}
          />
        </View>
      </Animated.View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  skipContainer: {
    paddingTop: spacing.lg,
    paddingRight: spacing.md,
    alignItems: 'flex-end',
    zIndex: 10,
  },
  skipText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    marginBottom: spacing.xl,
    borderRadius: 16,
    overflow: 'hidden',
    opacity: 0.6,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  textContainer: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    alignSelf: 'center',
  },
  accentBox: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  descriptionBox: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
  },
  gradientOverlay: {
    position: 'absolute',
    top: -20,
    left: -20,
    right: -20,
    bottom: -20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderTopWidth: 0,
    borderRightWidth: 0,
  },
  gradientOverlayLight: {
    position: 'absolute',
    top: -15,
    left: -15,
    right: -15,
    bottom: -15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderTopWidth: 0,
    borderRightWidth: 0,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    textAlign: 'center',
    fontWeight: '400',
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  paginationDotActive: {
    backgroundColor: colors.accent,
    width: 24,
  },
  buttonContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
});
