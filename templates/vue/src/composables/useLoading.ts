import { ref } from 'vue'

/**
 * 加载状态 Hook
 */
export function useLoading(initValue = false) {
  const loading = ref(initValue)

  function startLoading() {
    loading.value = true
  }

  function endLoading() {
    loading.value = false
  }

  return {
    loading,
    startLoading,
    endLoading
  }
}

