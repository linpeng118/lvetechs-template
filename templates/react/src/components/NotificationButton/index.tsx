import { useState, useEffect, useRef } from 'react'
import { useNotificationStore } from '@/stores/notification'
import { getNotificationsApi, markNotificationReadApi, markAllReadApi } from '@/api/notification'
import { toast } from '@/components/Toast'
import type { NotificationItem } from '@/stores/notification'

export default function NotificationButton() {
  const [showDropdown, setShowDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { notifications, addNotification, markAsRead, markAllAsRead, getUnreadCount } =
    useNotificationStore()

  const unreadCount = getUnreadCount()

  // 点击外部关闭下拉菜单
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false)
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showDropdown])

  // 获取最新消息
  const fetchNotifications = async () => {
    try {
      const response = await getNotificationsApi({ unreadOnly: false, pageSize: 20 })
      if (response.data) {
        // 将新消息添加到 store（实际项目中可能需要去重逻辑）
        response.data.list.forEach((item) => {
          // 检查是否已存在
          const exists = notifications.find((n) => n.id === item.id)
          if (!exists) {
            addNotification({
              title: item.title,
              content: item.content,
              type: item.type,
              category: item.category,
              actionUrl: item.actionUrl
            })
          }
        })
        toast.success(`获取到 ${response.data.list.length} 条消息`)
      }
    } catch (error) {
      console.error('获取消息失败:', error)
      toast.error('获取消息失败')
    }
  }

  // 标记为已读
  const handleMarkAsRead = async (id: string) => {
    try {
      await markNotificationReadApi(id)
      markAsRead(id)
      toast.success('已标记为已读')
    } catch (error) {
      console.error('标记已读失败:', error)
      toast.error('标记已读失败')
    }
  }

  // 全部标记为已读
  const handleMarkAllRead = async () => {
    try {
      await markAllReadApi()
      markAllAsRead()
      toast.success('已全部标记为已读')
    } catch (error) {
      console.error('全部标记已读失败:', error)
      toast.error('全部标记已读失败')
    }
  }

  // 格式化时间
  const formatTime = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时前`
    if (days < 7) return `${days}天前`
    return new Date(timestamp).toLocaleDateString()
  }

  const typeIcons = {
    info: 'ℹ️',
    success: '✓',
    warning: '⚠️',
    error: '✕'
  }

  const typeColors = {
    info: 'text-blue-500',
    success: 'text-green-500',
    warning: 'text-yellow-500',
    error: 'text-red-500'
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="relative flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 hover:border-indigo-500 hover:text-indigo-500 transition-colors"
        onClick={() => {
          setShowDropdown(!showDropdown)
          // if (!showDropdown) {
          //   fetchNotifications()
          // }
        }}
        title="消息通知"
      >
        <span className="text-lg">🔔</span>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-xs font-bold text-white bg-red-500 rounded-full">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-lg border border-slate-200 z-50 max-h-[500px] flex flex-col">
          {/* 头部 */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200">
            <h3 className="font-semibold text-slate-700">消息通知</h3>
            <div className="flex gap-2">
              {/* <button
                className="text-xs text-indigo-600 hover:text-indigo-700"
                onClick={fetchNotifications}
              >
                刷新
              </button> */}
              {unreadCount > 0 && (
                <button
                  className="text-xs text-indigo-600 hover:text-indigo-700"
                  onClick={handleMarkAllRead}
                >
                  全部已读
                </button>
              )}
            </div>
          </div>

          {/* 消息列表 */}
          <div className="flex-1 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-slate-400">
                <span className="text-4xl mb-2"></span>
                <p className="text-sm">暂无消息</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {notifications.map((item: NotificationItem) => (
                  <div
                    key={item.id}
                    className={`p-3 hover:bg-slate-50 cursor-pointer transition-colors ${
                      !item.read ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => !item.read && handleMarkAsRead(item.id)}
                  >
                    <div className="flex items-start gap-2">
                      <span className={`text-lg ${typeColors[item.type]}`}>
                        {typeIcons[item.type]}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-sm text-slate-700 truncate">
                            {item.title}
                          </h4>
                          {!item.read && (
                            <span className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full ml-2"></span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-1">
                          {item.content}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-400">{formatTime(item.timestamp)}</span>
                          {item.category && (
                            <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                              {item.category}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 底部 */}
          {notifications.length > 0 && (
            <div className="p-2 border-t border-slate-200 text-center">
              <button
                className="text-xs text-slate-500 hover:text-indigo-600"
                onClick={() => {
                  // 可以跳转到消息中心页面
                  console.log('查看全部消息')
                }}
              >
                查看全部消息
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
