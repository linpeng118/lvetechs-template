import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface UserInfo {
  id: number
  username: string
  nickname: string
  avatar: string
  roles: string[]
  email?: string
  phone?: string
  department?: string
  lastLoginTime?: number
}

export interface LoginHistoryItem {
  time: number
  ip: string
  location?: string
}

interface UserState {
  token: string
  userInfo: UserInfo | null
  /** 是否已登录（由 token 推导，也会被显式维护一份，方便订阅） */
  isLoggedIn: boolean
  /** 登录历史（最近若干次登录） */
  loginHistory: LoginHistoryItem[]

  // ========== 计算相关（通过方法计算，而不是状态字段） ==========
  /** 用户展示名称 */
  getDisplayName: () => string
  /** 用户头像地址 */
  getAvatar: () => string
  /** 是否管理员 */
  getIsAdmin: () => boolean

  // ========== 基础方法 ==========
  setToken: (val: string) => void
  setUserInfo: (info: UserInfo) => void
  updateUserInfo: (updates: Partial<UserInfo>) => void

  addLoginHistory: (ip: string, location?: string) => void

  hasRole: (role: string) => boolean
  addRole: (role: string) => void
  removeRole: (role: string) => void

  logout: () => void

  /** 模拟登录流程（实际项目中可替换为真实接口） */
  login: (username: string, password: string) => Promise<UserInfo>
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      token: '',
      userInfo: null,
      isLoggedIn: false,
      loginHistory: [],

      // 计算相关
      getDisplayName: () => {
        const user = get().userInfo
        return user?.nickname || user?.username || '未登录'
      },

      getAvatar: () => {
        const user = get().userInfo
        return user?.avatar || '/default-avatar.png'
      },

      getIsAdmin: () => {
        const user = get().userInfo
        return user?.roles?.includes('admin') ?? false
      },

      // 基础方法
      setToken: (val) => set({ token: val, isLoggedIn: !!val }),

      setUserInfo: (info) =>
        set(() => ({
          userInfo: {
            ...info,
            lastLoginTime: info.lastLoginTime ?? Date.now()
          }
        })),

      updateUserInfo: (updates) =>
        set((state) =>
          state.userInfo
            ? {
                userInfo: {
                  ...state.userInfo,
                  ...updates
                }
              }
            : state
        ),

      addLoginHistory: (ip, location) =>
        set((state) => {
          const next: LoginHistoryItem[] = [
            {
              time: Date.now(),
              ip,
              location
            },
            ...state.loginHistory
          ]
          // 只保留最近 10 条
          if (next.length > 10) {
            next.length = 10
          }
          return { loginHistory: next }
        }),

      hasRole: (role) => {
        const user = get().userInfo
        return user?.roles?.includes(role) ?? false
      },

      addRole: (role) =>
        set((state) => {
          const user = state.userInfo
          if (!user) return state
          if (user.roles.includes(role)) return state
          return {
            userInfo: {
              ...user,
              roles: [...user.roles, role]
            }
          }
        }),

      removeRole: (role) =>
        set((state) => {
          const user = state.userInfo
          if (!user) return state
          return {
            userInfo: {
              ...user,
              roles: user.roles.filter((r) => r !== role)
            }
          }
        }),

      logout: () => set({ token: '', userInfo: null, isLoggedIn: false }),

      // 模拟登录（可在实际项目中替换成真正的 API 调用）
      login: async (username, _password) => {
        // 模拟异步请求
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const mockUserInfo: UserInfo = {
          id: 1,
          username,
          nickname: username === 'admin' ? '管理员' : '普通用户',
          avatar: '/avatar.png',
          roles: username === 'admin' ? ['admin'] : ['viewer'],
          email: `${username}@example.com`,
          lastLoginTime: Date.now()
        }

        set({
          token: `mock-token-${Date.now()}`,
          userInfo: mockUserInfo,
          isLoggedIn: true
        })

        get().addLoginHistory('192.168.1.100', '本地')

        return mockUserInfo
      }
    }),
    {
      name: 'user-store',
      partialize: (state) => ({
        token: state.token,
        userInfo: state.userInfo,
        loginHistory: state.loginHistory
      })
    }
  )
)

