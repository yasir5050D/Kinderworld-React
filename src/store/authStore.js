import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi } from '../admin/api/adminApi';
import { AUTH_STORAGE_KEY } from '../admin/api/axiosClient';

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      expiresAtUtc: null,
      isAuthenticated: false,
      async login(credentials) {
        const response = await authApi.login(credentials);

        set({
          token: response.token,
          user: response.user,
          expiresAtUtc: response.expiresAtUtc,
          isAuthenticated: true,
        });

        return response;
      },
      logout() {
        set({
          token: null,
          user: null,
          expiresAtUtc: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: AUTH_STORAGE_KEY,
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        expiresAtUtc: state.expiresAtUtc,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
