import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TrackCard } from '@/components/shared/TrackCard';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { user } = useAuthStore();
  const { tracks, playlists, challenges, setCurrentTrack, joinChallenge } = useStore();
  const [refreshing, setRefreshing] = React.useState(false);
  const pulseAnim = useSharedValue(1);

  useEffect(() => {
    pulseAnim.value = withRepeat(
      withTiming(1.1, { duration: 1000 }),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseAnim.value }],
  }));

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const recommendedTracks = tracks.slice(0, 4);
  const recentlyPlayed = tracks.slice(2, 6);
  const activeChallenge = challenges.find((c) => c.isJoined);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top, paddingBottom: 180 },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.duration(600)}
          style={styles.header}
        >
          <LinearGradient
            colors={['#9333ea', '#7c3aed', theme.background]}
            style={styles.headerGradient}
          >
            <View style={styles.headerContent}>
              <View>
                <Text style={styles.greeting}>{getGreeting()}</Text>
                <Text style={styles.username}>{user?.username || 'Music Lover'}</Text>
              </View>
              <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
                <Avatar
                  source={user?.avatar}
                  name={user?.username}
                  size="lg"
                  border
                />
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Active Challenge */}
        {activeChallenge && (
          <Animated.View
            entering={FadeInDown.delay(100).duration(600)}
            style={styles.section}
          >
            <TouchableOpacity activeOpacity={0.9}>
              <LinearGradient
                colors={['rgba(147, 51, 234, 0.2)', 'rgba(192, 38, 211, 0.1)']}
                style={styles.challengeCard}
              >
                <View style={styles.challengeHeader}>
                  <Animated.View style={pulseStyle}>
                    <View style={styles.liveIndicator}>
                      <Ionicons name="flame" size={16} color="#ffffff" />
                    </View>
                  </Animated.View>
                  <Badge label="Active Challenge" variant="premium" size="sm" />
                </View>
                <Text style={[styles.challengeName, { color: theme.text }]}>
                  {activeChallenge.name}
                </Text>
                <Text style={[styles.challengeDesc, { color: theme.textSecondary }]}>
                  {activeChallenge.description}
                </Text>
                <View style={styles.challengeProgress}>
                  <View style={[styles.progressBar, { backgroundColor: theme.border }]}>
                    <LinearGradient
                      colors={['#9333ea', '#22d3ee']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[styles.progressFill, { width: '65%' }]}
                    />
                  </View>
                  <Text style={[styles.progressText, { color: theme.textSecondary }]}>
                    32.5 / {activeChallenge.targetListeningHours}h
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* For You Section */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(600)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              For You
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: theme.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {recommendedTracks.map((track, index) => (
              <TrackCard
                key={track.id}
                track={track}
                index={index}
                variant="compact"
              />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Featured Playlists */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(600)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Featured Playlists
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {playlists.map((playlist, index) => (
              <TouchableOpacity
                key={playlist.id}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push(`/playlist/${playlist.id}`);
                }}
                style={styles.playlistCard}
              >
                <Image
                  source={{ uri: playlist.cover }}
                  style={styles.playlistCover}
                  contentFit="cover"
                  transition={200}
                />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.8)']}
                  style={styles.playlistOverlay}
                >
                  <Text style={styles.playlistName} numberOfLines={2}>
                    {playlist.name}
                  </Text>
                  <Text style={styles.playlistTracks}>
                    {playlist.tracks.length} tracks
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Recently Played */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(600)}
          style={styles.section}
        >
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Recently Played
            </Text>
          </View>
          <Card variant="default" padding="sm">
            {recentlyPlayed.map((track, index) => (
              <TrackCard key={track.id} track={track} index={index} />
            ))}
          </Card>
        </Animated.View>

        {/* Join Challenge CTA */}
        {!activeChallenge && challenges.length > 0 && (
          <Animated.View
            entering={FadeInDown.delay(500).duration(600)}
            style={styles.section}
          >
            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                joinChallenge(challenges[1].id);
              }}
            >
              <LinearGradient
                colors={['#9333ea', '#c026d3']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.ctaCard}
              >
                <View style={styles.ctaContent}>
                  <View style={styles.ctaIcon}>
                    <Ionicons name="trophy" size={32} color="#ffffff" />
                  </View>
                  <View style={styles.ctaText}>
                    <Text style={styles.ctaTitle}>Join a Challenge!</Text>
                    <Text style={styles.ctaDesc}>
                      Compete with friends and win rewards
                    </Text>
                  </View>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#ffffff" />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 0,
  },
  header: {
    marginBottom: 8,
  },
  headerGradient: {
    paddingHorizontal: 20,
    paddingBottom: 32,
    paddingTop: 16,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '500',
  },
  username: {
    fontSize: 26,
    fontWeight: '700',
    color: '#ffffff',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  horizontalScroll: {
    paddingRight: 20,
  },
  challengeCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(147, 51, 234, 0.3)',
  },
  challengeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  liveIndicator: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  challengeName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  challengeDesc: {
    fontSize: 14,
    marginBottom: 16,
  },
  challengeProgress: {
    gap: 8,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    textAlign: 'right',
  },
  playlistCard: {
    width: 160,
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 12,
  },
  playlistCover: {
    width: '100%',
    height: '100%',
  },
  playlistOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    paddingTop: 40,
  },
  playlistName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  playlistTracks: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  ctaCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ctaContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  ctaIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  ctaText: {
    flex: 1,
  },
  ctaTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 2,
  },
  ctaDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
});