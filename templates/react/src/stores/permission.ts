import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useUserStore } from './user'

export type Permission = string
export type Role = string

export interface PermissionConfig {
  permission: Permission
  name: string
  description?: string
  module?: string
}

export interface RoleConfig {
  role: Role
  name: string
  description?: string
  permissions: Permission[]
}

interface PermissionState {
  allPermissions: PermissionConfig[]
  allRoles: RoleConfig[]

  // 计算相关
  getUserPermissions: () => Permission[]
  getPermissionsByModule: () => Record<string, PermissionConfig[]>

  // 检查权限 / 角色
  hasPermission: (permission: Permission) => boolean
  hasAnyPermission: (permissions: Permission[]) => boolean
  hasAllPermissions: (permissions: Permission[]) => boolean
  hasRole: (role: Role) => boolean
  hasAnyRole: (roles: Role[]) => boolean

  // 查询配置
  getRoleConfig: (role: Role) => RoleConfig | undefined
  getPermissionConfig: (permission: Permission) => PermissionConfig | undefined

  // 修改配置
  addPermission: (permission: PermissionConfig) => void
  addRole: (role: RoleConfig) => void
  updateRolePermissions: (role: Role, permissions: Permission[]) => void
}

export const usePermissionStore = create<PermissionState>()(
  persist(
    (set, get) => ({
      allPermissions: [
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
      ],

      allRoles: [
        {
          role: 'admin',
          name: '超级管理员',
          description: '拥有所有权限',
          permissions: [
            'user:view',
            'user:create',
            'user:edit',
            'user:delete',
            'role:view',
            'role:create',
            'role:edit',
            'role:delete',
            'system:config',
            'system:log'
          ]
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
      ],

      getUserPermissions: () => {
        const user = useUserStore.getState().userInfo
        if (!user) return []

        const roles = user.roles || []
        const allRoles = get().allRoles

        const permissions: Permission[] = []
        roles.forEach((role) => {
          const roleConfig = allRoles.find((r) => r.role === role)
          if (roleConfig) {
            permissions.push(...roleConfig.permissions)
          }
        })

        return Array.from(new Set(permissions))
      },

      getPermissionsByModule: () => {
        const grouped: Record<string, PermissionConfig[]> = {}
        get().allPermissions.forEach((permission) => {
          const module = permission.module || '其他'
          if (!grouped[module]) grouped[module] = []
          grouped[module].push(permission)
        })
        return grouped
      },

      hasPermission: (permission) => get().getUserPermissions().includes(permission),

      hasAnyPermission: (permissions) => permissions.some((p) => get().hasPermission(p)),

      hasAllPermissions: (permissions) => permissions.every((p) => get().hasPermission(p)),

      hasRole: (role) => {
        const user = useUserStore.getState().userInfo
        return user?.roles?.includes(role) ?? false
      },

      hasAnyRole: (roles) => roles.some((r) => get().hasRole(r)),

      getRoleConfig: (role) => get().allRoles.find((r) => r.role === role),

      getPermissionConfig: (permission) =>
        get().allPermissions.find((p) => p.permission === permission),

      getPermissionsByModule: () => {
        const grouped: Record<string, PermissionConfig[]> = {}
        get().allPermissions.forEach((permission) => {
          const module = permission.module || '其他'
          if (!grouped[module]) grouped[module] = []
          grouped[module].push(permission)
        })
        return grouped
      },

      addPermission: (permission) =>
        set((state) => {
          if (state.allPermissions.some((p) => p.permission === permission.permission)) {
            return state
          }
          return { allPermissions: [...state.allPermissions, permission] }
        }),

      addRole: (role) =>
        set((state) => {
          if (state.allRoles.some((r) => r.role === role.role)) {
            return state
          }
          return { allRoles: [...state.allRoles, role] }
        }),

      updateRolePermissions: (role, permissions) =>
        set((state) => ({
          allRoles: state.allRoles.map((r) =>
            r.role === role ? { ...r, permissions } : r
          )
        }))
    }),
    {
      name: 'permission-store',
      partialize: (state) => ({
        allPermissions: state.allPermissions,
        allRoles: state.allRoles
      })
    }
  )
)

