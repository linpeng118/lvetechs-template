import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '@/stores/user'

export default function Login() {
  const navigate = useNavigate()
  const { setToken, setUserInfo } = useUserStore()

  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (!form.username || !form.password) {
      alert('请输入用户名和密码')
      return
    }

    setLoading(true)
    try {
      // TODO: 调用登录 API
      // const res = await loginApi(form)
      // setToken(res.data.token)

      // 模拟登录
      setToken('mock-token')
      setUserInfo({
        id: 1,
        username: form.username,
        nickname: '管理员',
        avatar: '',
        roles: ['admin']
      })

      navigate('/')
    } catch (error) {
      console.error('登录失败:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>用户登录</h2>
        <form onSubmit={handleLogin}>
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
              autoComplete="current-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? '登录中...' : '登 录'}
          </button>
        </form>
      </div>

      <style>{`
        .login-page {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .login-card {
          width: 380px;
          padding: 40px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
        }
        .login-card h2 {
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
        .form-item input:focus {
          border-color: #409eff;
        }
        .form-item input::placeholder {
          color: #c0c4cc;
        }
        .login-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: #fff;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          cursor: pointer;
          transition: opacity 0.2s;
          margin-top: 8px;
        }
        .login-btn:hover { opacity: 0.9; }
        .login-btn:disabled { opacity: 0.6; cursor: not-allowed; }
      `}</style>
    </div>
  )
}

