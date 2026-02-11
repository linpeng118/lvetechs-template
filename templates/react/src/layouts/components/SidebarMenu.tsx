import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import type { MenuItem } from '../menuConfig'

interface SidebarMenuProps {
  menus: MenuItem[]
  collapsed: boolean
  depth?: number
}

export default function SidebarMenu({ menus, collapsed, depth = 0 }: SidebarMenuProps) {
  const location = useLocation()
  const [expandedMenus, setExpandedMenus] = useState<Set<string>>(new Set())

  function toggleSubMenu(path: string) {
    setExpandedMenus((prev) => {
      const next = new Set(prev)
      if (next.has(path)) {
        next.delete(path)
      } else {
        next.add(path)
      }
      return next
    })
  }

  function isActive(item: MenuItem): boolean {
    if (location.pathname === item.path) return true
    if (item.children) {
      return item.children.some((child) => isActive(child))
    }
    return false
  }

  return (
    <>
      {menus
        .filter((menu) => !menu.hidden)
        .map((menu) => {
          // 有子菜单
          if (menu.children && menu.children.length) {
            const expanded = expandedMenus.has(menu.path)
            return (
              <div className="sub-menu" key={menu.path}>
                <div
                  className={`nav-item sub-menu-title${isActive(menu) ? ' active' : ''}`}
                  style={{ paddingLeft: `${depth * 12 + 12}px` }}
                  onClick={() => toggleSubMenu(menu.path)}
                >
                  {menu.icon && <span className="nav-icon">{menu.icon}</span>}
                  {!collapsed && <span className="nav-text">{menu.title}</span>}
                  {!collapsed && (
                    <span className={`arrow${expanded ? ' expanded' : ''}`}>▸</span>
                  )}
                </div>
                {expanded && !collapsed && (
                  <div className="sub-menu-list">
                    <SidebarMenu
                      menus={menu.children}
                      collapsed={collapsed}
                      depth={depth + 1}
                    />
                  </div>
                )}
              </div>
            )
          }

          // 叶子节点
          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              style={{ paddingLeft: `${depth * 12 + 12}px` }}
            >
              {menu.icon && <span className="nav-icon">{menu.icon}</span>}
              {!collapsed && <span className="nav-text">{menu.title}</span>}
            </NavLink>
          )
        })}
    </>
  )
}

