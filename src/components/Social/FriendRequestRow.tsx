import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FriendRequest } from '@/types';
import { FriendAvatarRow } from './FriendAvatarRow';

interface FriendRequestRowProps {
  request: FriendRequest;
  onAccept: () => void;
  onDecline: () => void;
}

export const FriendRequestRow: React.FC<FriendRequestRowProps> = ({
  request,
  onAccept,
  onDecline,
}) => {
  const user = request.fromUser || request.toUser;

  if (!user) return null;

  return (
    <View style={styles.container}>
      <FriendAvatarRow user={user} />
      
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.acceptButton]}
          onPress={onAccept}
        >
          <Text style={styles.acceptButtonText}>Accept</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.declineButton]}
          onPress={onDecline}
        >
          <Text style={styles.declineButtonText}>Decline</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  acceptButton: {
    backgroundColor: '#00FFC3',
  },
  acceptButtonText: {
    color: '#000000',
    fontSize: 15,
    fontWeight: '600',
  },
  declineButton: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#333333',
  },
  declineButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});

