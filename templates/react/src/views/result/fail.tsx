import { useNavigate } from 'react-router-dom'
import '@/styles/page-common.scss'

export default function ResultFail() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f7fa'
      }}
    >
      <div className="page-card" style={{ textAlign: 'center', padding: '60px 80px' }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>❌</div>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>操作失败</h1>
        <p style={{ fontSize: 15, color: '#909399', marginBottom: 32 }}>
          抱歉，您的操作未能完成，请检查后重试。
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button
            className="btn-primary"
            style={{ backgroundColor: '#f56c6c' }}
            onClick={() => navigate(-1)}
          >
            返回重试
          </button>
          <button className="btn-outline" onClick={() => navigate('/')}>
            返回首页
          </button>
        </div>
      </div>
    </div>
  )
}

