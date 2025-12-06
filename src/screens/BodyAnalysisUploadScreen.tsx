import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { SectionHeader } from '../components/Layout/SectionHeader';
import { PrimaryButton } from '../components/UI/PrimaryButton';
import { bodyAnalysisService } from '../services/bodyAnalysisService';
import { useUserStore } from '../store/userStore';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface BodyAnalysisUploadScreenProps {
  navigation: any;
}

export const BodyAnalysisUploadScreen: React.FC<BodyAnalysisUploadScreenProps> = ({
  navigation,
}) => {
  const { profile } = useUserStore();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera roll access to upload photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
    }
  };

  const handleAnalyze = async () => {
    if (!image) {
      Alert.alert('No image', 'Please upload a photo first.');
      return;
    }

    setLoading(true);
    try {
      // Get base64 from image URI
      // In a real app, you'd need to convert the URI to base64
      const response = await fetch(image);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        const base64Data = base64.split(',')[1];

        const result = await bodyAnalysisService.analyzeBodyComposition(
          base64Data,
          profile?.goal,
          profile?.experienceLevel
        );

        navigation.navigate('BodyAnalysisResult', { result });
      };
      reader.readAsDataURL(blob);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <SectionHeader
        title="Body composition analysis"
        subtitle="Upload photos for AI-powered analysis"
      />
      <Text style={styles.description}>
        This analysis is approximate and not a substitute for professional assessment.
        Your photos are processed securely and not stored.
      </Text>
      {image && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.image} />
        </View>
      )}
      <PrimaryButton
        title={image ? 'Change photo' : 'Upload photo'}
        onPress={pickImage}
        disabled={loading}
      />
      {image && (
        <PrimaryButton
          title={loading ? 'Analyzing...' : 'Analyze with AI'}
          onPress={handleAnalyze}
          loading={loading}
        />
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  description: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  imageContainer: {
    marginBottom: spacing.lg,
    borderRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    aspectRatio: 3 / 4,
    backgroundColor: colors.cardBackground,
  },
});

