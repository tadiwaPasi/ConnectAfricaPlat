import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, BorderRadius, Spacing } from '../utils/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'outline';
}

export const Card: React.FC<CardProps> = ({ children, style, variant = 'default' }) => {
  const getCardStyle = (): ViewStyle => {
    const base: ViewStyle = {
      backgroundColor: Colors.card,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
    };

    switch (variant) {
      case 'elevated':
        base.shadowColor = '#000';
        base.shadowOffset = { width: 0, height: 4 };
        base.shadowOpacity = 0.3;
        base.shadowRadius = 8;
        base.elevation = 5;
        break;
      case 'outline':
        base.borderWidth = 1;
        base.borderColor = Colors.border;
        break;
    }

    return base;
  };

  return <View style={[getCardStyle(), style]}>{children}</View>;
};

const styles = StyleSheet.create({});