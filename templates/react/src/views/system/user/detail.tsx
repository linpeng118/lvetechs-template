import { useParams, useNavigate } from 'react-router-dom'
import '@/styles/page-common.scss'

export default function UserDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>用户详情 #{id}</h2>
        <button className="btn-primary" onClick={() => navigate(-1)}>
          ← 返回
        </button>
      </div>
      <div className="page-card">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 20
          }}
        >
          {[
            { label: '用户 ID', value: id },
            { label: '用户名', value: 'admin' },
            { label: '昵称', value: '管理员' },
            { label: '角色', value: '超级管理员' },
            { label: '状态', value: '启用', className: 'status-active' },
            { label: '创建时间', value: '2024-01-01 00:00:00' }
          ].map((item) => (
            <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-color-secondary)' }}>
                {item.label}
              </span>
              <span className={item.className} style={{ fontSize: 15 }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

