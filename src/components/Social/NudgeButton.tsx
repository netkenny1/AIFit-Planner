import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface NudgeButtonProps {
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
}

export const NudgeButton: React.FC<NudgeButtonProps> = ({
  onPress,
  variant = 'primary',
  size = 'medium',
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[`button_${variant}`],
        styles[`button_${size}`],
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.icon, styles[`icon_${size}`]]}>N</Text>
      <Text style={[styles.text, styles[`text_${size}`]]}>Nudge</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  button_primary: {
    backgroundColor: '#00FFC3',
  },
  button_secondary: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#00FFC3',
  },
  button_small: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  button_medium: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  button_large: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  icon: {
    marginRight: 6,
  },
  icon_small: {
    fontSize: 14,
  },
  icon_medium: {
    fontSize: 16,
  },
  icon_large: {
    fontSize: 18,
  },
  text: {
    fontWeight: '600',
  },
  text_small: {
    fontSize: 12,
    color: '#000000',
  },
  text_medium: {
    fontSize: 14,
    color: '#000000',
  },
  text_large: {
    fontSize: 16,
    color: '#000000',
  },
});

