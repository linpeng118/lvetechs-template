import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar: string
  roles: string[]
}

interface UserState {
  token: string
  userInfo: UserInfo | null
  isLoggedIn: boolean
  setToken: (val: string) => void
  setUserInfo: (info: UserInfo) => void
  logout: () => void
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      token: '',
      userInfo: null,
      isLoggedIn: false,

      setToken: (val) => set({ token: val, isLoggedIn: !!val }),

      setUserInfo: (info) => set({ userInfo: info }),

      logout: () => set({ token: '', userInfo: null, isLoggedIn: false })
    }),
    {
      name: 'user-store',
      partialize: (state) => ({ token: state.token })
    }
  )
)

