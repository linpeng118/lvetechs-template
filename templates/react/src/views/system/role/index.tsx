import '@/styles/page-common.scss'

const roles = [
  { id: 1, name: 'admin', label: '超级管理员', description: '拥有所有权限', status: '启用' },
  { id: 2, name: 'editor', label: '编辑', description: '可编辑内容', status: '启用' },
  { id: 3, name: 'viewer', label: '只读', description: '只能查看', status: '启用' }
]

export default function SystemRole() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2>角色管理</h2>
        <button className="btn-primary">+ 新增角色</button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>角色标识</th>
            <th>角色名称</th>
            <th>描述</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((role) => (
            <tr key={role.id}>
              <td>{role.id}</td>
              <td>
                <code
                  style={{
                    background: 'var(--bg-color-page)',
                    padding: '2px 8px',
                    borderRadius: 3,
                    fontSize: 13,
                    color: 'var(--primary-color)'
                  }}
                >
                  {role.name}
                </code>
              </td>
              <td>{role.label}</td>
              <td>{role.description}</td>
              <td>
                <span className={role.status === '启用' ? 'status-active' : 'status-disabled'}>
                  {role.status}
                </span>
              </td>
              <td>
                <button className="btn-link">编辑</button>
                <button className="btn-link">权限</button>
                <button className="btn-link danger">删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

