import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'primary';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export function ThemedText({
  style,
  variant = 'default',
  size = 'md',
  weight = 'normal',
  ...props
}: ThemedTextProps) {
  const theme = useTheme();

  const getColor = () => {
    switch (variant) {
      case 'secondary':
        return theme.textSecondary;
      case 'tertiary':
        return theme.textTertiary;
      case 'primary':
        return theme.primary;
      default:
        return theme.text;
    }
  };

  const fontSizes = {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    '2xl': 24,
    '3xl': 32,
  };

  const fontWeights: Record<string, any> = {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  };

  return (
    <Text
      style={[
        {
          color: getColor(),
          fontSize: fontSizes[size],
          fontWeight: fontWeights[weight],
        },
        style,
      ]}
      {...props}
    />
  );
}