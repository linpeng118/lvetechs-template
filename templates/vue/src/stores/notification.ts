import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface Notification {
  id: string
  title: string
  content: string
  type: NotificationType
  read: boolean
  timestamp: number
  category?: string
  actionUrl?: string
}

export const useNotificationStore = defineStore(
  'notification',
  () => {
    // 通知列表
    const notifications = ref<Notification[]>([])

    // 计算属性：未读数量
    const unreadCount = computed(() => {
      return notifications.value.filter((n) => !n.read).length
    })

    // 计算属性：按类型分组的通知
    const notificationsByType = computed(() => {
      const grouped: Record<NotificationType, Notification[]> = {
        info: [],
        success: [],
        warning: [],
        error: []
      }
      notifications.value.forEach((notification) => {
        grouped[notification.type].push(notification)
      })
      return grouped
    })

    // 计算属性：按分类分组的通知
    const notificationsByCategory = computed(() => {
      const grouped: Record<string, Notification[]> = {}
      notifications.value.forEach((notification) => {
        const category = notification.category || '其他'
        if (!grouped[category]) {
          grouped[category] = []
        }
        grouped[category].push(notification)
      })
      return grouped
    })

    // 添加通知
    function addNotification(notification: Omit<Notification, 'id' | 'read' | 'timestamp'>) {
      const newNotification: Notification = {
        ...notification,
        id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        read: false,
        timestamp: Date.now()
      }
      notifications.value.unshift(newNotification) // 新通知添加到顶部
      return newNotification.id
    }

    // 标记为已读
    function markAsRead(id: string) {
      const notification = notifications.value.find((n) => n.id === id)
      if (notification) {
        notification.read = true
      }
    }

    // 批量标记为已读
    function markAllAsRead() {
      notifications.value.forEach((notification) => {
        notification.read = true
      })
    }

    // 标记分类为已读
    function markCategoryAsRead(category: string) {
      notifications.value.forEach((notification) => {
        if (notification.category === category) {
          notification.read = true
        }
      })
    }

    // 删除通知
    function removeNotification(id: string) {
      const index = notifications.value.findIndex((n) => n.id === id)
      if (index > -1) {
        notifications.value.splice(index, 1)
      }
    }

    // 批量删除已读通知
    function removeReadNotifications() {
      notifications.value = notifications.value.filter((n) => !n.read)
    }

    // 清空所有通知
    function clearAll() {
      notifications.value = []
    }

    // 获取未读通知
    function getUnreadNotifications(): Notification[] {
      return notifications.value.filter((n) => !n.read)
    }

    // 获取指定类型的通知
    function getNotificationsByType(type: NotificationType): Notification[] {
      return notifications.value.filter((n) => n.type === type)
    }

    // 获取指定分类的通知
    function getNotificationsByCategory(category: string): Notification[] {
      return notifications.value.filter((n) => n.category === category)
    }

    // 初始化示例数据
    function initSampleData() {
      if (notifications.value.length === 0) {
        addNotification({
          title: '系统通知',
          content: '欢迎使用本系统！',
          type: 'info',
          category: '系统'
        })
      }
    }

    // 从 API 获取消息
    async function fetchNotifications() {
      try {
        // 动态导入避免循环依赖
        const { getNotificationsApi } = await import('@/api/notification')
        const response = await getNotificationsApi({ unreadOnly: false, pageSize: 20 })
        if (response.data) {
          // 合并新消息（实际项目中需要去重逻辑）
          const existingIds = new Set(notifications.value.map((n) => n.id))
          response.data.list.forEach((item) => {
            if (!existingIds.has(item.id)) {
              addNotification({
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
        initSampleData()
      }
    }

    return {
      notifications,
      unreadCount,
      notificationsByType,
      notificationsByCategory,
      addNotification,
      markAsRead,
      markAllAsRead,
      markCategoryAsRead,
      removeNotification,
      removeReadNotifications,
      clearAll,
      getUnreadNotifications,
      getNotificationsByType,
      getNotificationsByCategory,
      initSampleData,
      fetchNotifications
    }
  },
  {
    persist: {
      key: 'notification-store',
      paths: ['notifications']
    }
  }
)
