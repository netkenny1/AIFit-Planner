import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ScreenContainer } from '@/components/Layout/ScreenContainer';
import { PrimaryButton } from '@/components/UI/PrimaryButton';
import { SecondaryButton } from '@/components/UI/SecondaryButton';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';
import { typography } from '@/theme/typography';
import { spacing } from '@/theme/spacing';

interface ImageUploadPromptScreenProps {
  navigation: any;
}

export const ImageUploadPromptScreen: React.FC<ImageUploadPromptScreenProps> = ({
  navigation,
}) => {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [bodyAnalysisImages, setBodyAnalysisImages] = useState<string[]>([]);
  const setFirstLoginPromptSeen = useAuthStore((state) => state.setFirstLoginPromptSeen);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera roll permissions to upload images.');
      return false;
    }
    return true;
  };

  const pickProfileImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const pickBodyAnalysisImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
      allowsMultipleSelection: true,
    });

    if (!result.canceled && result.assets) {
      const newImages = result.assets.map((asset) => asset.uri);
      setBodyAnalysisImages([...bodyAnalysisImages, ...newImages]);
    }
  };

  const removeBodyImage = (index: number) => {
    setBodyAnalysisImages(bodyAnalysisImages.filter((_, i) => i !== index));
  };

  const handleUploadNow = async () => {
    try {
      // TODO: Save images to user profile
      // For now, just mark prompt as seen and navigate
      await setFirstLoginPromptSeen(true);
      
      // Navigate to main app through root navigator
      const rootNavigator = navigation.getParent()?.getParent();
      if (rootNavigator) {
        rootNavigator.reset({
          index: 0,
          routes: [{ name: 'MainApp', params: { screen: 'MainTabs' } }],
        });
      }
    } catch (error) {
      console.error('Error saving image upload prompt status:', error);
      // Still navigate even if there's an error
      const rootNavigator = navigation.getParent()?.getParent();
      if (rootNavigator) {
        rootNavigator.reset({
          index: 0,
          routes: [{ name: 'MainApp', params: { screen: 'MainTabs' } }],
        });
      }
    }
  };

  const handleSkip = async () => {
    try {
      await setFirstLoginPromptSeen(true);
      
      // Navigate to main app through root navigator
      const rootNavigator = navigation.getParent()?.getParent();
      if (rootNavigator) {
        rootNavigator.reset({
          index: 0,
          routes: [{ name: 'MainApp', params: { screen: 'MainTabs' } }],
        });
      }
    } catch (error) {
      console.error('Error saving skip status:', error);
      // Still navigate even if there's an error
      const rootNavigator = navigation.getParent()?.getParent();
      if (rootNavigator) {
        rootNavigator.reset({
          index: 0,
          routes: [{ name: 'MainApp', params: { screen: 'MainTabs' } }],
        });
      }
    }
  };

  return (
    <ScreenContainer scrollable={true} safeArea={true}>
      <View style={styles.container}>
        <Text style={styles.title}>Upload Images</Text>
        <Text style={styles.subtitle}>
          Add a profile picture and body analysis photos to get started, or skip for now.
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile Picture</Text>
          <TouchableOpacity
            style={styles.imagePicker}
            onPress={pickProfileImage}
            activeOpacity={0.7}
          >
            {profileImage ? (
              <Image source={{ uri: profileImage }} style={styles.imagePreview} />
            ) : (
              <View style={styles.placeholder}>
                <Text style={styles.placeholderText}>Tap to add</Text>
              </View>
            )}
          </TouchableOpacity>
          {profileImage && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => setProfileImage(null)}
            >
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Body Analysis Photos</Text>
          <Text style={styles.sectionDescription}>
            Upload photos to track your progress over time.
          </Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={pickBodyAnalysisImage}
            activeOpacity={0.7}
          >
            <Text style={styles.addButtonText}>Add Photos</Text>
          </TouchableOpacity>

          {bodyAnalysisImages.length > 0 && (
            <View style={styles.imageGrid}>
              {bodyAnalysisImages.map((uri, index) => (
                <View key={index} style={styles.imageItem}>
                  <Image source={{ uri }} style={styles.bodyImage} />
                  <TouchableOpacity
                    style={styles.removeImageButton}
                    onPress={() => removeBodyImage(index)}
                  >
                    <Text style={styles.removeImageText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <SecondaryButton title="Skip for now" onPress={handleSkip} />
          <PrimaryButton title="Continue" onPress={handleUploadNow} />
        </View>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xxl,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  sectionDescription: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  imagePicker: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.cardBackground,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.sm,
  },
  placeholderText: {
    ...typography.caption,
    color: colors.textTertiary,
    textAlign: 'center',
  },
  removeButton: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
  },
  removeButtonText: {
    ...typography.bodySmall,
    color: colors.error,
  },
  addButton: {
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  addButtonText: {
    ...typography.body,
    color: colors.text,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  imageItem: {
    width: 100,
    height: 100,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  bodyImage: {
    width: '100%',
    height: '100%',
  },
  removeImageButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeImageText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingBottom: spacing.xl,
    marginTop: spacing.lg,
  },
});

