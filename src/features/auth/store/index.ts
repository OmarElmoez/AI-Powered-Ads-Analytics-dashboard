import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TUser } from '../types'
import { useBrandStore } from '@/features/brands/store'

type AuthState = {
  accessToken: string | null
  refreshToken: string | null
  user: TUser | null
  isLoggin: boolean
  isPending: boolean
  setTokens: (tokens: { accessToken: string; refreshToken: string }) => void
  setUser: (data: TUser) => void
  setIsPending: (val: boolean) => void
  clearTokens: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      isLoggin: false,
      isPending: false,
      setTokens: ({ accessToken, refreshToken }) =>
        set({ accessToken, refreshToken }),

      setUser: (data: TUser) => {
        set({ user: data, isLoggin: true })
      },

      setIsPending: (val: boolean) => {
        set({ isPending: val })
      },
      clearTokens: () => {
        useAuthStore.persist.clearStorage();
        useBrandStore.getState().resetBrandConnection();
        set({ accessToken: null, refreshToken: null, user: null, isLoggin: false });
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken
      }),
      onRehydrateStorage: () => (state) => {
        if (state && state?.refreshToken !== null) {
          state.setIsPending(true);
        }
      },
    }
  )
)