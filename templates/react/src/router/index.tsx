import { lazy, Suspense } from 'react'
import type { RouteObject } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

// Layout
const DefaultLayout = lazy(() => import('@/layouts/DefaultLayout'))

// ==================== Layout 内页面 ====================
const Home = lazy(() => import('@/views/home'))
const About = lazy(() => import('@/views/about'))

// 系统管理 (多级路由)
const SystemUser = lazy(() => import('@/views/system/user'))
const SystemUserDetail = lazy(() => import('@/views/system/user/detail'))
const SystemRole = lazy(() => import('@/views/system/role'))
const SystemMenu = lazy(() => import('@/views/system/menu'))
const OperationLog = lazy(() => import('@/views/system/log/operation'))
const LoginLog = lazy(() => import('@/views/system/log/login'))

// ==================== 独立页面 (无 Layout) ====================
const Login = lazy(() => import('@/views/login'))
const Register = lazy(() => import('@/views/register'))
const ResultSuccess = lazy(() => import('@/views/result/success'))
const ResultFail = lazy(() => import('@/views/result/fail'))
const DataScreen = lazy(() => import('@/views/screen'))

// ==================== 错误页 ====================
const Forbidden = lazy(() => import('@/views/error/403'))
const NotFound = lazy(() => import('@/views/error/404'))

/** 懒加载包裹 */
function lazyLoad(Component: React.LazyExoticComponent<() => JSX.Element>) {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-gray-400">加载中...</div>
      }
    >
      <Component />
    </Suspense>
  )
}

/**
 * 路由配置说明:
 *
 * 1. Layout 内页面: 放在 path: '/' 的 children 中，会带侧边栏 + 顶栏
 * 2. 独立页面 (无 Layout): 直接放在根级路由，如 /login、/register
 * 3. 多级嵌套路由: 使用 children 嵌套，父路由使用 <Outlet /> 作为出口
 */
export const routes: RouteObject[] = [
  // ==================== Layout 内页面 ====================
  {
    path: '/',
    element: lazyLoad(DefaultLayout),
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      // 首页
      { path: 'home', element: lazyLoad(Home) },
      // 系统管理 (多级路由)
      {
        path: 'system',
        children: [
          { index: true, element: <Navigate to="/system/user" replace /> },
          { path: 'user', element: lazyLoad(SystemUser) },
          { path: 'role', element: lazyLoad(SystemRole) },
          { path: 'menu', element: lazyLoad(SystemMenu) },
          // 三级路由: 系统管理 > 日志管理
          {
            path: 'log',
            children: [
              { index: true, element: <Navigate to="/system/log/operation" replace /> },
              { path: 'operation', element: lazyLoad(OperationLog) },
              { path: 'login', element: lazyLoad(LoginLog) }
            ]
          }
        ]
      },
      // 关于
      { path: 'about', element: lazyLoad(About) },
      // 详情页 (Layout 内但菜单隐藏)
      { path: 'user/detail/:id', element: lazyLoad(SystemUserDetail) }
    ]
  },

  // ==================== 独立页面 (无 Layout) ====================
  { path: '/login', element: lazyLoad(Login) },
  { path: '/register', element: lazyLoad(Register) },
  {
    path: '/result',
    children: [
      { index: true, element: <Navigate to="/result/success" replace /> },
      { path: 'success', element: lazyLoad(ResultSuccess) },
      { path: 'fail', element: lazyLoad(ResultFail) }
    ]
  },
  { path: '/screen', element: lazyLoad(DataScreen) },

  // ==================== 错误页 ====================
  { path: '/403', element: lazyLoad(Forbidden) },
  { path: '*', element: lazyLoad(NotFound) }
]

