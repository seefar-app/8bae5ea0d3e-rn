import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'away';
  border?: boolean;
}

export function Avatar({
  source,
  name = '',
  size = 'md',
  showStatus = false,
  status = 'offline',
  border = false,
}: AvatarProps) {
  const theme = useTheme();

  const sizes = {
    xs: 24,
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  };

  const statusSizes = {
    xs: 8,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
  };

  const fontSizes = {
    xs: 10,
    sm: 12,
    md: 18,
    lg: 24,
    xl: 36,
  };

  const currentSize = sizes[size];
  const currentStatusSize = statusSizes[size];
  const currentFontSize = fontSizes[size];

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const statusColors = {
    online: theme.success,
    offline: theme.textTertiary,
    away: theme.warning,
  };

  return (
    <View style={[styles.container, { width: currentSize, height: currentSize }]}>
      {border && (
        <LinearGradient
          colors={['#9333ea', '#c026d3', '#22d3ee']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.border,
            {
              width: currentSize + 4,
              height: currentSize + 4,
              borderRadius: (currentSize + 4) / 2,
            },
          ]}
        />
      )}
      {source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            {
              width: currentSize,
              height: currentSize,
              borderRadius: currentSize / 2,
            },
          ]}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <LinearGradient
          colors={['#9333ea', '#c026d3']}
          style={[
            styles.fallback,
            {
              width: currentSize,
              height: currentSize,
              borderRadius: currentSize / 2,
            },
          ]}
        >
          <Text style={[styles.initials, { fontSize: currentFontSize }]}>
            {getInitials(name)}
          </Text>
        </LinearGradient>
      )}
      {showStatus && (
        <View
          style={[
            styles.status,
            {
              width: currentStatusSize,
              height: currentStatusSize,
              borderRadius: currentStatusSize / 2,
              backgroundColor: statusColors[status],
              borderColor: theme.background,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  border: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    backgroundColor: '#1e293b',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#ffffff',
    fontWeight: '600',
  },
  status: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});