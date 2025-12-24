import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TUser } from '../types'
import type { TSubscriptionUser } from '@/features/billing/types'




type AuthState = {
  accessToken: string | null
  refreshToken: string | null
  user: TUser | null
  subscription: TSubscriptionUser | null
  isLoggin: boolean
  isPending: boolean
  setTokens: (tokens: { accessToken: string; refreshToken: string }) => void
  setUser: (data: TUser) => void
  setSubscription: (data: TSubscriptionUser) => void
  setIsPending: (val: boolean) => void
  clearTokens: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      subscription: null,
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
      setSubscription: (data: TSubscriptionUser) => {
        set({ subscription: data })
      },
      clearTokens: () => {
        useAuthStore.persist.clearStorage();
        set({ accessToken: null, refreshToken: null, user: null, isLoggin: false, subscription: null });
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