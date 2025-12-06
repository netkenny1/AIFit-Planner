import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { SectionHeader } from '../components/Layout/SectionHeader';
import { TextInputField } from '../components/UI/TextInputField';
import { PrimaryButton } from '../components/UI/PrimaryButton';
import { Card } from '../components/UI/Card';
import { gymLookupService } from '../services/gymLookupService';
import { useUserStore } from '../store/userStore';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface GymSelectionScreenProps {
  navigation: any;
}

export const GymSelectionScreen: React.FC<GymSelectionScreenProps> = ({
  navigation,
}) => {
  const { profile, updateProfile } = useUserStore();
  const [gymName, setGymName] = useState(profile?.gymName || '');
  const [city, setCity] = useState(profile?.gymCity || '');
  const [loading, setLoading] = useState(false);
  const [equipmentProfile, setEquipmentProfile] = useState<any>(null);

  const handleLookup = async () => {
    if (!gymName.trim()) {
      Alert.alert('Missing information', 'Please enter a gym name');
      return;
    }

    setLoading(true);
    try {
      const profile = await gymLookupService.getGymEquipmentProfile(gymName, city || undefined);
      setEquipmentProfile(profile);
      await updateProfile({ gymName, gymCity: city || undefined });
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to lookup gym. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <SectionHeader
        title="Select your gym"
        subtitle="We'll adapt your plan to available equipment"
      />
      <TextInputField
        label="Gym name"
        value={gymName}
        onChangeText={setGymName}
        placeholder="Enter gym name"
      />
      <TextInputField
        label="City (optional)"
        value={city}
        onChangeText={setCity}
        placeholder="Enter city"
      />
      <PrimaryButton
        title={loading ? 'Looking up...' : 'Look up gym'}
        onPress={handleLookup}
        loading={loading}
      />
      {equipmentProfile && (
        <Card>
          <Text style={styles.gymName}>{equipmentProfile.gymDisplayName}</Text>
          <Text style={styles.label}>Equipment categories:</Text>
          <View style={styles.tags}>
            {equipmentProfile.equipmentCategories.map((cat: string, index: number) => (
              <Text key={index} style={styles.tag}>
                {cat}
              </Text>
            ))}
          </View>
          {equipmentProfile.notes && (
            <Text style={styles.notes}>{equipmentProfile.notes}</Text>
          )}
        </Card>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  gymName: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  label: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  tag: {
    ...typography.bodySmall,
    color: colors.accent,
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  notes: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
});

