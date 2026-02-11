import { useState, useCallback } from 'react'

/**
 * 分页 Hook
 */
export function usePagination(defaultPageSize = 10) {
  const [current, setCurrent] = useState(1)
  const [pageSize, setPageSize] = useState(defaultPageSize)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  const changePage = useCallback((page: number) => {
    setCurrent(page)
  }, [])

  const changePageSize = useCallback((size: number) => {
    setPageSize(size)
    setCurrent(1)
  }, [])

  const reset = useCallback(() => {
    setCurrent(1)
    setTotal(0)
  }, [])

  return {
    pagination: { current, pageSize, total },
    loading,
    setLoading,
    setTotal,
    changePage,
    changePageSize,
    reset
  }
}

