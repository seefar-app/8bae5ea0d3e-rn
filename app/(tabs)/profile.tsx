import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const settingsItems = [
  { id: 'audio', icon: 'headset', title: 'Audio Quality', value: 'High (320kbps)' },
  { id: 'download', icon: 'download', title: 'Download Quality', value: 'High' },
  { id: 'notifications', icon: 'notifications', title: 'Notifications', value: 'On' },
  { id: 'equalizer', icon: 'options', title: 'Equalizer', value: 'Custom' },
  { id: 'crossfade', icon: 'swap-horizontal', title: 'Crossfade', value: '5s' },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { user, logout } = useAuthStore();
  const { playlists, tracks } = useStore();

  const likedTracks = tracks.filter((t) => t.isLiked);
  const userPlaylists = playlists.slice(0, 2);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  const stats = [
    { label: 'Listening Hours', value: user?.totalListeningHours || 0 },
    { label: 'Following', value: user?.followingCount || 0 },
    { label: 'Followers', value: user?.followersCount || 0 },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top, paddingBottom: 180 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <LinearGradient
          colors={['#9333ea', '#7c3aed', theme.background]}
          style={styles.headerGradient}
        >
          <Animated.View
            entering={FadeInDown.duration(600)}
            style={styles.profileHeader}
          >
            <Avatar
              source={user?.avatar}
              name={user?.username}
              size="xl"
              border
            />
            <View style={styles.profileInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.username}>{user?.username || 'Guest'}</Text>
                {user?.premium && <Badge label="PRO" variant="premium" size="sm" />}
              </View>
              <Text style={styles.bio} numberOfLines={2}>
                {user?.bio || 'Music enthusiast'}
              </Text>
            </View>
          </Animated.View>

          {/* Stats */}
          <Animated.View
            entering={FadeInDown.delay(100).duration(600)}
            style={styles.statsContainer}
          >
            {stats.map((stat, index) => (
              <View key={stat.label} style={styles.statItem}>
                <Text style={styles.statValue}>
                  {stat.value >= 1000
                    ? `${(stat.value / 1000).toFixed(1)}K`
                    : stat.value}
                </Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(200).duration(600)}
            style={styles.actionButtons}
          >
            <Button
              title="Edit Profile"
              variant="outline"
              size="sm"
              onPress={() => {}}
            />
            <Button
              title="Share Profile"
              variant="ghost"
              size="sm"
              icon={<Ionicons name="share-outline" size={16} color={theme.primary} />}
              onPress={() => {}}
            />
          </Animated.View>
        </LinearGradient>

        {/* Liked Songs */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(600)}
          style={styles.section}
        >
          <TouchableOpacity style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <LinearGradient
                colors={['#9333ea', '#c026d3']}
                style={styles.likedIcon}
              >
                <Ionicons name="heart" size={20} color="#ffffff" />
              </LinearGradient>
              <View>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Liked Songs
                </Text>
                <Text style={[styles.sectionSubtitle, { color: theme.textSecondary }]}>
                  {likedTracks.length} songs
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
          </TouchableOpacity>
        </Animated.View>

        {/* Your Playlists */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(600)}
          style={styles.section}
        >
          <View style={styles.sectionHeaderSimple}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>
              Your Playlists
            </Text>
            <TouchableOpacity>
              <Text style={[styles.seeAll, { color: theme.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.playlistsScroll}
          >
            {/* Create Playlist Card */}
            <TouchableOpacity
              style={[styles.createPlaylistCard, { backgroundColor: theme.surface }]}
            >
              <View style={[styles.createIcon, { backgroundColor: theme.primary }]}>
                <Ionicons name="add" size={28} color="#ffffff" />
              </View>
              <Text style={[styles.createText, { color: theme.text }]}>
                Create Playlist
              </Text>
            </TouchableOpacity>

            {userPlaylists.map((playlist) => (
              <TouchableOpacity
                key={playlist.id}
                style={styles.playlistCard}
                onPress={() => router.push(`/playlist/${playlist.id}`)}
              >
                <Image
                  source={{ uri: playlist.cover }}
                  style={styles.playlistCover}
                  contentFit="cover"
                />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.9)']}
                  style={styles.playlistOverlay}
                >
                  <Text style={styles.playlistName} numberOfLines={1}>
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

        {/* Settings */}
        <Animated.View
          entering={FadeInDown.delay(500).duration(600)}
          style={styles.section}
        >
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Settings</Text>
          <Card variant="default" padding="none">
            {settingsItems.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.settingItem,
                  index !== settingsItems.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: theme.border,
                  },
                ]}
              >
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: theme.surface }]}>
                    <Ionicons name={item.icon as any} size={20} color={theme.primary} />
                  </View>
                  <Text style={[styles.settingTitle, { color: theme.text }]}>
                    {item.title}
                  </Text>
                </View>
                <View style={styles.settingRight}>
                  <Text style={[styles.settingValue, { color: theme.textSecondary }]}>
                    {item.value}
                  </Text>
                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={theme.textTertiary}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </Card>
        </Animated.View>

        {/* Account Actions */}
        <Animated.View
          entering={FadeInDown.delay(600).duration(600)}
          style={styles.section}
        >
          <Card variant="default" padding="none">
            <TouchableOpacity style={styles.accountItem}>
              <Ionicons name="help-circle-outline" size={24} color={theme.text} />
              <Text style={[styles.accountText, { color: theme.text }]}>
                Help & Support
              </Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={theme.textTertiary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem}>
              <Ionicons name="document-text-outline" size={24} color={theme.text} />
              <Text style={[styles.accountText, { color: theme.text }]}>
                Terms & Privacy
              </Text>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={theme.textTertiary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.accountItem} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={24} color={theme.error} />
              <Text style={[styles.accountText, { color: theme.error }]}>
                Log Out
              </Text>
              <Ionicons name="chevron-forward" size={18} color={theme.error} />
            </TouchableOpacity>
          </Card>
        </Animated.View>

        <Text style={[styles.version, { color: theme.textTertiary }]}>
          SonicWave v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {},
  headerGradient: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  username: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
  },
  bio: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  likedIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderSimple: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  sectionSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  playlistsScroll: {
    paddingRight: 20,
  },
  createPlaylistCard: {
    width: 140,
    height: 180,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  createIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  createText: {
    fontSize: 14,
    fontWeight: '600',
  },
  playlistCard: {
    width: 140,
    height: 180,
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
    paddingTop: 32,
  },
  playlistName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  playlistTracks: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  settingValue: {
    fontSize: 14,
  },
  accountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  accountText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 32,
    marginBottom: 20,
  },
});