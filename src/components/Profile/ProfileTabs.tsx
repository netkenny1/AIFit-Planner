import React, { useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type TabType = 'feed' | 'workouts' | 'progress';

interface ProfileTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const TABS: Array<{ key: TabType; label: string }> = [
  { key: 'feed', label: 'Feed' },
  { key: 'workouts', label: 'Workouts' },
  { key: 'progress', label: 'Progress' },
];

const ProfileTabsComponent: React.FC<ProfileTabsProps> = ({
  activeTab,
  onTabChange,
}) => {
  const handleTabPress = useCallback((tab: TabType) => {
    onTabChange(tab);
  }, [onTabChange]);

  return (
    <View style={styles.container}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => handleTabPress(tab.key)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.tabText,
                isActive && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export const ProfileTabs = React.memo(ProfileTabsComponent);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#101010',
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a1a',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#00FFC3',
  },
  tabText: {
    color: '#888888',
    fontSize: 15,
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#00FFC3',
    fontWeight: '600',
  },
});

