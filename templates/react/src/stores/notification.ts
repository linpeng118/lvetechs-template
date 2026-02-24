import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface NotificationItem {
  id: string
  title: string
  content: string
  type: NotificationType
  read: boolean
  timestamp: number
  category?: string
  actionUrl?: string
}

interface NotificationState {
  notifications: NotificationItem[]

  // 计算相关（通过方法计算）
  getUnreadCount: () => number
  getNotificationsByType: (type: NotificationType) => NotificationItem[]
  getNotificationsByCategory: (category: string) => NotificationItem[]

  // 基本操作
  addNotification: (
    notification: Omit<NotificationItem, 'id' | 'read' | 'timestamp'>
  ) => string
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  markCategoryAsRead: (category: string) => void
  removeNotification: (id: string) => void
  removeReadNotifications: () => void
  clearAll: () => void

  // 示例数据
  initSampleData: () => void
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [],

      getUnreadCount: () => get().notifications.filter((n) => !n.read).length,

      getNotificationsByType: (type) =>
        get().notifications.filter((n) => n.type === type),

      getNotificationsByCategory: (category) =>
        get().notifications.filter((n) => n.category === category),

      addNotification: (notification) => {
        const newNotification: NotificationItem = {
          ...notification,
          id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
          read: false,
          timestamp: Date.now()
        }
        set((state) => ({
          notifications: [newNotification, ...state.notifications]
        }))
        return newNotification.id
      },

      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          )
        })),

      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true }))
        })),

      markCategoryAsRead: (category) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.category === category ? { ...n, read: true } : n
          )
        })),

      removeNotification: (id) =>
        set((state) => ({
          notifications: state.notifications.filter((n) => n.id !== id)
        })),

      removeReadNotifications: () =>
        set((state) => ({
          notifications: state.notifications.filter((n) => !n.read)
        })),

      clearAll: () => set({ notifications: [] }),

      initSampleData: () => {
        if (get().notifications.length > 0) return
        const add = get().addNotification
        add({
          title: '系统通知',
          content: '欢迎使用本系统！',
          type: 'info',
          category: '系统'
        })
        add({
          title: '订单提醒',
          content: '您有新的订单待处理',
          type: 'warning',
          category: '订单'
        })
        add({
          title: '操作成功',
          content: '数据保存成功',
          type: 'success',
          category: '操作'
        })
      }
    }),
    {
      name: 'notification-store',
      partialize: (state) => ({
        notifications: state.notifications
      })
    }
  )
)

