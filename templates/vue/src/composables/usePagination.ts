import { ref, reactive } from 'vue'

/**
 * 分页 Hook
 */
export function usePagination(defaultPageSize = 10) {
  const pagination = reactive({
    current: 1,
    pageSize: defaultPageSize,
    total: 0
  })

  const loading = ref(false)

  function setTotal(total: number) {
    pagination.total = total
  }

  function changePage(page: number) {
    pagination.current = page
  }

  function changePageSize(size: number) {
    pagination.pageSize = size
    pagination.current = 1
  }

  function reset() {
    pagination.current = 1
    pagination.total = 0
  }

  return {
    pagination,
    loading,
    setTotal,
    changePage,
    changePageSize,
    reset
  }
}

