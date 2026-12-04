import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserDetails {
  id: string;
  email: string;
  username: string;
}

export interface LoginResponse {
  message: string;
  userDetailsWithoutPassword: UserDetails;
  token: string;
}

interface AuthState {
  user: UserDetails | null;
  token: string | null;
  isAuthenticated: boolean;

  // Actions
  login: (payload: LoginResponse) => void;
  logout: () => void;
  getUserDetails: () => {
    user: UserDetails | null;
    token: string | null;
    isAuthenticated: boolean;
  };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (payload) =>
        set({
          user: payload.userDetailsWithoutPassword,
          token: payload.token,
          isAuthenticated: true,
        }),

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
        // Completely removes 'auth-storage' from localStorage
        useAuthStore.persist.clearStorage();
      },

      getUserDetails: () => {
        const { user, token, isAuthenticated } = get();
        return { user, token, isAuthenticated };
      },
    }),
    {
      name: 'auth-storage', // Uses localStorage by default
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
      onRehydrateStorage: () => (state) => {
        if (state && state.token && state.user) {
          state.isAuthenticated = true;
        }
      },
    }
  )
);