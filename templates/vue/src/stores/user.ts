import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { usePermissionStore } from './permission'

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

export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref<string>('')
    const userInfo = ref<UserInfo | null>(null)
    const loginHistory = ref<Array<{ time: number; ip: string; location?: string }>>([])

    const isLoggedIn = computed(() => !!token.value)

    // 计算属性：用户显示名称
    const displayName = computed(() => {
      return userInfo.value?.nickname || userInfo.value?.username || '未登录'
    })

    // 计算属性：用户头像
    const avatar = computed(() => {
      return userInfo.value?.avatar || '/default-avatar.png'
    })

    // 计算属性：是否是管理员
    const isAdmin = computed(() => {
      return userInfo.value?.roles?.includes('admin') || false
    })

    function setToken(val: string) {
      token.value = val
    }

    function setUserInfo(info: UserInfo) {
      userInfo.value = info
      // 更新最后登录时间
      if (userInfo.value) {
        userInfo.value.lastLoginTime = Date.now()
      }
    }

    // 更新用户信息（部分更新）
    function updateUserInfo(updates: Partial<UserInfo>) {
      if (userInfo.value) {
        userInfo.value = { ...userInfo.value, ...updates }
      }
    }

    // 添加登录历史记录
    function addLoginHistory(ip: string, location?: string) {
      loginHistory.value.unshift({
        time: Date.now(),
        ip,
        location
      })
      // 只保留最近 10 条记录
      if (loginHistory.value.length > 10) {
        loginHistory.value = loginHistory.value.slice(0, 10)
      }
    }

    // 检查用户是否有指定权限（通过 permission store）
    function hasPermission(permission: string): boolean {
      const permissionStore = usePermissionStore()
      return permissionStore.hasPermission(permission)
    }

    // 检查用户是否有指定角色
    function hasRole(role: string): boolean {
      return userInfo.value?.roles?.includes(role) || false
    }

    // 添加角色
    function addRole(role: string) {
      if (userInfo.value && !userInfo.value.roles.includes(role)) {
        userInfo.value.roles.push(role)
      }
    }

    // 移除角色
    function removeRole(role: string) {
      if (userInfo.value) {
        userInfo.value.roles = userInfo.value.roles.filter((r) => r !== role)
      }
    }

    function logout() {
      token.value = ''
      userInfo.value = null
      // 清空登录历史（可选，根据需求决定）
      // loginHistory.value = []
    }

    // 模拟登录
    async function login(username: string, _password: string) {
      // 这里应该是实际的 API 调用
      // 模拟异步登录
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // 模拟登录成功
      const mockUserInfo: UserInfo = {
        id: 1,
        username,
        nickname: username === 'admin' ? '管理员' : '普通用户',
        avatar: '/avatar.png',
        roles: username === 'admin' ? ['admin'] : ['viewer'],
        email: `${username}@example.com`,
        lastLoginTime: Date.now()
      }

      setToken('mock-token-' + Date.now())
      setUserInfo(mockUserInfo)
      addLoginHistory('192.168.1.100', '本地')

      return mockUserInfo
    }

    return {
      token,
      userInfo,
      loginHistory,
      isLoggedIn,
      displayName,
      avatar,
      isAdmin,
      setToken,
      setUserInfo,
      updateUserInfo,
      addLoginHistory,
      hasPermission,
      hasRole,
      addRole,
      removeRole,
      logout,
      login
    }
  },
  {
    persist: {
      key: 'user-store',
      paths: ['token', 'userInfo', 'loginHistory']
    }
  }
)

