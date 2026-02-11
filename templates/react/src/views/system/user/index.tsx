import { useNavigate } from 'react-router-dom'
import '@/styles/page-common.scss'

const users = [
  { id: 1, username: 'admin', nickname: '管理员', role: '超级管理员', status: '启用' },
  { id: 2, username: 'editor', nickname: '编辑员', role: '编辑', status: '启用' },
  { id: 3, username: 'viewer', nickname: '访客', role: '只读', status: '禁用' }
]

export default function SystemUser() {
  const navigate = useNavigate()

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>用户管理</h2>
        <button className="btn-primary">+ 新增用户</button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>用户名</th>
            <th>昵称</th>
            <th>角色</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.nickname}</td>
              <td>{user.role}</td>
              <td>
                <span className={user.status === '启用' ? 'status-active' : 'status-disabled'}>
                  {user.status}
                </span>
              </td>
              <td>
                <button className="btn-link" onClick={() => navigate(`/user/detail/${user.id}`)}>
                  详情
                </button>
                <button className="btn-link">编辑</button>
                <button className="btn-link danger">删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

