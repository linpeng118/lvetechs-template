import { useState } from 'react'
import '@/styles/page-common.scss'

export default function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="home-page" style={{ maxWidth: 900, margin: '0 auto' }}>
      <div className="page-card">
        <h1 style={{ fontSize: 28, marginBottom: 12 }}>👋 欢迎使用 {{PROJECT_NAME}}</h1>
        <p style={{ color: 'var(--text-color-secondary)', fontSize: 15, marginBottom: 24 }}>
          该模板集成了 React 18 + Vite + TypeScript + React Router + Zustand + Axios + TailwindCSS
          等常用工具和最佳实践。
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 16,
            marginBottom: 24
          }}
        >
          {[
            { icon: '⚡', title: 'Vite', desc: '下一代前端构建工具，极速开发体验' },
            { icon: '🦾', title: 'TypeScript', desc: '强类型语言支持，提高代码质量' },
            { icon: '🐻', title: 'Zustand', desc: '轻量灵活的状态管理方案' },
            { icon: '🧭', title: 'React Router', desc: '声明式路由，支持懒加载' },
            { icon: '📡', title: 'Axios', desc: '请求封装，拦截器 + 类型安全' },
            { icon: '🎨', title: 'TailwindCSS', desc: '实用优先的 CSS 框架' }
          ].map((item) => (
            <div
              key={item.title}
              style={{
                padding: 16,
                border: '1px solid var(--border-color-light)',
                borderRadius: 'var(--border-radius)',
                transition: 'all 0.2s'
              }}
            >
              <h3 style={{ fontSize: 16, marginBottom: 6 }}>
                {item.icon} {item.title}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-color-secondary)' }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <button className="btn-primary" onClick={() => setCount((c) => c + 1)}>
            计数器: {count}
          </button>
        </div>
      </div>
    </div>
  )
}

