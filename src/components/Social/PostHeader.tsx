import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SocialUserSummary } from '@/types';

interface PostHeaderProps {
  user?: SocialUserSummary;
  timestamp: string;
  onPress?: () => void;
}

const PostHeaderComponent: React.FC<PostHeaderProps> = ({
  user,
  timestamp,
  onPress,
}) => {
  const avatarInitial = useMemo(
    () => user?.displayName?.[0]?.toUpperCase() || 'U',
    [user?.displayName]
  );

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {user?.avatarUrl ? (
        <Image 
          source={{ uri: user.avatarUrl }} 
          style={styles.avatar}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>{avatarInitial}</Text>
        </View>
      )}
      
      <View style={styles.info}>
        <Text style={styles.name}>{user?.displayName || 'Unknown User'}</Text>
        <Text style={styles.username}>@{user?.username || 'unknown'}</Text>
      </View>
      
      <Text style={styles.timestamp}>{timestamp}</Text>
    </TouchableOpacity>
  );
};

export const PostHeader = React.memo(PostHeaderComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#00FFC3',
    fontSize: 16,
    fontWeight: '600',
  },
  info: {
    flex: 1,
  },
  name: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  username: {
    color: '#888888',
    fontSize: 13,
    marginTop: 2,
  },
  timestamp: {
    color: '#666666',
    fontSize: 12,
  },
});

