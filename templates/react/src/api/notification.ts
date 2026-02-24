import { http } from '@/utils/request'
import type { NotificationItem } from '@/stores/notification'

/** 获取通知列表参数 */
export interface GetNotificationsParams {
  page?: number
  pageSize?: number
  type?: NotificationItem['type']
  category?: string
  unreadOnly?: boolean
}

/** 获取通知列表响应 */
export interface GetNotificationsResult {
  list: NotificationItem[]
  total: number
  unreadCount: number
}

/** 获取通知列表 */
export function getNotificationsApi(params?: GetNotificationsParams) {
  return http.get<GetNotificationsResult>('/notification/list', { params })
}

/** 标记通知为已读 */
export function markNotificationReadApi(id: string) {
  return http.post(`/notification/${id}/read`)
}

/** 批量标记为已读 */
export function markAllReadApi() {
  return http.post('/notification/read-all')
}

/** 删除通知 */
export function deleteNotificationApi(id: string) {
  return http.delete(`/notification/${id}`)
}

/** 获取未读数量 */
export function getUnreadCountApi() {
  return http.get<{ count: number }>('/notification/unread-count')
}
