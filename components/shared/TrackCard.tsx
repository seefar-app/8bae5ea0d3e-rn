import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInRight,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Track } from '@/types';
import { useStore } from '@/store/useStore';
import { useTheme } from '@/hooks/useTheme';

interface TrackCardProps {
  track: Track;
  index?: number;
  showArtist?: boolean;
  variant?: 'list' | 'compact';
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export function TrackCard({
  track,
  index = 0,
  showArtist = true,
  variant = 'list',
}: TrackCardProps) {
  const theme = useTheme();
  const { setCurrentTrack, toggleLike, player } = useStore();
  const scale = useSharedValue(1);

  const isPlaying = player.currentTrack?.id === track.id;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCurrentTrack(track);
  };

  const handleLike = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    toggleLike(track.id);
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (variant === 'compact') {
    return (
      <AnimatedTouchable
        entering={FadeInRight.delay(index * 50).duration(300)}
        onPress={handlePress}
        style={[styles.compactContainer, { backgroundColor: theme.card }]}
        activeOpacity={0.8}
      >
        <Image
          source={{ uri: track.cover }}
          style={styles.compactCover}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.compactOverlay}>
          {isPlaying && (
            <View style={styles.playingIndicator}>
              <Ionicons name="musical-notes" size={16} color="#ffffff" />
            </View>
          )}
        </View>
        <View style={styles.compactInfo}>
          <Text style={[styles.compactTitle, { color: theme.text }]} numberOfLines={1}>
            {track.title}
          </Text>
          <Text style={[styles.compactArtist, { color: theme.textSecondary }]} numberOfLines={1}>
            {track.artist}
          </Text>
        </View>
      </AnimatedTouchable>
    );
  }

  return (
    <AnimatedTouchable
      entering={FadeInRight.delay(index * 50).duration(300)}
      onPress={handlePress}
      onPressIn={() => (scale.value = withSpring(0.98))}
      onPressOut={() => (scale.value = withSpring(1))}
      style={[animatedStyle, styles.container]}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: track.cover }}
        style={styles.cover}
        contentFit="cover"
        transition={200}
      />

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text
            style={[
              styles.title,
              { color: isPlaying ? theme.primary : theme.text },
            ]}
            numberOfLines={1}
          >
            {track.title}
          </Text>
          {track.explicit && (
            <View style={[styles.explicit, { backgroundColor: theme.textTertiary }]}>
              <Text style={styles.explicitText}>E</Text>
            </View>
          )}
        </View>
        {showArtist && (
          <Text style={[styles.artist, { color: theme.textSecondary }]} numberOfLines={1}>
            {track.artist}
          </Text>
        )}
      </View>

      <View style={styles.actions}>
        <Text style={[styles.duration, { color: theme.textTertiary }]}>
          {formatDuration(track.duration)}
        </Text>
        <TouchableOpacity onPress={handleLike} style={styles.likeButton}>
          <Ionicons
            name={track.isLiked ? 'heart' : 'heart-outline'}
            size={22}
            color={track.isLiked ? theme.primary : theme.textTertiary}
          />
        </TouchableOpacity>
      </View>
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  cover: {
    width: 56,
    height: 56,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  explicit: {
    marginLeft: 6,
    paddingHorizontal: 4,
    paddingVertical: 1,
    borderRadius: 3,
  },
  explicitText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#020617',
  },
  artist: {
    fontSize: 13,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duration: {
    fontSize: 12,
    marginRight: 8,
  },
  likeButton: {
    padding: 8,
  },
  compactContainer: {
    width: 140,
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
  compactCover: {
    width: '100%',
    height: 140,
  },
  compactOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playingIndicator: {
    backgroundColor: 'rgba(147, 51, 234, 0.9)',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactInfo: {
    padding: 10,
  },
  compactTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  compactArtist: {
    fontSize: 11,
    marginTop: 2,
  },
});