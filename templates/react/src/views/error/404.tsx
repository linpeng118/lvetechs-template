import { useNavigate } from 'react-router-dom'

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-color-page)'
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 120, fontWeight: 700, color: 'var(--primary-color)', lineHeight: 1, marginBottom: 16 }}>
          404
        </h1>
        <p style={{ fontSize: 18, color: 'var(--text-color-secondary)', marginBottom: 32 }}>
          抱歉，您访问的页面不存在
        </p>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '10px 28px',
            backgroundColor: 'var(--primary-color)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--border-radius)',
            fontSize: 15,
            cursor: 'pointer'
          }}
        >
          返回首页
        </button>
      </div>
    </div>
  )
}

