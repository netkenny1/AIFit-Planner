import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useNotificationStore } from '@/store/notificationStore';
import { AppNotification } from '@/types';
import { formatDistanceToNow } from 'date-fns';

export const NotificationsScreen: React.FC<{ navigation: any }> = ({
  navigation,
}) => {
  const { appNotifications, loadNotifications, markNotificationRead } =
    useNotificationStore();

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleNotificationPress = (notification: AppNotification) => {
    markNotificationRead(notification.id);

    // Navigate based on notification type
    switch (notification.type) {
      case 'newFriendRequest':
      case 'friendRequestAccepted':
        navigation.navigate('Friends');
        break;
      case 'newNudge':
        navigation.navigate('NudgeCenter');
        break;
      case 'reactionOnPost':
      case 'commentOnPost':
        navigation.navigate('SocialFeed');
        break;
      default:
        break;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'newFriendRequest':
        return 'FRIEND';
      case 'friendRequestAccepted':
        return 'ACCEPTED';
      case 'newNudge':
        return 'NUDGE';
      case 'reactionOnPost':
        return 'REACTION';
      case 'commentOnPost':
        return 'COMMENT';
      default:
        return 'NOTIFICATION';
    }
  };

  const renderNotification = ({ item }: { item: AppNotification }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        !item.isRead && styles.notificationItemUnread,
      ]}
      onPress={() => handleNotificationPress(item)}
    >
      <Text style={styles.icon}>{getNotificationIcon(item.type)}</Text>
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.timestamp}>
          {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
        </Text>
      </View>
      {!item.isRead && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={appNotifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}></Text>
            <Text style={styles.emptyText}>No notifications</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  listContent: {
    padding: 16,
  },
  notificationItem: {
    flexDirection: 'row',
    backgroundColor: '#101010',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1a1a1a',
  },
  notificationItemUnread: {
    borderLeftWidth: 3,
    borderLeftColor: '#00FFC3',
  },
  icon: {
    fontSize: 24,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  message: {
    color: '#888888',
    fontSize: 14,
    marginBottom: 4,
  },
  timestamp: {
    color: '#666666',
    fontSize: 12,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00FFC3',
    alignSelf: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    color: '#888888',
    fontSize: 16,
  },
});

