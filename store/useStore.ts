import { create } from 'zustand';
import {
  Track,
  Playlist,
  Artist,
  User,
  UserActivity,
  Challenge,
  PlayerState,
  SearchResults,
} from '@/types';

const mockTracks: Track[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Luna Nova',
    artistId: 'a1',
    album: 'Starlight',
    albumId: 'al1',
    duration: 234,
    releaseDate: '2024-01-15',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
    audioUrl: 'https://example.com/track1.mp3',
    genre: 'Electronic',
    explicit: false,
    playCount: 2345678,
    isLiked: true,
  },
  {
    id: '2',
    title: 'Electric Pulse',
    artist: 'Neon Riders',
    artistId: 'a2',
    album: 'Circuit Break',
    albumId: 'al2',
    duration: 198,
    releaseDate: '2024-02-20',
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
    audioUrl: 'https://example.com/track2.mp3',
    genre: 'Synthwave',
    explicit: false,
    playCount: 1876543,
    isLiked: false,
  },
  {
    id: '3',
    title: 'Velvet Shadows',
    artist: 'The Echoes',
    artistId: 'a3',
    album: 'Whispers',
    albumId: 'al3',
    duration: 267,
    releaseDate: '2024-03-10',
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400',
    audioUrl: 'https://example.com/track3.mp3',
    genre: 'Indie',
    explicit: false,
    playCount: 987654,
    isLiked: true,
  },
  {
    id: '4',
    title: 'Cosmic Voyage',
    artist: 'Aurora Skies',
    artistId: 'a4',
    album: 'Infinity',
    albumId: 'al4',
    duration: 312,
    releaseDate: '2024-01-28',
    cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400',
    audioUrl: 'https://example.com/track4.mp3',
    genre: 'Ambient',
    explicit: false,
    playCount: 3456789,
    isLiked: false,
  },
  {
    id: '5',
    title: 'Urban Nights',
    artist: 'Metro Sound',
    artistId: 'a5',
    album: 'City Lights',
    albumId: 'al5',
    duration: 189,
    releaseDate: '2024-02-14',
    cover: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400',
    audioUrl: 'https://example.com/track5.mp3',
    genre: 'Hip-Hop',
    explicit: true,
    playCount: 4567890,
    isLiked: true,
  },
  {
    id: '6',
    title: 'Sunrise Melody',
    artist: 'Dawn Collective',
    artistId: 'a6',
    album: 'New Beginnings',
    albumId: 'al6',
    duration: 245,
    releaseDate: '2024-03-01',
    cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400',
    audioUrl: 'https://example.com/track6.mp3',
    genre: 'Pop',
    explicit: false,
    playCount: 2134567,
    isLiked: false,
  },
];

const mockArtists: Artist[] = [
  {
    id: 'a1',
    name: 'Luna Nova',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    bio: 'Electronic music producer known for ethereal soundscapes and captivating live performances.',
    followerCount: 2345678,
    monthlyListeners: 1234567,
    topTracks: mockTracks.filter((t) => t.artistId === 'a1'),
    albums: [],
    relatedArtists: [],
    isFollowing: true,
  },
  {
    id: 'a2',
    name: 'Neon Riders',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    bio: 'Synthwave duo bringing 80s nostalgia to modern dance floors.',
    followerCount: 1876543,
    monthlyListeners: 987654,
    topTracks: mockTracks.filter((t) => t.artistId === 'a2'),
    albums: [],
    relatedArtists: [],
    isFollowing: false,
  },
  {
    id: 'a3',
    name: 'The Echoes',
    avatar: 'https://randomuser.me/api/portraits/women/67.jpg',
    bio: 'Indie band creating atmospheric and emotionally resonant music.',
    followerCount: 987654,
    monthlyListeners: 567890,
    topTracks: mockTracks.filter((t) => t.artistId === 'a3'),
    albums: [],
    relatedArtists: [],
    isFollowing: true,
  },
  {
    id: 'a4',
    name: 'Aurora Skies',
    avatar: 'https://randomuser.me/api/portraits/men/22.jpg',
    bio: 'Ambient music artist crafting sonic journeys through space and time.',
    followerCount: 3456789,
    monthlyListeners: 2345678,
    topTracks: mockTracks.filter((t) => t.artistId === 'a4'),
    albums: [],
    relatedArtists: [],
    isFollowing: false,
  },
];

