import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '../components/Layout/ScreenContainer';
import { SectionHeader } from '../components/Layout/SectionHeader';
import { Card } from '../components/UI/Card';
import { PrimaryButton } from '../components/UI/PrimaryButton';
import { TagPill } from '../components/UI/TagPill';
import { BodyAnalysisResult } from '../types/ai';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

interface BodyAnalysisResultScreenProps {
  navigation: any;
  route: { params: { result: BodyAnalysisResult } };
}

export const BodyAnalysisResultScreen: React.FC<BodyAnalysisResultScreenProps> = ({
  navigation,
  route,
}) => {
  const { result } = route.params;

  return (
    <ScreenContainer>
      <SectionHeader title="Analysis results" />
      <Card>
        <Text style={styles.sectionTitle}>Perceived strengths</Text>
        <View style={styles.tags}>
          {result.perceivedStrengths.map((strength, index) => (
            <TagPill key={index} label={strength} selected />
          ))}
        </View>
      </Card>
      <Card>
        <Text style={styles.sectionTitle}>Areas for improvement</Text>
        <View style={styles.tags}>
          {result.perceivedWeaknesses.map((weakness, index) => (
            <TagPill key={index} label={weakness} />
          ))}
        </View>
      </Card>
      <Card>
        <Text style={styles.sectionTitle}>Suggested focus areas</Text>
        <View style={styles.tags}>
          {result.suggestedFocusMuscles.map((muscle, index) => (
            <TagPill key={index} label={muscle} selected />
          ))}
        </View>
      </Card>
      <Card>
        <Text style={styles.disclaimer}>{result.caveatsAndDisclaimers}</Text>
      </Card>
      <PrimaryButton
        title="Update my plan based on this"
        onPress={() => {
          // TODO: Regenerate plan with focus muscles
          navigation.navigate('PlanOverview');
        }}
      />
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  disclaimer: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});

