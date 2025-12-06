import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useSocialStore } from '@/store/socialStore';
import { PostType, PostVisibility } from '@/types';

interface PostComposerScreenProps {
  route?: any;
  navigation: any;
}

export const PostComposerScreen: React.FC<PostComposerScreenProps> = ({
  route,
  navigation,
}) => {
  const { initialType, workoutSessionId } = route?.params || {};
  const [postType, setPostType] = useState<PostType>(
    initialType || 'textUpdate'
  );
  const [caption, setCaption] = useState('');
  const [visibility, setVisibility] = useState<PostVisibility>('friendsOnly');
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);

  const { createPost } = useSocialStore();

  const handlePost = async () => {
    if (!caption.trim() && mediaUrls.length === 0) {
      Alert.alert('Error', 'Please add a caption or media to your post.');
      return;
    }

    try {
      await createPost({
        type: postType,
        caption: caption.trim(),
        mediaUrls: mediaUrls.length > 0 ? mediaUrls : undefined,
        relatedWorkoutSessionId: workoutSessionId,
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
        <Text style={styles.title}>Create Post</Text>
        <TouchableOpacity onPress={handlePost}>
          <Text style={styles.postButton}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[
              styles.typeButton,
              postType === 'textUpdate' && styles.typeButtonActive,
            ]}
            onPress={() => setPostType('textUpdate')}
          >
            <Text style={styles.typeButtonText}>Text</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.typeButton,
              postType === 'workoutShare' && styles.typeButtonActive,
            ]}
            onPress={() => setPostType('workoutShare')}
          >
            <Text style={styles.typeButtonText}>Workout</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.typeButton,
              postType === 'progressPhoto' && styles.typeButtonActive,
            ]}
            onPress={() => setPostType('progressPhoto')}
          >
            <Text style={styles.typeButtonText}>Progress</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.captionInput}
          placeholder="What's on your mind?"
          placeholderTextColor="#666666"
          value={caption}
          onChangeText={setCaption}
          multiline
          textAlignVertical="top"
        />

        <View style={styles.visibilitySelector}>
          <Text style={styles.visibilityLabel}>Visibility</Text>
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
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 8,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 10,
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
  captionInput: {
    backgroundColor: '#101010',
    borderRadius: 8,
    padding: 16,
    color: '#ffffff',
    fontSize: 15,
    minHeight: 150,
    marginBottom: 20,
  },
  visibilitySelector: {
    marginTop: 20,
  },
  visibilityLabel: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 12,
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

