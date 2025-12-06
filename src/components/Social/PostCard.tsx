import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SocialPost } from '@/types';
import { PostHeader } from './PostHeader';
import { PostMediaCarousel } from './PostMediaCarousel';
import { ReactionBar } from './ReactionBar';
import { CommentPreview } from './CommentPreview';
import { formatDistanceToNow } from 'date-fns';

interface PostCardProps {
  post: SocialPost;
  onPress?: () => void;
  onReaction?: (reactionType: string) => void;
  onComment?: () => void;
}

const getPostTypeIcon = (type: string) => {
  switch (type) {
    case 'workoutShare':
      return 'WORKOUT';
    case 'progressPhoto':
      return 'PHOTO';
    case 'milestone':
      return 'MILESTONE';
    default:
      return 'POST';
  }
};

const PostCardComponent: React.FC<PostCardProps> = ({
  post,
  onPress,
  onReaction,
  onComment,
}) => {
  const timestamp = useMemo(
    () => formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }),
    [post.createdAt]
  );

  const postTypeIcon = useMemo(() => getPostTypeIcon(post.type), [post.type]);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <PostHeader
        user={post.author}
        timestamp={timestamp}
      />
      
      <View style={styles.content}>
        <View style={styles.typeIndicator}>
          <Text style={styles.typeIcon}>{postTypeIcon}</Text>
        </View>
        
        {post.caption && (
          <Text style={styles.caption}>{post.caption}</Text>
        )}
        
        {post.mediaUrls && post.mediaUrls.length > 0 && (
          <PostMediaCarousel mediaUrls={post.mediaUrls} />
        )}
        
        {post.relatedWorkoutSession && (
          <View style={styles.workoutSummary}>
            <Text style={styles.workoutSummaryText}>
              Completed: {post.relatedWorkoutSession.exercises.length} exercises
            </Text>
          </View>
        )}
      </View>
      
      <ReactionBar
        post={post}
        onReaction={onReaction}
      />
      
      {post.commentCount > 0 && (
        <CommentPreview
          commentCount={post.commentCount}
          onPress={onComment}
        />
      )}
    </TouchableOpacity>
  );
};

export const PostCard = React.memo(PostCardComponent);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#101010',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  content: {
    marginTop: 12,
  },
  typeIndicator: {
    marginBottom: 8,
  },
  typeIcon: {
    fontSize: 20,
  },
  caption: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  workoutSummary: {
    backgroundColor: '#1a1a1a',
    padding: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  workoutSummaryText: {
    color: '#00FFC3',
    fontSize: 13,
  },
});

