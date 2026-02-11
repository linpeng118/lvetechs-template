import '@/styles/page-common.scss'

const logs = [
  { id: 1, user: 'admin', ip: '192.168.1.1', location: '本地', browser: 'Chrome 122', os: 'Windows 10', time: '2024-03-20 09:00:00', status: '成功' },
  { id: 2, user: 'editor', ip: '192.168.1.2', location: '本地', browser: 'Firefox 123', os: 'macOS', time: '2024-03-20 09:30:00', status: '成功' },
  { id: 3, user: 'hacker', ip: '10.0.0.1', location: '未知', browser: 'Unknown', os: 'Linux', time: '2024-03-20 12:00:00', status: '失败' }
]

export default function LoginLog() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h2>登录日志</h2>
        <button className="btn-primary">导出日志</button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>用户名</th>
            <th>IP 地址</th>
            <th>登录地点</th>
            <th>浏览器</th>
            <th>操作系统</th>
            <th>登录时间</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id}>
              <td>{log.id}</td>
              <td>{log.user}</td>
              <td>{log.ip}</td>
              <td>{log.location}</td>
              <td>{log.browser}</td>
              <td>{log.os}</td>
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

