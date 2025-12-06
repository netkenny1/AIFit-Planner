import React, { useCallback, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SocialPost, ReactionType } from '@/types';

interface ReactionBarProps {
  post: SocialPost;
  onReaction?: (reactionType: string) => void;
}

const REACTION_ICONS: Record<ReactionType, string> = {
  fire: 'FIRE',
  clap: 'CLAP',
  flex: 'FLEX',
  heart: 'HEART',
  muscle: 'MUSCLE',
  rocket: 'ROCKET',
};

const ReactionBarComponent: React.FC<ReactionBarProps> = ({
  post,
  onReaction,
}) => {
  const handleReaction = useCallback((reactionType: ReactionType) => {
    onReaction?.(reactionType);
  }, [onReaction]);

  const visibleReactions = useMemo(() => {
    return (Object.keys(REACTION_ICONS) as ReactionType[]).filter((type) => {
      const count = post.reactionSummary[type] || 0;
      const isActive = post.userReaction === type;
      return count > 0 || isActive;
    });
  }, [post.reactionSummary, post.userReaction]);

  return (
    <View style={styles.container}>
      <View style={styles.reactions}>
        {visibleReactions.map((type: ReactionType) => {
          const count = post.reactionSummary[type] || 0;
          const isActive = post.userReaction === type;
          
          return (
            <TouchableOpacity
              key={type}
              style={[styles.reactionButton, isActive && styles.reactionButtonActive]}
              onPress={() => handleReaction(type)}
              activeOpacity={0.6}
            >
              <Text style={styles.reactionIcon}>{REACTION_ICONS[type]}</Text>
              {count > 0 && (
                <Text style={styles.reactionCount}>{count}</Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      
      <TouchableOpacity
        style={styles.addReactionButton}
        onPress={() => handleReaction('fire')}
        activeOpacity={0.6}
      >
        <Text style={styles.addReactionText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export const ReactionBar = React.memo(ReactionBarComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#1a1a1a',
  },
  reactions: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
    backgroundColor: '#1a1a1a',
    marginRight: 8,
  },
  reactionButtonActive: {
    backgroundColor: '#00FFC320',
    borderWidth: 1,
    borderColor: '#00FFC3',
  },
  reactionIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  reactionCount: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  addReactionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addReactionText: {
    color: '#00FFC3',
    fontSize: 18,
    fontWeight: '600',
  },
});