const mockPlaylists: Playlist[] = [
  {
    id: 'p1',
    name: 'Night Drive Vibes',
    description: 'Perfect for late night cruising through the city',
    owner: {
      id: 'u1',
      email: 'user@example.com',
      username: 'musiclover',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: '',
      premium: true,
      followingCount: 234,
      followersCount: 567,
      totalListeningHours: 1234,
      createdAt: new Date(),
    },
    tracks: mockTracks.slice(0, 4),
    isCollaborative: true,
    isPublic: true,
    createdAt: new Date('2024-01-15'),
    followers: 12345,
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400',
  },
  {
    id: 'p2',
    name: 'Focus Flow',
    description: 'Concentration boosting beats for deep work sessions',
    owner: {
      id: 'u2',
      email: 'alex@example.com',
      username: 'alexbeats',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      bio: '',
      premium: true,
      followingCount: 156,
      followersCount: 890,
      totalListeningHours: 2567,
      createdAt: new Date(),
    },
    tracks: mockTracks.slice(2, 6),
    isCollaborative: false,
    isPublic: true,
    createdAt: new Date('2024-02-01'),
    followers: 8765,
    cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
  },
  {
    id: 'p3',
    name: 'Weekend Party Mix',
    description: 'Get the party started with these bangers',
    owner: {
      id: 'u3',
      email: 'sarah@example.com',
      username: 'sarahbeats',
      avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
      bio: '',
      premium: false,
      followingCount: 345,
      followersCount: 678,
      totalListeningHours: 890,
      createdAt: new Date(),
    },
    tracks: mockTracks.slice(1, 5),
    isCollaborative: true,
    isPublic: true,
    createdAt: new Date('2024-02-20'),
    followers: 23456,
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400',
  },
];

const mockActivities: UserActivity[] = [
  {
    id: 'act1',
    user: {
      id: 'u2',
      email: 'alex@example.com',
      username: 'alexbeats',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      bio: '',
      premium: true,
      followingCount: 156,
      followersCount: 890,
      totalListeningHours: 2567,
      createdAt: new Date(),
    },
    type: 'now_playing',
    track: mockTracks[0],
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: 'act2',
    user: {
      id: 'u3',
      email: 'sarah@example.com',
      username: 'sarahbeats',
      avatar: 'https://randomuser.me/api/portraits/women/28.jpg',
      bio: '',
      premium: false,
      followingCount: 345,
      followersCount: 678,
      totalListeningHours: 890,
      createdAt: new Date(),
    },
    type: 'liked',
    track: mockTracks[2],
    timestamp: new Date(Date.now() - 3600000),
  },
  {
    id: 'act3',
    user: {
      id: 'u4',
      email: 'mike@example.com',
      username: 'mikemix',
      avatar: 'https://randomuser.me/api/portraits/men/56.jpg',
      bio: '',
      premium: true,
      followingCount: 234,
      followersCount: 456,
      totalListeningHours: 1567,
      createdAt: new Date(),
    },
    type: 'playlist_created',
    playlist: mockPlaylists[0],
    timestamp: new Date(Date.now() - 7200000),
  },
  {
    id: 'act4',
    user: {
      id: 'u5',
      email: 'emma@example.com',
      username: 'emmavibes',
      avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
      bio: '',
      premium: true,
      followingCount: 567,
      followersCount: 1234,
      totalListeningHours: 3456,
      createdAt: new Date(),
    },
    type: 'now_playing',
    track: mockTracks[4],
    timestamp: new Date(Date.now() - 60000),
  },
];

const mockChallenges: Challenge[] = [
  {
    id: 'c1',
    name: 'March Madness',
    description: 'Listen to 50 hours this month to win exclusive rewards!',
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-03-31'),
    targetListeningHours: 50,
    participants: [],
    leaderboard: [
      {
        userId: 'u2',
        username: 'alexbeats',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        listeningHours: 45,
        rank: 1,
      },
      {
        userId: 'u5',
        username: 'emmavibes',
        avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
        listeningHours: 42,
        rank: 2,
      },
      {
        userId: 'u1',
        username: 'musiclover',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        listeningHours: 38,
        rank: 3,
      },
    ],
    cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800',
    isJoined: true,
  },
  {
    id: 'c2',
    name: 'Genre Explorer',
    description: 'Discover 10 new genres this week!',
    startDate: new Date('2024-03-15'),
    endDate: new Date('2024-03-22'),
    targetListeningHours: 20,
    participants: [],
    leaderboard: [],
    cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800',
    isJoined: false,
  },
];

interface StoreState {
  // Player State
  player: PlayerState;
  setCurrentTrack: (track: Track) => void;
  playPause: () => void;
  nextTrack: () => void;
  previousTrack: () => void;
  setProgress: (progress: number) => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  addToQueue: (track: Track) => void;
  removeFromQueue: (trackId: string) => void;
  toggleLike: (trackId: string) => void;

  // Data
  tracks: Track[];
  playlists: Playlist[];
  artists: Artist[];
  activities: UserActivity[];
  challenges: Challenge[];

