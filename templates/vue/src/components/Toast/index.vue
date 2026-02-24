<template>
  <Teleport to="body">
    <TransitionGroup
      name="toast"
      tag="div"
      class="fixed top-4 right-4 z-[9999] flex flex-col gap-2"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="[
          'flex items-center gap-3 rounded-lg px-4 py-3 text-white shadow-lg transition-all cursor-pointer',
          toastColors[toast.type]
        ]"
        @click="closeToast(toast.id)"
      >
        <span class="text-lg">{{ toastIcons[toast.type] }}</span>
        <span class="flex-1 text-sm">{{ toast.message }}</span>
        <button
          class="ml-2 text-white opacity-70 hover:opacity-100"
          @click.stop="closeToast(toast.id)"
        >
          ✕
        </button>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted } from 'vue'

  export type ToastType = 'success' | 'error' | 'warning' | 'info'

  export interface ToastItem {
    id: string
    message: string
    type: ToastType
    duration?: number
  }

  const toasts = ref<ToastItem[]>([])

  const toastIcons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  }

  const toastColors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  }

  const timers = new Map<string, NodeJS.Timeout>()

  function closeToast(id: string) {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
      const timer = timers.get(id)
      if (timer) {
        clearTimeout(timer)
        timers.delete(id)
      }
    }
  }

  function showToast(message: string, type: ToastType = 'info', duration = 3000) {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    const toast: ToastItem = { id, message, type, duration }
    toasts.value.push(toast)

    if (duration && duration > 0) {
      const timer = setTimeout(() => {
        closeToast(id)
      }, duration)
      timers.set(id, timer)
    }

    return id
  }

  // 暴露方法给全局使用
  const toast = {
    success: (message: string, duration?: number) => showToast(message, 'success', duration),
    error: (message: string, duration?: number) => showToast(message, 'error', duration),
    warning: (message: string, duration?: number) => showToast(message, 'warning', duration),
    info: (message: string, duration?: number) => showToast(message, 'info', duration)
  }

  // 挂载到全局
  onMounted(() => {
    ;(window as any).$toast = toast
  })

  onUnmounted(() => {
    timers.forEach((timer) => clearTimeout(timer))
    timers.clear()
  })

  defineExpose({ toast })
</script>

<style scoped lang="scss">
  .toast-enter-active {
    transition: all 0.3s ease-out;
  }

  .toast-leave-active {
    transition: all 0.2s ease-in;
  }

  .toast-enter-from {
    opacity: 0;
    transform: translateX(100%);
  }

  .toast-leave-to {
    opacity: 0;
    transform: translateX(100%);
  }
</style>
