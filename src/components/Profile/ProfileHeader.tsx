import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SocialUserSummary } from '@/types';

interface ProfileHeaderProps {
  user: SocialUserSummary;
  onEdit?: () => void;
}

const ProfileHeaderComponent: React.FC<ProfileHeaderProps> = ({
  user,
  onEdit,
}) => {
  const avatarInitial = useMemo(
    () => user.displayName[0]?.toUpperCase() || 'U',
    [user.displayName]
  );

  return (
    <View style={styles.container}>
      {user.avatarUrl ? (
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
      
      <Text style={styles.name}>{user.displayName}</Text>
      <Text style={styles.username}>@{user.username}</Text>
      
      {user.bioShort && (
        <Text style={styles.bio}>{user.bioShort}</Text>
      )}
      
      <View style={styles.goalBadge}>
        <Text style={styles.goalText}>{user.mainGoal}</Text>
      </View>
      
      {onEdit && (
        <TouchableOpacity 
          style={styles.editButton} 
          onPress={onEdit}
          activeOpacity={0.7}
        >
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export const ProfileHeader = React.memo(ProfileHeaderComponent);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#101010',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: '#00FFC3',
    fontSize: 40,
    fontWeight: '600',
  },
  name: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  username: {
    color: '#888888',
    fontSize: 15,
    marginBottom: 12,
  },
  bio: {
    color: '#ffffff',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  goalBadge: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 16,
  },
  goalText: {
    color: '#00FFC3',
    fontSize: 13,
    fontWeight: '600',
  },
  editButton: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333333',
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});

