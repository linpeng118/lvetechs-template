import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

NProgress.configure({ showSpinner: false })

/**
 * 路由配置说明:
 *
 * 1. Layout 内页面: 放在 path: '/' 的 children 中，会带侧边栏 + 顶栏
 * 2. 独立页面 (无 Layout): 直接放在根级路由，如 /login、/register、/result/success
 * 3. 多级嵌套路由: 使用 children 嵌套，父路由需要 <router-view /> 作为出口
 *
 * meta 字段说明:
 *  - title:       页面标题
 *  - icon:        菜单图标
 *  - hidden:      是否在菜单中隐藏 (默认 false)
 *  - keepAlive:   是否缓存页面 (默认 false)
 *  - requireAuth: 是否需要登录 (默认 false)
 */

// ==================== Layout 内页面 ====================
const layoutRoutes: RouteRecordRaw = {
  path: '/',
  name: 'Layout',
  component: () => import('@/layouts/DefaultLayout.vue'),
  redirect: '/home',
  children: [
    // ---------- 首页 ----------
    {
      path: 'home',
      name: 'Home',
      component: () => import('@/views/home/index.vue'),
      meta: { title: '首页', icon: '🏠', requireAuth: true }
    },

    // ---------- 系统管理 (多级路由示例) ----------
    {
      path: 'system',
      name: 'System',
      redirect: '/system/user',
      meta: { title: '系统管理', icon: '⚙️' },
      children: [
        {
          path: 'user',
          name: 'SystemUser',
          component: () => import('@/views/system/user/index.vue'),
          meta: { title: '用户管理', icon: '👤', requireAuth: true }
        },
        {
          path: 'role',
          name: 'SystemRole',
          component: () => import('@/views/system/role/index.vue'),
          meta: { title: '角色管理', icon: '🔑', requireAuth: true }
        },
        {
          path: 'menu',
          name: 'SystemMenu',
          component: () => import('@/views/system/menu/index.vue'),
          meta: { title: '菜单管理', icon: '📋', requireAuth: true }
        },
        // 三级路由示例: 系统管理 > 日志管理 > 操作日志 / 登录日志
        {
          path: 'log',
          name: 'SystemLog',
          redirect: '/system/log/operation',
          meta: { title: '日志管理', icon: '📝' },
          children: [
            {
              path: 'operation',
              name: 'OperationLog',
              component: () => import('@/views/system/log/operation.vue'),
              meta: { title: '操作日志', requireAuth: true }
            },
            {
              path: 'login',
              name: 'LoginLog',
              component: () => import('@/views/system/log/login.vue'),
              meta: { title: '登录日志', requireAuth: true }
            }
          ]
        }
      ]
    },

    // ---------- 关于页 ----------
    {
      path: 'about',
      name: 'About',
      component: () => import('@/views/about/index.vue'),
      meta: { title: '关于', icon: 'ℹ️' }
    },

    // ---------- 详情页 (Layout 内但菜单隐藏) ----------
    {
      path: 'user/detail/:id',
      name: 'UserDetail',
      component: () => import('@/views/system/user/detail.vue'),
      meta: { title: '用户详情', hidden: true, requireAuth: true }
    }
  ]
}

// ==================== 独立页面 (无 Layout) ====================
const standaloneRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/register/index.vue'),
    meta: { title: '注册' }
  },
  // 独立结果页 (不带侧边栏，全屏展示)
  {
    path: '/result',
    name: 'Result',
    redirect: '/result/success',
    children: [
      {
        path: 'success',
        name: 'ResultSuccess',
        component: () => import('@/views/result/success.vue'),
        meta: { title: '操作成功' }
      },
      {
        path: 'fail',
        name: 'ResultFail',
        component: () => import('@/views/result/fail.vue'),
        meta: { title: '操作失败' }
      }
    ]
  },
  // 独立大屏页面示例
  {
    path: '/screen',
    name: 'DataScreen',
    component: () => import('@/views/screen/index.vue'),
    meta: { title: '数据大屏' }
  }
]

// ==================== 错误页 ====================
const errorRoutes: RouteRecordRaw[] = [
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/error/403.vue'),
    meta: { title: '403' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404' }
  }
]

// ==================== 合并所有路由 ====================
const routes: RouteRecordRaw[] = [
  layoutRoutes,
  ...standaloneRoutes,
  ...errorRoutes
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ left: 0, top: 0 })
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  NProgress.start()

  // 设置页面标题
  const title = to.meta.title as string
  if (title) {
    document.title = `${title} - ${import.meta.env.VITE_APP_TITLE || '{{PROJECT_NAME}}'}`
  }

  // 登录鉴权示例 (根据 meta.requireAuth)
  // const token = localStorage.getItem('token')
  // if (to.meta.requireAuth && !token) {
  //   next({ name: 'Login', query: { redirect: to.fullPath } })
  //   return
  // }

  next()
})

router.afterEach(() => {
  NProgress.done()
})

export default router
