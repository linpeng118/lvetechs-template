import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface AppError {
  id: string
  message: string
  code?: string
  timestamp: number
  type?: 'error' | 'warning' | 'info' | 'success'
}

interface AppState {
  /** 侧边栏是否收起 */
  sidebarCollapsed: boolean
  /** 主题 */
  theme: 'light' | 'dark'
  /** 语言 */
  language: string

  /** 全局加载状态（是否存在任何加载任务） */
  loading: boolean
  /** 加载文案 */
  loadingText: string
  /** 加载任务栈，支持多个并发任务 */
  loadingStack: string[]

  /** 全局错误 / 提示列表 */
  errors: AppError[]

  // ========== 计算相关（通过方法计算，而不是状态字段） ==========
  /** 是否有加载任务 */
  getIsLoading: () => boolean
  /** 未处理错误数量（error 类型） */
  getUnhandledErrorCount: () => number

  // ========== 基础设置 ==========
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  setTheme: (val: 'light' | 'dark') => void
  toggleTheme: () => void
  setLanguage: (val: string) => void

  // ========== 加载状态管理 ==========
  startLoading: (taskId?: string, text?: string) => string
  stopLoading: (taskId?: string) => void

  // ========== 错误管理 ==========
  addError: (message: string, code?: string, type?: AppError['type']) => string
  removeError: (id: string) => void
  clearErrors: () => void
  clearErrorsByType: (type: AppError['type']) => void
  getErrorsByType: (type: AppError['type']) => AppError[]

  /** 简单的全局消息（内部用 addError 存一份，可配合全局提示组件展示） */
  showMessage: (message: string, type?: 'success' | 'error' | 'warning' | 'info') => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      sidebarCollapsed: false,
      theme: 'light',
      language: 'zh-CN',

      loading: false,
      loadingText: '加载中...',
      loadingStack: [],

      errors: [],

      // 计算相关
      getIsLoading: () => get().loadingStack.length > 0,
      getUnhandledErrorCount: () =>
        get().errors.filter((e) => !e.type || e.type === 'error').length,

      // 基础设置
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),

      setTheme: (val) => {
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('data-theme', val)
        }
        set({ theme: val })
      },

      toggleTheme: () =>
        set((state) => {
          const next = state.theme === 'light' ? 'dark' : 'light'
          if (typeof document !== 'undefined') {
            document.documentElement.setAttribute('data-theme', next)
          }
          return { theme: next }
        }),

      setLanguage: (val) => set({ language: val }),

      // 加载状态管理
      startLoading: (taskId, text) => {
        const id =
          taskId || `loading-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
        set((state) => ({
          loading: true,
          loadingText: text || state.loadingText,
          loadingStack: [...state.loadingStack, id]
        }))
        return id
      },

      stopLoading: (taskId) =>
        set((state) => {
          const stack = [...state.loadingStack]
          if (taskId) {
            const index = stack.indexOf(taskId)
            if (index > -1) stack.splice(index, 1)
          } else {
            stack.pop()
          }
          return {
            loading: stack.length > 0,
            loadingText: stack.length > 0 ? state.loadingText : '加载中...',
            loadingStack: stack
          }
        }),

      // 错误管理
      addError: (message, code, type = 'error') => {
        const error: AppError = {
          id: `error-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          message,
          code,
          timestamp: Date.now(),
          type
        }

        set((state) => {
          const next = [error, ...state.errors]
          // 最多保留 10 条
          if (next.length > 10) {
            next.length = 10
          }
          return { errors: next }
        })

        return error.id
      },

      removeError: (id) =>
        set((state) => ({
          errors: state.errors.filter((e) => e.id !== id)
        })),

      clearErrors: () => set({ errors: [] }),

      clearErrorsByType: (type) =>
        set((state) => ({
          errors: state.errors.filter((e) => e.type !== type)
        })),

      getErrorsByType: (type) => get().errors.filter((e) => e.type === type),

      showMessage: (message, type = 'info') => {
        get().addError(message, undefined, type)
      }
    }),
    {
      name: 'app-store',
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        sidebarCollapsed: state.sidebarCollapsed
      })
    }
  )
)

