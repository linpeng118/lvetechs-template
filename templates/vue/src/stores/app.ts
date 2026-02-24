import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface AppError {
  id: string
  message: string
  code?: string
  timestamp: number
  type?: 'error' | 'warning' | 'info'
}

export const useAppStore = defineStore(
  'app',
  () => {
    // 基础配置
    const sidebarCollapsed = ref(false)
    const theme = ref<'light' | 'dark'>('light')
    const language = ref('zh-CN')

    // 加载状态
    const loading = ref(false)
    const loadingText = ref('加载中...')
    const loadingStack = ref<string[]>([]) // 支持多个并发加载任务

    // 错误处理
    const errors = ref<AppError[]>([])
    const maxErrorCount = 10 // 最多保留的错误数量

    // 计算属性：是否有加载任务
    const isLoading = computed(() => loadingStack.value.length > 0)

    // 计算属性：未处理的错误数量
    const unhandledErrorCount = computed(() => {
      return errors.value.filter((e) => e.type === 'error').length
    })

    // 侧边栏控制
    function toggleSidebar() {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    function setSidebarCollapsed(collapsed: boolean) {
      sidebarCollapsed.value = collapsed
    }

    // 主题控制
    function setTheme(val: 'light' | 'dark') {
      theme.value = val
      document.documentElement.setAttribute('data-theme', val)
    }

    function toggleTheme() {
      setTheme(theme.value === 'light' ? 'dark' : 'light')
    }

    // 语言控制
    function setLanguage(val: string) {
      language.value = val
    }

    // 加载状态管理
    function startLoading(taskId?: string, text?: string) {
      const id = taskId || `loading-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      loadingStack.value.push(id)
      if (text) {
        loadingText.value = text
      }
      loading.value = true
      return id
    }

    function stopLoading(taskId?: string) {
      if (taskId) {
        const index = loadingStack.value.indexOf(taskId)
        if (index > -1) {
          loadingStack.value.splice(index, 1)
        }
      } else {
        loadingStack.value.pop()
      }

      if (loadingStack.value.length === 0) {
        loading.value = false
        loadingText.value = '加载中...'
      }
    }

    // 错误处理
    function addError(
      message: string,
      code?: string,
      type: AppError['type'] = 'error'
    ) {
      const error: AppError = {
        id: `error-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        message,
        code,
        timestamp: Date.now(),
        type
      }
      errors.value.unshift(error)

      // 限制错误数量
      if (errors.value.length > maxErrorCount) {
        errors.value = errors.value.slice(0, maxErrorCount)
      }

      return error.id
    }

    function removeError(id: string) {
      const index = errors.value.findIndex((e) => e.id === id)
      if (index > -1) {
        errors.value.splice(index, 1)
      }
    }

    function clearErrors() {
      errors.value = []
    }

    function clearErrorsByType(type: AppError['type']) {
      errors.value = errors.value.filter((e) => e.type !== type)
    }

    // 获取指定类型的错误
    function getErrorsByType(type: AppError['type']): AppError[] {
      return errors.value.filter((e) => e.type === type)
    }

    // 全局提示（简化版，实际项目中可以使用更完善的 toast 组件）
    function showMessage(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') {
      addError(message, undefined, type)
    }

    return {
      // 状态
      sidebarCollapsed,
      theme,
      language,
      loading,
      loadingText,
      loadingStack,
      errors,
      // 计算属性
      isLoading,
      unhandledErrorCount,
      // 方法
      toggleSidebar,
      setSidebarCollapsed,
      setTheme,
      toggleTheme,
      setLanguage,
      startLoading,
      stopLoading,
      addError,
      removeError,
      clearErrors,
      clearErrorsByType,
      getErrorsByType,
      showMessage
    }
  },
  {
    persist: {
      key: 'app-store',
      paths: ['theme', 'language', 'sidebarCollapsed']
    }
  }
)

