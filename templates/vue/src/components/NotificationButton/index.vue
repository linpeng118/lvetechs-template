<template>
  <div class="relative" ref="dropdownRef">
    <button
      class="relative flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 hover:border-indigo-500 hover:text-indigo-500 transition-colors"
      @click="toggleDropdown"
      title="消息通知"
    >
      <span class="text-lg">🔔</span>
      <span
        v-if="notificationStore.unreadCount > 0"
        class="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-xs font-bold text-white bg-red-500 rounded-full"
      >
        {{ notificationStore.unreadCount > 99 ? '99+' : notificationStore.unreadCount }}
      </span>
    </button>

    <Transition name="fade">
      <div
        v-if="showDropdown"
        class="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-lg border border-slate-200 z-50 max-h-[500px] flex flex-col"
      >
        <!-- 头部 -->
        <div class="flex items-center justify-between p-4 border-b border-slate-200">
          <h3 class="font-semibold text-slate-700">消息通知</h3>
          <div class="flex gap-2">
            <button
              class="text-xs text-indigo-600 hover:text-indigo-700"
              @click="fetchNotifications"
            >
              刷新
            </button>
            <!-- <button
              v-if="notificationStore.unreadCount > 0"
              class="text-xs text-indigo-600 hover:text-indigo-700"
              @click="handleMarkAllRead"
            >
              全部已读
            </button> -->
          </div>
        </div>

        <!-- 消息列表 -->
        <div class="flex-1 overflow-y-auto">
          <div v-if="notificationStore.notifications.length === 0" class="flex flex-col items-center justify-center py-8 text-slate-400">
            <span class="text-4xl mb-2"></span>
            <p class="text-sm">暂无消息</p>
          </div>
          <div v-else class="divide-y divide-slate-100">
            <div
              v-for="item in notificationStore.notifications"
              :key="item.id"
              :class="[
                'p-3 hover:bg-slate-50 cursor-pointer transition-colors',
                !item.read ? 'bg-blue-50' : ''
              ]"
              @click="!item.read && handleMarkAsRead(item.id)"
            >
              <div class="flex items-start gap-2">
                <span :class="['text-lg', typeColors[item.type]]">
                  {{ typeIcons[item.type] }}
                </span>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between mb-1">
                    <h4 class="font-medium text-sm text-slate-700 truncate">
                      {{ item.title }}
                    </h4>
                    <span
                      v-if="!item.read"
                      class="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full ml-2"
                    ></span>
                  </div>
                  <p class="text-xs text-slate-500 line-clamp-2 mb-1">
                    {{ item.content }}
                  </p>
                  <div class="flex items-center justify-between">
                    <span class="text-xs text-slate-400">{{ formatTime(item.timestamp) }}</span>
                    <span
                      v-if="item.category"
                      class="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded"
                    >
                      {{ item.category }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 底部 -->
        <!-- <div v-if="notificationStore.notifications.length > 0" class="p-2 border-t border-slate-200 text-center">
          <button
            class="text-xs text-slate-500 hover:text-indigo-600"
            @click="() => console.log('查看全部消息')"
          >
            查看全部消息
          </button>
        </div> -->
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue'
  import { useNotificationStore } from '@/stores/notification'
  import { getNotificationsApi, markNotificationReadApi, markAllReadApi } from '@/api/notification'
  import type { Notification } from '@/stores/notification'

  const notificationStore = useNotificationStore()
  const showDropdown = ref(false)
  const dropdownRef = ref<HTMLElement>()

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

  function toggleDropdown() {
    showDropdown.value = !showDropdown.value
    // if (showDropdown.value) {
    //   fetchNotifications()
    // }
  }

  // 获取最新消息
  async function fetchNotifications() {
    try {
      const response = await getNotificationsApi({ unreadOnly: false, pageSize: 20 })
      if (response.data) {
        // 将新消息添加到 store（实际项目中可能需要去重逻辑）
        const existingIds = new Set(notificationStore.notifications.map((n) => n.id))
        response.data.list.forEach((item) => {
          if (!existingIds.has(item.id)) {
            notificationStore.addNotification({
              title: item.title,
              content: item.content,
              type: item.type,
              category: item.category,
              actionUrl: item.actionUrl
            })
          }
        })
        if ((window as any).$toast) {
          ;(window as any).$toast.success(`获取到 ${response.data.list.length} 条消息`)
        }
      }
    } catch (error) {
      console.error('获取消息失败:', error)
      if ((window as any).$toast) {
        ;(window as any).$toast.error('获取消息失败')
      }
      // 如果 API 失败，使用示例数据
      notificationStore.initSampleData()
    }
  }

  // 标记为已读
  async function handleMarkAsRead(id: string) {
    try {
      await markNotificationReadApi(id)
      notificationStore.markAsRead(id)
      if ((window as any).$toast) {
        ;(window as any).$toast.success('已标记为已读')
      }
    } catch (error) {
      console.error('标记已读失败:', error)
      if ((window as any).$toast) {
        ;(window as any).$toast.error('标记已读失败')
      }
    }
  }

  // 全部标记为已读
  async function handleMarkAllRead() {
    try {
      await markAllReadApi()
      notificationStore.markAllAsRead()
      if ((window as any).$toast) {
        ;(window as any).$toast.success('已全部标记为已读')
      }
    } catch (error) {
      console.error('全部标记已读失败:', error)
      if ((window as any).$toast) {
        ;(window as any).$toast.error('全部标记已读失败')
      }
    }
  }

  // 格式化时间
  function formatTime(timestamp: number) {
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

  // 点击外部关闭下拉菜单
  function handleClickOutside(event: MouseEvent) {
    if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
      showDropdown.value = false
    }
  }

  onMounted(() => {
    document.addEventListener('mousedown', handleClickOutside)
    // 初始化时获取一次消息
    // fetchNotifications()
  })

  onUnmounted(() => {
    document.removeEventListener('mousedown', handleClickOutside)
  })
</script>

<style scoped lang="scss">
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.2s ease;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
</style>
