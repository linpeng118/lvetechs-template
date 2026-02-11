/**
 * 侧边栏菜单配置
 *
 * 将菜单与路由分离，方便动态菜单 / 权限控制
 * 如果需要根据后端接口动态生成，可以替换此文件的导出
 */

export interface MenuItem {
  /** 路由路径 */
  path: string
  /** 菜单标题 */
  title: string
  /** 菜单图标 (emoji / icon class) */
  icon?: string
  /** 是否隐藏 */
  hidden?: boolean
  /** 子菜单 */
  children?: MenuItem[]
}

/**
 * 菜单列表 — 与 router/index.ts 的 Layout children 保持对应
 */
export const menuRoutes: MenuItem[] = [
  {
    path: '/home',
    title: '首页',
    icon: '🏠'
  },
  {
    path: '/system',
    title: '系统管理',
    icon: '⚙️',
    children: [
      {
        path: '/system/user',
        title: '用户管理',
        icon: '👤'
      },
      {
        path: '/system/role',
        title: '角色管理',
        icon: '🔑'
      },
      {
        path: '/system/menu',
        title: '菜单管理',
        icon: '📋'
      },
      {
        path: '/system/log',
        title: '日志管理',
        icon: '📝',
        children: [
          {
            path: '/system/log/operation',
            title: '操作日志'
          },
          {
            path: '/system/log/login',
            title: '登录日志'
          }
        ]
      }
    ]
  },
  {
    path: '/about',
    title: '关于',
    icon: 'ℹ️'
  }
]

