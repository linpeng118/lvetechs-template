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

  // API 相关
  fetchNotifications: () => Promise<void>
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
      },

      fetchNotifications: async () => {
        try {
          // 动态导入避免循环依赖
          const { getNotificationsApi } = await import('@/api/notification')
          const response = await getNotificationsApi({ unreadOnly: false, pageSize: 20 })
          if (response.data) {
            // 合并新消息（实际项目中需要去重逻辑）
            const existingIds = new Set(get().notifications.map((n) => n.id))
            response.data.list.forEach((item) => {
              if (!existingIds.has(item.id)) {
                get().addNotification({
                  title: item.title,
                  content: item.content,
                  type: item.type,
                  category: item.category,
                  actionUrl: item.actionUrl
                })
              }
            })
          }
        } catch (error) {
          console.error('获取消息失败:', error)
          // 如果 API 失败，使用示例数据
          get().initSampleData()
        }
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

