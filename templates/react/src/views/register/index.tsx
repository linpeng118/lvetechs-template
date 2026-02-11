import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' })
  const [loading, setLoading] = useState(false)

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    if (!form.username || !form.password) {
      alert('请填写完整信息')
      return
    }
    if (form.password !== form.confirmPassword) {
      alert('两次密码输入不一致')
      return
    }

    setLoading(true)
    try {
      // TODO: 调用注册 API
      alert('注册成功！')
      navigate('/login')
    } catch (error) {
      console.error('注册失败:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>用户注册</h2>
        <form onSubmit={handleRegister}>
          <div className="form-item">
            <label>用户名</label>
            <input
              type="text"
              placeholder="请输入用户名"
              autoComplete="username"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </div>
          <div className="form-item">
            <label>密码</label>
            <input
              type="password"
              placeholder="请输入密码"
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <div className="form-item">
            <label>确认密码</label>
            <input
              type="password"
              placeholder="请再次输入密码"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            />
          </div>
          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? '注册中...' : '注 册'}
          </button>
          <div className="to-login">
            已有账号？<Link to="/login">立即登录</Link>
          </div>
        </form>
      </div>

      <style>{`
        .register-page {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
        }
        .register-card {
          width: 400px;
          padding: 40px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
        }
        .register-card h2 {
          text-align: center;
          margin-bottom: 32px;
          color: #333;
          font-size: 24px;
        }
        .form-item {
          margin-bottom: 20px;
        }
        .form-item label {
          display: block;
          margin-bottom: 6px;
          font-size: 14px;
          color: #606266;
        }
        .form-item input {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #dcdfe6;
          border-radius: 6px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
          box-sizing: border-box;
        }
        .form-item input:focus { border-color: #43e97b; }
        .form-item input::placeholder { color: #c0c4cc; }
        .register-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          color: #fff;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: opacity 0.2s;
          margin-top: 8px;
        }
        .register-btn:hover { opacity: 0.9; }
        .register-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .to-login {
          text-align: center;
          margin-top: 16px;
          font-size: 14px;
          color: #909399;
        }
        .to-login a { color: #43e97b; font-weight: 500; }
      `}</style>
    </div>
  )
}

