import '@/styles/page-common.scss'

export default function About() {
  const features = [
    'React 18 + Hooks',
    'Vite 5 构建工具',
    'TypeScript 5 类型支持',
    'React Router 6 路由管理',
    'Zustand 状态管理 (支持持久化)',
    'Axios 请求封装 (拦截器 + 类型)',
    'TailwindCSS 实用优先 CSS',
    'ESLint + Prettier 代码规范'
  ]

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <div className="page-card">
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>关于</h1>
        <p style={{ color: 'var(--text-color-secondary)', marginBottom: 16 }}>
          这是一个基于 React 18 的现代化前端模板项目。
        </p>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {features.map((item) => (
            <li
              key={item}
              style={{
                padding: '8px 0',
                borderBottom: '1px solid var(--border-color-light)',
                color: 'var(--text-color-regular)'
              }}
            >
              ✅ {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

