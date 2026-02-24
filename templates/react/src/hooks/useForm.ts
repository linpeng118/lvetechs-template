import { useState, useCallback, ChangeEvent, FormEvent } from 'react'

export type FormErrors<T> = Partial<Record<keyof T, string>>

export interface UseFormOptions<T> {
  /** 初始表单值 */
  initialValues: T
  /** 校验函数（可选） */
  validate?: (values: T) => FormErrors<T>
  /** 提交成功回调（可选） */
  onSubmit?: (values: T) => void | Promise<void>
}

/**
 * 通用表单 Hook 示例
 *
 * - 管理表单值 values
 * - 简单错误提示 errors
 * - 提供 handleChange / handleSubmit / reset
 */
export function useForm<T extends Record<string, any>>({
  initialValues,
  validate,
  onSubmit
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FormErrors<T>>({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target
      setValues((prev) => ({
        ...prev,
        [name]: value
      }))
    },
    []
  )

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
  }, [initialValues])

  const handleSubmit = useCallback(
    async () => {
      if (validate) {
        const nextErrors = validate(values)
        setErrors(nextErrors)
        const hasError = Object.values(nextErrors).some(Boolean)
        if (hasError) return false;  
      }

      if (!onSubmit) return
      try {
        setSubmitting(true)
        await onSubmit(values)
      } finally {
        setSubmitting(false)
      }
    },
    [onSubmit, validate, values]
  )

  return {
    values,
    errors,
    submitting,
    handleChange,
    handleSubmit,
    reset,
    setValues,
    setErrors
  }
}

