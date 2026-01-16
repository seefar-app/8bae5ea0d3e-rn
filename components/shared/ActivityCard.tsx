import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { formatDistanceToNow } from 'date-fns';
import * as Haptics from 'expo-haptics';
import { UserActivity } from '@/types';
import { useStore } from '@/store/useStore';
import { useTheme } from '@/hooks/useTheme';
import { Avatar } from '@/components/ui/Avatar';

interface ActivityCardProps {
  activity: UserActivity;
  index?: number;
}

export function ActivityCard({ activity, index = 0 }: ActivityCardProps) {
  const theme = useTheme();
  const { setCurrentTrack } = useStore();

  const handlePlay = () => {
    if (activity.track) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCurrentTrack(activity.track);
    }
  };

  const getActivityText = () => {
    switch (activity.type) {
      case 'now_playing':
        return 'is listening to';
      case 'liked':
        return 'liked';
      case 'playlist_created':
        return 'created a playlist';
      case 'followed_artist':
        return 'started following';
      default:
        return '';
    }
  };

  const getActivityIcon = () => {
    switch (activity.type) {
      case 'now_playing':
        return 'musical-notes';
      case 'liked':
        return 'heart';
      case 'playlist_created':
        return 'list';
      case 'followed_artist':
        return 'person-add';
      default:
        return 'ellipse';
    }
  };

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 100).duration(400)}
      style={[styles.container, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}
    >
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Avatar source={activity.user.avatar} name={activity.user.username} size="md" />
          <View style={styles.textInfo}>
            <View style={styles.activityRow}>
              <Text style={[styles.username, { color: theme.text }]}>
                {activity.user.username}
              </Text>
              {activity.type === 'now_playing' && (
                <View style={[styles.liveIndicator, { backgroundColor: theme.success }]}>
                  <View style={styles.liveDot} />
                </View>
              )}
            </View>
            <View style={styles.activityTextRow}>
              <Ionicons
                name={getActivityIcon()}
                size={12}
                color={theme.primary}
                style={styles.activityIcon}
              />
              <Text style={[styles.activityText, { color: theme.textSecondary }]}>
                {getActivityText()}
              </Text>
            </View>
          </View>
        </View>
        <Text style={[styles.time, { color: theme.textTertiary }]}>
          {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
        </Text>
      </View>

      {activity.track && (
        <TouchableOpacity
          onPress={handlePlay}
          style={[styles.trackCard, { backgroundColor: theme.surfaceElevated }]}
          activeOpacity={0.8}
        >
          <Image
            source={{ uri: activity.track.cover }}
            style={styles.trackCover}
            contentFit="cover"
            transition={200}
          />
          <View style={styles.trackInfo}>
            <Text style={[styles.trackTitle, { color: theme.text }]} numberOfLines={1}>
              {activity.track.title}
            </Text>
            <Text style={[styles.trackArtist, { color: theme.textSecondary }]} numberOfLines={1}>
              {activity.track.artist}
            </Text>
          </View>
          <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
            <Ionicons name="play-circle" size={40} color={theme.primary} />
          </TouchableOpacity>
        </TouchableOpacity>
      )}

      {activity.playlist && (
        <View style={[styles.playlistCard, { backgroundColor: theme.surfaceElevated }]}>
          <Image
            source={{ uri: activity.playlist.cover }}
            style={styles.playlistCover}
            contentFit="cover"
            transition={200}
          />
          <View style={styles.playlistInfo}>
            <Text style={[styles.playlistTitle, { color: theme.text }]} numberOfLines={1}>
              {activity.playlist.name}
            </Text>
            <Text style={[styles.playlistTracks, { color: theme.textSecondary }]}>
              {activity.playlist.tracks.length} tracks
            </Text>
          </View>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  textInfo: {
    marginLeft: 12,
    flex: 1,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  username: {
    fontSize: 15,
    fontWeight: '600',
  },
  liveIndicator: {
    marginLeft: 8,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ffffff',
  },
  activityTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  activityIcon: {
    marginRight: 4,
  },
  activityText: {
    fontSize: 13,
  },
  time: {
    fontSize: 12,
  },
  trackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  trackCover: {
    width: 52,
    height: 52,
    borderRadius: 8,
  },
  trackInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  trackTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  trackArtist: {
    fontSize: 12,
    marginTop: 2,
  },
  playButton: {
    padding: 4,
  },
  playlistCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
  },
  playlistCover: {
    width: 52,
    height: 52,
    borderRadius: 8,
  },
  playlistInfo: {
    flex: 1,
    marginLeft: 12,
  },
  playlistTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  playlistTracks: {
    fontSize: 12,
    marginTop: 2,
  },
});