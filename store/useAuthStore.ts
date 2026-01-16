import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, username: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const mockUser: User = {
  id: 'u1',
  email: 'user@sonicwave.com',
  username: 'musiclover',
  avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  bio: 'Music enthusiast | Playlist curator | Always discovering new sounds 🎵',
  premium: true,
  followingCount: 234,
  followersCount: 567,
  totalListeningHours: 1234,
  createdAt: new Date('2023-06-15'),
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({
      user: { ...mockUser, email },
      isAuthenticated: true,
      isLoading: false,
    });
  },

  signup: async (email: string, password: string, username: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    set({
      user: { ...mockUser, email, username },
      isAuthenticated: true,
      isLoading: false,
    });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: (updates) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    })),
}));