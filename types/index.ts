export interface User {
  id: string;
  email: string;
  username: string;
  avatar: string;
  bio: string;
  premium: boolean;
  followingCount: number;
  followersCount: number;
  totalListeningHours: number;
  createdAt: Date;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  album: string;
  albumId: string;
  duration: number;
  releaseDate: string;
  cover: string;
  audioUrl: string;
  genre: string;
  explicit: boolean;
  playCount: number;
  isLiked: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  owner: User;
  tracks: Track[];
  isCollaborative: boolean;
  isPublic: boolean;
  createdAt: Date;
  followers: number;
  cover: string;
}

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  followerCount: number;
  monthlyListeners: number;
  topTracks: Track[];
  albums: Album[];
  relatedArtists: Artist[];
  isFollowing: boolean;
}

export interface Album {
  id: string;
  name: string;
  artist: string;
  artistId: string;
  cover: string;
  releaseDate: string;
  tracks: Track[];
  totalDuration: number;
}

export interface PlaybackSession {
  id: string;
  userId: string;
  trackId: string;
  startTime: Date;
  endTime?: Date;
  pauseCount: number;
  skipped: boolean;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  targetListeningHours: number;
  participants: User[];
  leaderboard: LeaderboardEntry[];
  cover: string;
  isJoined: boolean;
}

export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar: string;
  listeningHours: number;
  rank: number;
}

export interface UserActivity {
  id: string;
  user: User;
  type: 'now_playing' | 'liked' | 'playlist_created' | 'followed_artist';
  track?: Track;
  playlist?: Playlist;
  artist?: Artist;
  timestamp: Date;
}

export interface Friendship {
  id: string;
  userId: string;
  friendId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}

export type PlaybackStatus = 'playing' | 'paused' | 'stopped' | 'buffering';

export interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  status: PlaybackStatus;
  progress: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: 'off' | 'track' | 'queue';
}

export interface SearchResults {
  tracks: Track[];
  artists: Artist[];
  playlists: Playlist[];
  albums: Album[];
}