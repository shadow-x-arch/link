import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser } from '@/lib/mockAuth'

interface AuthState {
  isSystemInitialized: boolean
  currentUser: AuthUser | null
  selectedHotel: string | null
  setSystemInitialized: (val: boolean) => void
  setCurrentUser: (user: AuthUser | null) => void
  setSelectedHotel: (hotel: string) => void
  logout: () => void
  fullReset: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isSystemInitialized: false,
      currentUser: null,
      selectedHotel: null,
      setSystemInitialized: (val)   => set({ isSystemInitialized: val }),
      setCurrentUser: (user)        => set({ currentUser: user }),
      setSelectedHotel: (hotel)     => set({ selectedHotel: hotel }),
      logout:    () => set({ currentUser: null }),
      fullReset: () => set({ isSystemInitialized: false, currentUser: null, selectedHotel: null }),
    }),
    { name: 'link-hotel-auth' }
  )
)
