import { useState } from 'react'
import '@/styles/page-common.scss'
import { Button, Container, Input, Tabs } from '@lvetechs/ui-lib'
export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="home-page" style={{ maxWidth: 900, margin: '0 auto' }}>
      <div className="page-card">
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>👋 欢迎使用 {import.meta.env.VITE_APP_TITLE}</h1>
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
              实用优先的
            </div>
          }
        ]} defaultValue="@lvetechs/ui-lib" />
      </div>
    </div>
  )
}

