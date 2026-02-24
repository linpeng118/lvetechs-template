import { createContext, useContext, useReducer } from 'react'
import '@/styles/page-common.scss'
import { Button, Card, Container, Input, Tabs } from '@lvetechs/ui-lib'
import { useForm } from '@/hooks/useForm'

// ================ useContext + useReducer 示例 ================

interface CounterState {
  count: number
}

type CounterAction = { type: 'increment' } | { type: 'decrement' } | { type: 'reset' }

const CounterContext = createContext<
  | {
      state: CounterState
      dispatch: React.Dispatch<CounterAction>
    }
  | undefined
>(undefined)

function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 }
    case 'decrement':
      return { count: state.count - 1 }
    case 'reset':
      return { count: 0 }
    default:
      return state
  }
}

function useCounter() {
  const ctx = useContext(CounterContext)
  if (!ctx) {
    throw new Error('useCounter 必须在 <CounterProvider> 内使用')
  }
  return ctx
}

function CounterProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 })

  return <CounterContext.Provider value={{ state, dispatch }}>{children}</CounterContext.Provider>
}

function CounterSection() {
  const {
    state: { count },
    dispatch
  } = useCounter()

  return (
    <Card padding="md">
      <h3 className="mb-2 text-lg font-semibold">useContext + useReducer 计数器示例</h3>
      <p className="mb-4 text-3xl font-bold text-indigo-600">{count}</p>
      <Container direction="row" gap="sm">
        <Button onClick={() => dispatch({ type: 'increment' })}>+1</Button>
        <Button onClick={() => dispatch({ type: 'decrement' })}>-1</Button>
        <Button onClick={() => dispatch({ type: 'reset' })}>重置</Button>
      </Container>
    </Card>
  )
}

// ================ 表单 Hook 示例（useForm） ================

interface ProfileFormValues {
  name: string
  email: string
}

function validateProfile(values: ProfileFormValues) {
  const errors: Partial<Record<keyof ProfileFormValues, string>> = {}
  if (!values.name.trim()) {
    errors.name = '请输入姓名'
  }
  if (!values.email.trim()) {
    errors.email = '请输入邮箱'
  } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(values.email)) {
    errors.email = '邮箱格式不正确'
  }
  return errors
}

function ProfileFormSection() {
  const { values, errors, submitting, handleChange, handleSubmit, reset } = useForm<ProfileFormValues>(
    {
      initialValues: {
        name: '',
        email: ''
      },
      validate: validateProfile,
      onSubmit: async (formValues) => {
        // eslint-disable-next-line no-console
        console.log('提交的表单数据', formValues)
        await new Promise((resolve) => setTimeout(resolve, 800))
        alert('提交成功（请在控制台查看提交数据）')
      }
    }
  )

  return (
    <Card padding="md">
      <h3 className="mb-2 text-lg font-semibold">useForm 表单示例</h3>
      <p className="mb-4 text-sm text-slate-500">
        演示如何用自定义 Hook 管理表单值、校验和提交状态。
      </p>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
            姓名
          </label>
          <Input
            id="name"
            name="name"
            placeholder="请输入姓名"
            value={values.name}
            onChange={handleChange}
          />
          {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
            邮箱
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="请输入邮箱"
            value={values.email}
            onChange={handleChange}
          />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
        </div>
        <Container direction="row" gap="sm">
          <Button type="submit" disabled={submitting}>
            {submitting ? '提交中...' : '提交'}
          </Button>
          <Button type="button" onClick={reset}>
            重置
          </Button>
        </Container>
      </form>
    </Card>
  )
}

export default function Home() {
  return (
    <div className="home-page" style={{ maxWidth: 900, margin: '0 auto' }}>
      <div className="page-card">
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>欢迎使用 {import.meta.env.VITE_APP_TITLE}</h1>
        <p style={{ color: 'var(--text-color-secondary)', fontSize: 15, marginBottom: 24 }}>
          该模板创建自 @lvetechs/create-app react模板
        </p>
        <p style={{ color: 'var(--text-color-secondary)', fontSize: 15, marginBottom: 24 }}>
          该模板集成了 React 18 + Vite + TypeScript + React Router + Zustand + Axios + TailwindCSS + @lvetechs/ui-lib
          等常用工具和最佳实践。
        </p>
        <Tabs items={[
          {
            label: '@lvetechs/ui-lib', key: '@lvetechs/ui-lib', children: <div className="feature-card">
            @lvetechs/ui-lib - 现代化 React UI 组件库，支持可视化设计器 + 解析渲染器
          </div>
          },
          {
            label: 'Vite', key: 'Vite', children: <div className="feature-card">
            下一代前端构建工具，极速开发体验
          </div>
          },
          {
            label: 'TypeScript', key: 'TypeScript', children: <div className="feature-card">
              强类型语言支持，提高代码质量
            </div>
          },
          {
            label: 'Zustand', key: 'Zustand', children: <Container direction="row" justify="start" align="center" gap="md" padding="md" >
              轻量灵活的状态管理方案
            </Container>
          },
          {
            label: 'React Router', key: 'React Router', children: <div className="feature-card">
              声明式路由，支持懒加载
            </div>
          },
          {
            label: 'Axios', key: 'Axios', children: <div className="feature-card">
              请求封装，拦截器
            </div>
          },
          {
            label: 'TailwindCSS', key: 'TailwindCSS', children: <div className="feature-card">
              实用优先的 CSS 框架
            </div>
          },
          {
            label: 'React Hooks', key: 'React Hooks', children: (
              <CounterProvider>
                <div className="space-y-4">
                  <p className="text-sm text-slate-500 mb-4">
                    演示 useContext、useReducer 和自定义 useForm Hook 的实际应用
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <CounterSection />
                    <ProfileFormSection />
                  </div>
                </div>
              </CounterProvider>
            )
          }
        ]} defaultValue="@lvetechs/ui-lib" />
      </div>
    </div>
  )
}

