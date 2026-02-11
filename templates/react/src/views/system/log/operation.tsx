import '@/styles/page-common.scss'

const logs = [
  { id: 1, user: 'admin', action: '新增用户', ip: '192.168.1.1', time: '2024-03-20 10:30:00', status: '成功' },
  { id: 2, user: 'admin', action: '修改角色', ip: '192.168.1.1', time: '2024-03-20 11:15:00', status: '成功' },
  { id: 3, user: 'editor', action: '删除文章', ip: '192.168.1.2', time: '2024-03-20 14:22:00', status: '失败' }
]

export default function OperationLog() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2>操作日志</h2>
        <button className="btn-primary">导出日志</button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>操作人</th>
            <th>操作内容</th>
            <th>IP 地址</th>
            <th>操作时间</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>{log.id}</td>
              <td>{log.user}</td>
              <td>{log.action}</td>
              <td>{log.ip}</td>
              <td>{log.time}</td>
              <td>
                <span className={log.status === '成功' ? 'status-active' : 'status-disabled'}>
                  {log.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

