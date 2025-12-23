import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type User = {
  id: string,
  firstName: string,
  lastName: string,
  email: string,
  image: string | null,
  createdAt: string,
  updatedAt: string,
  role: string | null,
  organization_type: string | null,
  brandId: string | null,
  agencyId: string | null
}
type AuthState = {
  accessToken: string | null
  refreshToken: string | null
  user: User | null
  isLoggin: boolean
  isPending: boolean
  setTokens: (tokens: { accessToken: string; refreshToken: string }) => void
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

      setUser: (data: User) => {
        set({ user: data, isLoggin: true })
      },
      clearTokens: () =>
        set({ accessToken: null, refreshToken: null, user: null, isLoggin: false }),
    }),
    {
      name: 'auth-storage',
      onRehydrateStorage: () => (state) => {
        if (state && state?.refreshToken !== null ) {
          state.isPending = true;
        }
      },
    }
  )
)