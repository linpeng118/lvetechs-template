/*
 * @Author: linpeng
 * @Date: 2026-02-11 10:55:43
 * @Description: 
 */
import { Outlet } from 'react-router-dom'
import { useAppStore } from '@/stores/app'
import SidebarMenu from './components/SidebarMenu'
import { menuRoutes } from './menuConfig'
import NotificationButton from '@/components/NotificationButton'

export default function DefaultLayout() {
  const { sidebarCollapsed, toggleSidebar, theme, setTheme } = useAppStore()

  return (
    <div className={`layout${sidebarCollapsed ? ' sidebar-collapsed' : ''}`}>
      {/* 顶部导航栏 (全宽) */}
      <header className="layout-header">
        <div className="header-left">
          <div className="logo">
            <h1>{import.meta.env.VITE_APP_TITLE}</h1>
          </div>
          <button className="toggle-btn" onClick={toggleSidebar}>
            {sidebarCollapsed ? '☰' : '✕'}
          </button>
        </div>
        <div className="header-right">
          <NotificationButton />
          <button
            className="theme-btn"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>

      {/* 下方区域: 侧边栏 + 内容区 */}
      <div className="layout-body">
        <aside className="layout-sidebar">
          <nav className="nav-menu">
            <SidebarMenu menus={menuRoutes} collapsed={sidebarCollapsed} />
          </nav>
        </aside>

        <main className="layout-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