  // Search
  searchQuery: string;
  searchResults: SearchResults | null;
  setSearchQuery: (query: string) => void;
  performSearch: (query: string) => void;

  // Actions
  getTrackById: (id: string) => Track | undefined;
  getArtistById: (id: string) => Artist | undefined;
  getPlaylistById: (id: string) => Playlist | undefined;
  followArtist: (artistId: string) => void;
  joinChallenge: (challengeId: string) => void;
}

export const useStore = create<StoreState>((set, get) => ({
  // Player State
  player: {
    currentTrack: null,
    queue: [],
    status: 'stopped',
    progress: 0,
    duration: 0,
    volume: 1,
    shuffle: false,
    repeat: 'off',
  },

  setCurrentTrack: (track) =>
    set((state) => ({
      player: {
        ...state.player,
        currentTrack: track,
        status: 'playing',
        progress: 0,
        duration: track.duration,
      },
    })),

  playPause: () =>
    set((state) => ({
      player: {
        ...state.player,
        status: state.player.status === 'playing' ? 'paused' : 'playing',
      },
    })),

  nextTrack: () => {
    const { player, tracks } = get();
    if (player.currentTrack) {
      const currentIndex = tracks.findIndex(
        (t) => t.id === player.currentTrack?.id
      );
      const nextIndex = (currentIndex + 1) % tracks.length;
      set({
        player: {
          ...player,
          currentTrack: tracks[nextIndex],
          progress: 0,
          duration: tracks[nextIndex].duration,
          status: 'playing',
        },
      });
    }
  },

  previousTrack: () => {
    const { player, tracks } = get();
    if (player.currentTrack) {
      const currentIndex = tracks.findIndex(
        (t) => t.id === player.currentTrack?.id
      );
      const prevIndex = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1;
      set({
        player: {
          ...player,
          currentTrack: tracks[prevIndex],
          progress: 0,
          duration: tracks[prevIndex].duration,
          status: 'playing',
        },
      });
    }
  },

  setProgress: (progress) =>
    set((state) => ({
      player: { ...state.player, progress },
    })),

  toggleShuffle: () =>
    set((state) => ({
      player: { ...state.player, shuffle: !state.player.shuffle },
    })),

  cycleRepeat: () =>
    set((state) => {
      const modes: ('off' | 'track' | 'queue')[] = ['off', 'track', 'queue'];
      const currentIndex = modes.indexOf(state.player.repeat);
      const nextIndex = (currentIndex + 1) % modes.length;
      return {
        player: { ...state.player, repeat: modes[nextIndex] },
      };
    }),

  addToQueue: (track) =>
    set((state) => ({
      player: { ...state.player, queue: [...state.player.queue, track] },
    })),

  removeFromQueue: (trackId) =>
    set((state) => ({
      player: {
        ...state.player,
        queue: state.player.queue.filter((t) => t.id !== trackId),
      },
    })),

  toggleLike: (trackId) =>
    set((state) => ({
      tracks: state.tracks.map((t) =>
        t.id === trackId ? { ...t, isLiked: !t.isLiked } : t
      ),
    })),

  // Data
  tracks: mockTracks,
  playlists: mockPlaylists,
  artists: mockArtists,
  activities: mockActivities,
  challenges: mockChallenges,

  // Search
  searchQuery: '',
  searchResults: null,

  setSearchQuery: (query) => set({ searchQuery: query }),

  performSearch: (query) => {
    const { tracks, artists, playlists } = get();
    const lowQuery = query.toLowerCase();
    set({
      searchResults: {
        tracks: tracks.filter(
          (t) =>
            t.title.toLowerCase().includes(lowQuery) ||
            t.artist.toLowerCase().includes(lowQuery)
        ),
        artists: artists.filter((a) =>
          a.name.toLowerCase().includes(lowQuery)
        ),
        playlists: playlists.filter(
          (p) =>
            p.name.toLowerCase().includes(lowQuery) ||
            p.description.toLowerCase().includes(lowQuery)
        ),
        albums: [],
      },
    });
  },

  // Actions
  getTrackById: (id) => get().tracks.find((t) => t.id === id),
  getArtistById: (id) => get().artists.find((a) => a.id === id),
  getPlaylistById: (id) => get().playlists.find((p) => p.id === id),

  followArtist: (artistId) =>
    set((state) => ({
      artists: state.artists.map((a) =>
        a.id === artistId
          ? {
              ...a,
              isFollowing: !a.isFollowing,
              followerCount: a.isFollowing
                ? a.followerCount - 1
                : a.followerCount + 1,
            }
          : a
      ),
    })),

  joinChallenge: (challengeId) =>
    set((state) => ({
      challenges: state.challenges.map((c) =>
        c.id === challengeId ? { ...c, isJoined: !c.isJoined } : c
      ),
    })),
}));