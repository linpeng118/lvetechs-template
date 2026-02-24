import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useUserStore } from './user'

export type Permission = string
export type Role = string

export interface PermissionConfig {
  // 权限标识
  permission: Permission
  // 权限名称
  name: string
  // 权限描述
  description?: string
  // 所属模块
  module?: string
}

export interface RoleConfig {
  // 角色标识
  role: Role
  // 角色名称
  name: string
  // 角色描述
  description?: string
  // 角色拥有的权限列表
  permissions: Permission[]
}

export const usePermissionStore = defineStore(
  'permission',
  () => {
    // 所有权限配置
    const allPermissions = ref<PermissionConfig[]>([
      { permission: 'user:view', name: '查看用户', module: '用户管理' },
      { permission: 'user:create', name: '创建用户', module: '用户管理' },
      { permission: 'user:edit', name: '编辑用户', module: '用户管理' },
      { permission: 'user:delete', name: '删除用户', module: '用户管理' },
      { permission: 'role:view', name: '查看角色', module: '角色管理' },
      { permission: 'role:create', name: '创建角色', module: '角色管理' },
      { permission: 'role:edit', name: '编辑角色', module: '角色管理' },
      { permission: 'role:delete', name: '删除角色', module: '角色管理' },
      { permission: 'system:config', name: '系统配置', module: '系统管理' },
      { permission: 'system:log', name: '查看日志', module: '系统管理' }
    ])

    // 所有角色配置
    const allRoles = ref<RoleConfig[]>([
      {
        role: 'admin',
        name: '超级管理员',
        description: '拥有所有权限',
        permissions: ['user:view', 'user:create', 'user:edit', 'user:delete', 'role:view', 'role:create', 'role:edit', 'role:delete', 'system:config', 'system:log']
      },
      {
        role: 'editor',
        name: '编辑',
        description: '可以查看和编辑内容',
        permissions: ['user:view', 'user:create', 'user:edit', 'role:view']
      },
      {
        role: 'viewer',
        name: '只读',
        description: '只能查看内容',
        permissions: ['user:view', 'role:view']
      }
    ])

    // 当前用户拥有的权限（从 user store 获取）
    const userPermissions = computed(() => {
      const userStore = useUserStore()
      if (!userStore.userInfo) return []

      const userRoles = userStore.userInfo.roles || []
      const permissions: Permission[] = []

      // 根据用户角色获取所有权限
      userRoles.forEach((role) => {
        const roleConfig = allRoles.value.find((r) => r.role === role)
        if (roleConfig) {
          permissions.push(...roleConfig.permissions)
        }
      })

      // 去重
      return Array.from(new Set(permissions))
    })

    // 检查是否有指定权限
    function hasPermission(permission: Permission): boolean {
      return userPermissions.value.includes(permission)
    }

    // 检查是否有任意一个权限
    function hasAnyPermission(permissions: Permission[]): boolean {
      return permissions.some((p) => hasPermission(p))
    }

    // 检查是否有所有权限
    function hasAllPermissions(permissions: Permission[]): boolean {
      return permissions.every((p) => hasPermission(p))
    }

    // 检查是否有指定角色
    function hasRole(role: Role): boolean {
      const userStore = useUserStore()
      if (!userStore.userInfo) return false
      return userStore.userInfo.roles?.includes(role) || false
    }

    // 检查是否有任意一个角色
    function hasAnyRole(roles: Role[]): boolean {
      return roles.some((r) => hasRole(r))
    }

    // 获取角色配置
    function getRoleConfig(role: Role): RoleConfig | undefined {
      return allRoles.value.find((r) => r.role === role)
    }

    // 获取权限配置
    function getPermissionConfig(permission: Permission): PermissionConfig | undefined {
      return allPermissions.value.find((p) => p.permission === permission)
    }

    // 按模块分组权限
    const permissionsByModule = computed(() => {
      const grouped: Record<string, PermissionConfig[]> = {}
      allPermissions.value.forEach((permission) => {
        const module = permission.module || '其他'
        if (!grouped[module]) {
          grouped[module] = []
        }
        grouped[module].push(permission)
      })
      return grouped
    })

    // 添加权限配置
    function addPermission(permission: PermissionConfig) {
      if (!allPermissions.value.find((p) => p.permission === permission.permission)) {
        allPermissions.value.push(permission)
      }
    }

    // 添加角色配置
    function addRole(role: RoleConfig) {
      if (!allRoles.value.find((r) => r.role === role.role)) {
        allRoles.value.push(role)
      }
    }

    // 更新角色权限
    function updateRolePermissions(role: Role, permissions: Permission[]) {
      const roleConfig = allRoles.value.find((r) => r.role === role)
      if (roleConfig) {
        roleConfig.permissions = permissions
      }
    }

    return {
      allPermissions,
      allRoles,
      userPermissions,
      permissionsByModule,
      hasPermission,
      hasAnyPermission,
      hasAllPermissions,
      hasRole,
      hasAnyRole,
      getRoleConfig,
      getPermissionConfig,
      addPermission,
      addRole,
      updateRolePermissions
    }
  },
  {
    persist: {
      key: 'permission-store',
      paths: ['allPermissions', 'allRoles']
    }
  }
)
