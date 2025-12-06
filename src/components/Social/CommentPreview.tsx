import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface CommentPreviewProps {
  commentCount: number;
  onPress?: () => void;
}

const CommentPreviewComponent: React.FC<CommentPreviewProps> = ({
  commentCount,
  onPress,
}) => {
  const commentText = useMemo(
    () => `View ${commentCount} ${commentCount === 1 ? 'comment' : 'comments'}`,
    [commentCount]
  );

  if (commentCount === 0) return null;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>{commentText}</Text>
    </TouchableOpacity>
  );
};

export const CommentPreview = React.memo(CommentPreviewComponent);

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    paddingTop: 8,
  },
  text: {
    color: '#888888',
    fontSize: 13,
  },
});

