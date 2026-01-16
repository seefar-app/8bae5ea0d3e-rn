import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInUp,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useStore } from '@/store/useStore';
import { useTheme } from '@/hooks/useTheme';

export function MiniPlayer() {
  const router = useRouter();
  const theme = useTheme();
  const { player, playPause } = useStore();
  const scale = useSharedValue(1);

  if (!player.currentTrack) return null;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePlayPause = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    playPause();
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/player/${player.currentTrack?.id}`);
  };

  const progress = player.duration > 0 ? player.progress / player.duration : 0;

  return (
    <Animated.View entering={FadeInUp.duration(300)} style={styles.container}>
      <BlurView intensity={80} tint="dark" style={styles.blur}>
        <TouchableOpacity
          onPress={handlePress}
          style={styles.content}
          activeOpacity={0.9}
        >
          <View style={styles.progressBar}>
            <LinearGradient
              colors={['#9333ea', '#c026d3']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${progress * 100}%` }]}
            />
          </View>

          <View style={styles.inner}>
            <Image
              source={{ uri: player.currentTrack.cover }}
              style={styles.cover}
              contentFit="cover"
              transition={200}
            />

            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={1}>
                {player.currentTrack.title}
              </Text>
              <Text style={styles.artist} numberOfLines={1}>
                {player.currentTrack.artist}
              </Text>
            </View>

            <View style={styles.controls}>
              <TouchableOpacity onPress={handlePlayPause} style={styles.playButton}>
                <Animated.View style={animatedStyle}>
                  <LinearGradient
                    colors={['#9333ea', '#c026d3']}
                    style={styles.playButtonGradient}
                  >
                    <Ionicons
                      name={player.status === 'playing' ? 'pause' : 'play'}
                      size={20}
                      color="#ffffff"
                    />
                  </LinearGradient>
                </Animated.View>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 90,
    left: 12,
    right: 12,
    borderRadius: 16,
    overflow: 'hidden',
  },
  blur: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  content: {
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
  },
  progressBar: {
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressFill: {
    height: '100%',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  cover: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  artist: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 2,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    padding: 4,
  },
  playButtonGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});