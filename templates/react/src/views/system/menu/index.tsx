import '@/styles/page-common.scss'

const menus = [
  { id: 1, title: '首页', path: '/home', icon: '🏠', type: '菜单', sort: 1 },
  { id: 2, title: '系统管理', path: '/system', icon: '⚙️', type: '目录', sort: 2 },
  { id: 3, title: '用户管理', path: '/system/user', icon: '👤', type: '菜单', sort: 1 },
  { id: 4, title: '角色管理', path: '/system/role', icon: '🔑', type: '菜单', sort: 2 },
  { id: 5, title: '菜单管理', path: '/system/menu', icon: '📋', type: '菜单', sort: 3 }
]

export default function SystemMenu() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2>菜单管理</h2>
        <button className="btn-primary">+ 新增菜单</button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>标题</th>
            <th>路径</th>
            <th>图标</th>
            <th>类型</th>
            <th>排序</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {menus.map((menu) => (
            <tr key={menu.id}>
              <td>{menu.id}</td>
              <td>{menu.title}</td>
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
                  {menu.path}
                </code>
              </td>
              <td>{menu.icon}</td>
              <td>{menu.type}</td>
              <td>{menu.sort}</td>
              <td>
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

