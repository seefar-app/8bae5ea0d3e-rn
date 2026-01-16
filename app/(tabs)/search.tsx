import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { TrackCard } from '@/components/shared/TrackCard';

const genres = [
  { name: 'Pop', color: ['#ec4899', '#f43f5e'], icon: 'musical-notes' },
  { name: 'Hip-Hop', color: ['#8b5cf6', '#a855f7'], icon: 'mic' },
  { name: 'Rock', color: ['#ef4444', '#dc2626'], icon: 'flame' },
  { name: 'Electronic', color: ['#06b6d4', '#0891b2'], icon: 'pulse' },
  { name: 'R&B', color: ['#f59e0b', '#d97706'], icon: 'heart' },
  { name: 'Jazz', color: ['#10b981', '#059669'], icon: 'musical-note' },
];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { searchQuery, setSearchQuery, performSearch, searchResults, tracks, artists, playlists } =
    useStore();
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback(
    (text: string) => {
      setSearchQuery(text);
      if (text.length > 0) {
        setIsSearching(true);
        performSearch(text);
      } else {
        setIsSearching(false);
      }
    },
    [setSearchQuery, performSearch]
  );

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 16, paddingBottom: 180 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <Animated.View
          entering={FadeInDown.duration(600)}
          style={styles.header}
        >
          <Text style={[styles.title, { color: theme.text }]}>Search</Text>
          <View style={[styles.searchContainer, { backgroundColor: theme.surface }]}>
            <Ionicons name="search" size={20} color={theme.textTertiary} />
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder="Songs, artists, playlists..."
              placeholderTextColor={theme.textTertiary}
              value={searchQuery}
              onChangeText={handleSearch}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={clearSearch}>
                <Ionicons name="close-circle" size={20} color={theme.textTertiary} />
              </TouchableOpacity>
            )}
          </View>
        </Animated.View>

        {isSearching && searchResults ? (
          <View style={styles.resultsContainer}>
            {/* Tracks Results */}
            {searchResults.tracks.length > 0 && (
              <Animated.View
                entering={FadeInUp.duration(400)}
                style={styles.section}
              >
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Songs
                </Text>
                <Card variant="default" padding="sm">
                  {searchResults.tracks.slice(0, 4).map((track, index) => (
                    <TrackCard key={track.id} track={track} index={index} />
                  ))}
                </Card>
              </Animated.View>
            )}

            {/* Artists Results */}
            {searchResults.artists.length > 0 && (
              <Animated.View
                entering={FadeInUp.delay(100).duration(400)}
                style={styles.section}
              >
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Artists
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.artistsScroll}
                >
                  {searchResults.artists.map((artist) => (
                    <TouchableOpacity
                      key={artist.id}
                      style={styles.artistCard}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        router.push(`/artist/${artist.id}`);
                      }}
                    >
                      <Avatar source={artist.avatar} name={artist.name} size="xl" />
                      <Text
                        style={[styles.artistName, { color: theme.text }]}
                        numberOfLines={1}
                      >
                        {artist.name}
                      </Text>
                      <Text style={[styles.artistFollowers, { color: theme.textSecondary }]}>
                        {(artist.followerCount / 1000000).toFixed(1)}M followers
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </Animated.View>
            )}

            {/* Playlists Results */}
            {searchResults.playlists.length > 0 && (
              <Animated.View
                entering={FadeInUp.delay(200).duration(400)}
                style={styles.section}
              >
                <Text style={[styles.sectionTitle, { color: theme.text }]}>
                  Playlists
                </Text>
                {searchResults.playlists.map((playlist) => (
                  <TouchableOpacity
                    key={playlist.id}
                    style={[styles.playlistItem, { borderBottomColor: theme.border }]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      router.push(`/playlist/${playlist.id}`);
                    }}
                  >
                    <Image
                      source={{ uri: playlist.cover }}
                      style={styles.playlistCover}
                      contentFit="cover"
                    />
                    <View style={styles.playlistInfo}>
                      <Text style={[styles.playlistName, { color: theme.text }]}>
                        {playlist.name}
                      </Text>
                      <Text style={[styles.playlistDetails, { color: theme.textSecondary }]}>
                        {playlist.tracks.length} tracks • {playlist.owner.username}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={theme.textTertiary}
                    />
                  </TouchableOpacity>
                ))}
              </Animated.View>
            )}

            {/* No Results */}
            {searchResults.tracks.length === 0 &&
              searchResults.artists.length === 0 &&
              searchResults.playlists.length === 0 && (
                <View style={styles.emptyState}>
                  <Ionicons
                    name="search-outline"
                    size={64}
                    color={theme.textTertiary}
                  />
                  <Text style={[styles.emptyTitle, { color: theme.text }]}>
                    No results found
                  </Text>
                  <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                    Try searching for something else
                  </Text>
                </View>
              )}
          </View>
        ) : (
          <>
            {/* Browse Genres */}
            <Animated.View
              entering={FadeInDown.delay(100).duration(600)}
              style={styles.section}
            >
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Browse by Genre
              </Text>
              <View style={styles.genreGrid}>
                {genres.map((genre, index) => (
                  <TouchableOpacity
                    key={genre.name}
                    style={styles.genreCard}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      handleSearch(genre.name);
                    }}
                  >
                    <LinearGradient
                      colors={genre.color}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.genreGradient}
                    >
                      <Ionicons
                        name={genre.icon as any}
                        size={24}
                        color="#ffffff"
                      />
                      <Text style={styles.genreName}>{genre.name}</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </Animated.View>

            {/* Top Artists */}
            <Animated.View
              entering={FadeInDown.delay(200).duration(600)}
              style={styles.section}
            >
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Top Artists
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.artistsScroll}
              >
                {artists.map((artist) => (
                  <TouchableOpacity
                    key={artist.id}
                    style={styles.artistCard}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      router.push(`/artist/${artist.id}`);
                    }}
                  >
                    <Avatar source={artist.avatar} name={artist.name} size="xl" border />
                    <Text
                      style={[styles.artistName, { color: theme.text }]}
                      numberOfLines={1}
                    >
                      {artist.name}
                    </Text>
                    <Text style={[styles.artistFollowers, { color: theme.textSecondary }]}>
                      {(artist.followerCount / 1000000).toFixed(1)}M followers
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </Animated.View>

            {/* Trending Now */}
            <Animated.View
              entering={FadeInDown.delay(300).duration(600)}
              style={styles.section}
            >
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Trending Now
              </Text>
              <Card variant="default" padding="sm">
                {tracks.slice(0, 5).map((track, index) => (
                  <TrackCard key={track.id} track={track} index={index} />
                ))}
              </Card>
            </Animated.View>
          </>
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
    paddingHorizontal: 20,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 52,
    borderRadius: 16,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  genreGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  genreCard: {
    width: '47%',
    height: 88,
    borderRadius: 16,
    overflow: 'hidden',
  },
  genreGradient: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  genreName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  artistsScroll: {
    paddingRight: 20,
  },
  artistCard: {
    alignItems: 'center',
    marginRight: 20,
    width: 100,
  },
  artistName: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  artistFollowers: {
    fontSize: 12,
    marginTop: 2,
    textAlign: 'center',
  },
  resultsContainer: {},
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  playlistCover: {
    width: 56,
    height: 56,
    borderRadius: 8,
  },
  playlistInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  playlistName: {
    fontSize: 15,
    fontWeight: '600',
  },
  playlistDetails: {
    fontSize: 13,
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    marginTop: 4,
  },
});