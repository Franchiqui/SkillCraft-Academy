'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  xp?: number;
  level?: number;
  currentWorld?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
  restoreAuth: () => Promise<void>;
}

// Mock API functions for authentication
const mockAuthAPI = {
  login: async (email: string, password: string): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (email === 'demo@skillcraft.com' && password === 'demo123') {
      return {
        id: 'user_123',
        email: 'demo@skillcraft.com',
        name: 'Demo User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo',
        xp: 750,
        level: 3,
        currentWorld: 'Web Development'
      };
    }
    
    if (email === 'test@skillcraft.com' && password === 'test123') {
      return {
        id: 'user_456',
        email: 'test@skillcraft.com',
        name: 'Test Learner',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Test',
        xp: 250,
        level: 2,
        currentWorld: 'Introduction'
      };
    }
    
    throw new Error('Invalid credentials');
  },
  
  register: async (email: string, password: string, name: string): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      id: `user_${Date.now()}`,
      email,
      name,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
      xp: 0,
      level: 1,
      currentWorld: 'Introduction'
    };
  },
  
  logout: async (): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 200));
  },
  
  restoreSession: async (): Promise<User | null> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // In a real app, this would validate a token or session cookie
    const storedUser = localStorage.getItem('auth-storage');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed.state?.user) {
          return parsed.state.user;
        }
      } catch {
        return null;
      }
    }
    
    return null;
  }
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,

      login: async (email: string, password: string) => {
        try {
          set({ isLoading: true });
          const user = await mockAuthAPI.login(email, password);
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      register: async (email: string, password: string, name: string) => {
        try {
          set({ isLoading: true });
          const user = await mockAuthAPI.register(email, password, name);
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          set({ isLoading: true });
          await mockAuthAPI.logout();
          set({ user: null, isAuthenticated: false, isLoading: false });
        } catch (error) {
          set({ isLoading: false });
          // Still clear local state even if API call fails
          set({ user: null, isAuthenticated: false });
        }
      },

      updateUser: (userData: Partial<User>) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...userData } });
        }
      },

      restoreAuth: async () => {
        try {
          const user = await mockAuthAPI.restoreSession();
          if (user) {
            set({ user, isAuthenticated: true, isLoading: false });
          } else {
            set({ user: null, isAuthenticated: false, isLoading: false });
          }
        } catch {
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      }
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        user: state.user,
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
