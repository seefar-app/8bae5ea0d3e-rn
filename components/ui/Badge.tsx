import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'premium';
  size?: 'sm' | 'md';
}

export function Badge({ label, variant = 'default', size = 'md' }: BadgeProps) {
  const theme = useTheme();

  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return {
          backgroundColor: theme.successLight,
          color: theme.success,
        };
      case 'warning':
        return {
          backgroundColor: theme.warningLight,
          color: theme.warning,
        };
      case 'error':
        return {
          backgroundColor: theme.errorLight,
          color: theme.error,
        };
      case 'info':
        return {
          backgroundColor: theme.infoLight,
          color: theme.info,
        };
      case 'premium':
        return {
          backgroundColor: '#fef3c7',
          color: '#d97706',
        };
      default:
        return {
          backgroundColor: theme.secondary,
          color: theme.primary,
        };
    }
  };

  const variantStyles = getVariantStyles();
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: variantStyles.backgroundColor },
        isSmall ? styles.small : styles.medium,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: variantStyles.color },
          isSmall && styles.smallText,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  medium: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
  smallText: {
    fontSize: 10,
  },
});