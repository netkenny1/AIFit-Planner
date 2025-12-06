import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useSocialStore } from '@/store/socialStore';
import { PostVisibility } from '@/types';

export const ProgressPostComposerScreen: React.FC<{ navigation: any }> = ({
  navigation,
}) => {
  const [caption, setCaption] = useState('');
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [visibility, setVisibility] = useState<PostVisibility>('friendsOnly');
  const [progressType, setProgressType] = useState<
    'bodyRecomp' | 'strength' | 'endurance'
  >('bodyRecomp');

  const { createPost } = useSocialStore();

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant camera roll access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets) {
      const uris = result.assets.map((asset) => asset.uri);
      setMediaUrls((prev) => [...prev, ...uris]);
    }
  };

  const removeImage = (index: number) => {
    setMediaUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handlePost = async () => {
    if (mediaUrls.length === 0) {
      Alert.alert('Error', 'Please add at least one progress photo.');
      return;
    }

    try {
      await createPost({
        type: 'progressPhoto',
        caption: caption.trim(),
        mediaUrls,
        visibility,
      });
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to create post. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.cancelButton}>Cancel</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Progress Update</Text>
        <TouchableOpacity onPress={handlePost}>
          <Text style={styles.postButton}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.progressTypeSelector}>
          <Text style={styles.sectionLabel}>Progress Type</Text>
          <View style={styles.typeButtons}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                progressType === 'bodyRecomp' && styles.typeButtonActive,
              ]}
              onPress={() => setProgressType('bodyRecomp')}
            >
              <Text style={styles.typeButtonText}>Body Recomp</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                progressType === 'strength' && styles.typeButtonActive,
              ]}
              onPress={() => setProgressType('strength')}
            >
              <Text style={styles.typeButtonText}>Strength</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.typeButton,
                progressType === 'endurance' && styles.typeButtonActive,
              ]}
              onPress={() => setProgressType('endurance')}
            >
              <Text style={styles.typeButtonText}>Endurance</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.mediaSection}>
          <Text style={styles.sectionLabel}>Photos</Text>
          <TouchableOpacity style={styles.addPhotoButton} onPress={pickImage}>
            <Text style={styles.addPhotoButtonText}>+ Add Photos</Text>
          </TouchableOpacity>

          {mediaUrls.length > 0 && (
            <View style={styles.mediaGrid}>
              {mediaUrls.map((uri, index) => (
                <View key={index} style={styles.mediaItem}>
                  <Image source={{ uri }} style={styles.mediaImage} />
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeImage(index)}
                  >
                    <Text style={styles.removeButtonText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.captionSection}>
          <Text style={styles.sectionLabel}>Caption</Text>
          <TextInput
            style={styles.captionInput}
            placeholder="Share your progress..."
            placeholderTextColor="#666666"
            value={caption}
            onChangeText={setCaption}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.visibilitySection}>
          <Text style={styles.sectionLabel}>Visibility</Text>
          <TouchableOpacity
            style={[
              styles.visibilityButton,
              visibility === 'public' && styles.visibilityButtonActive,
            ]}
            onPress={() => setVisibility('public')}
          >
            <Text style={styles.visibilityButtonText}>Public</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.visibilityButton,
              visibility === 'friendsOnly' && styles.visibilityButtonActive,
            ]}
            onPress={() => setVisibility('friendsOnly')}
          >
            <Text style={styles.visibilityButtonText}>Friends Only</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  cancelButton: {
    color: '#888888',
    fontSize: 16,
  },
  title: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  postButton: {
    color: '#00FFC3',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionLabel: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 12,
    fontWeight: '500',
  },
  progressTypeSelector: {
    marginBottom: 24,
  },
  typeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#00FFC3',
  },
  typeButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  mediaSection: {
    marginBottom: 24,
  },
  addPhotoButton: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  addPhotoButtonText: {
    color: '#00FFC3',
    fontSize: 15,
    fontWeight: '600',
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  mediaItem: {
    width: '48%',
    aspectRatio: 1,
    position: 'relative',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '300',
  },
  captionSection: {
    marginBottom: 24,
  },
  captionInput: {
    backgroundColor: '#101010',
    borderRadius: 8,
    padding: 16,
    color: '#ffffff',
    fontSize: 15,
    minHeight: 120,
  },
  visibilitySection: {
    marginBottom: 24,
  },
  visibilityButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    marginBottom: 8,
  },
  visibilityButtonActive: {
    backgroundColor: '#00FFC320',
    borderWidth: 1,
    borderColor: '#00FFC3',
  },
  visibilityButtonText: {
    color: '#ffffff',
    fontSize: 15,
  },
});

