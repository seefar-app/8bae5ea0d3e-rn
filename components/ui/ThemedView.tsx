import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'surface' | 'elevated';
}

export function ThemedView({
  style,
  variant = 'default',
  ...props
}: ThemedViewProps) {
  const theme = useTheme();

  const getBackgroundColor = () => {
    switch (variant) {
      case 'surface':
        return theme.surface;
      case 'elevated':
        return theme.surfaceElevated;
      default:
        return theme.background;
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: getBackgroundColor() }, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});