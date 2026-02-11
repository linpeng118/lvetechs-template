import { useState, useCallback } from 'react'

/**
 * 加载状态 Hook
 */
export function useLoading(initValue = false) {
  const [loading, setLoading] = useState(initValue)

  const startLoading = useCallback(() => setLoading(true), [])
  const endLoading = useCallback(() => setLoading(false), [])

  return {
    loading,
    startLoading,
    endLoading
  }
}

