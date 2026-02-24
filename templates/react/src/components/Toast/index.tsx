import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastItem {
  id: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastProps {
  toast: ToastItem
  onClose: (id: string) => void
}

function ToastItem({ toast, onClose }: ToastProps) {
  useEffect(() => {
    if (toast.duration && toast.duration > 0) {
      const timer = setTimeout(() => {
        onClose(toast.id)
      }, toast.duration)
      return () => clearTimeout(timer)
    }
  }, [toast.id, toast.duration, onClose])

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  }

  const colors = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500'
  }

  return (
    <div
      className={`flex items-center gap-3 rounded-lg ${colors[toast.type]} px-4 py-3 text-white shadow-lg transition-all animate-in slide-in-from-top-5`}
      onClick={() => onClose(toast.id)}
    >
      <span className="text-lg">{icons[toast.type]}</span>
      <span className="flex-1 text-sm">{toast.message}</span>
      <button
        className="ml-2 text-white opacity-70 hover:opacity-100"
        onClick={(e) => {
          e.stopPropagation()
          onClose(toast.id)
        }}
      >
        ✕
      </button>
    </div>
  )
}

interface ToastContainerProps {
  toasts: ToastItem[]
  onClose: (id: string) => void
}

function ToastContainer({ toasts, onClose }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return createPortal(
    <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={onClose} />
      ))}
    </div>,
    document.body
  )
}

// Toast 管理器
class ToastManager {
  private toasts: ToastItem[] = []
  private listeners: Array<(toasts: ToastItem[]) => void> = []

  private notify() {
    this.listeners.forEach((listener) => listener([...this.toasts]))
  }

  subscribe(listener: (toasts: ToastItem[]) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  show(message: string, type: ToastType = 'info', duration = 3000) {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    const toast: ToastItem = { id, message, type, duration }
    this.toasts.push(toast)
    this.notify()
    return id
  }

  close(id: string) {
    this.toasts = this.toasts.filter((t) => t.id !== id)
    this.notify()
  }

  success(message: string, duration?: number) {
    return this.show(message, 'success', duration)
  }

  error(message: string, duration?: number) {
    return this.show(message, 'error', duration)
  }

  warning(message: string, duration?: number) {
    return this.show(message, 'warning', duration)
  }

  info(message: string, duration?: number) {
    return this.show(message, 'info', duration)
  }

  getToasts() {
    return [...this.toasts]
  }
}

export const toastManager = new ToastManager()

// Toast 容器组件（需要在 App 中引入）
export function ToastProvider() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    const unsubscribe = toastManager.subscribe(setToasts)
    return unsubscribe
  }, [])

  return <ToastContainer toasts={toasts} onClose={(id) => toastManager.close(id)} />
}

// 便捷方法
export const toast = {
  success: (message: string, duration?: number) => toastManager.success(message, duration),
  error: (message: string, duration?: number) => toastManager.error(message, duration),
  warning: (message: string, duration?: number) => toastManager.warning(message, duration),
  info: (message: string, duration?: number) => toastManager.info(message, duration)
}
