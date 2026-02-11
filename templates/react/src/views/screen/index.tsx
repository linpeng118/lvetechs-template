import { useNavigate } from 'react-router-dom'

export default function DataScreen() {
  const navigate = useNavigate()

  const panels = [
    { title: '总用户数', value: '12,580', desc: '较昨日 +128' },
    { title: '今日活跃', value: '3,426', desc: '活跃率 27.2%' },
    { title: '今日订单', value: '856', desc: '较昨日 +52' },
    { title: '今日营收', value: '¥98,320', desc: '较昨日 +12.3%' }
  ]

  return (
    <div className="screen-page">
      {/* 顶部标题栏 */}
      <header className="screen-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ← 返回
        </button>
        <h1>数据大屏</h1>
        <span className="screen-time">{new Date().toLocaleString()}</span>
      </header>

      {/* 数据面板 */}
      <div className="screen-body">
        {panels.map((p) => (
          <div className="panel" key={p.title}>
            <h3>{p.title}</h3>
            <div className="panel-value">{p.value}</div>
            <p className="panel-desc">{p.desc}</p>
          </div>
        ))}
        <div className="panel wide">
          <h3>📊 数据图表区域</h3>
          <div className="chart-placeholder">
            <p>此处可集成 ECharts / Recharts 等图表库</p>
          </div>
        </div>
        <div className="panel wide">
          <h3>🗺️ 地图区域</h3>
          <div className="chart-placeholder">
            <p>此处可集成地图或其他可视化组件</p>
          </div>
        </div>
      </div>

      <style>{`
        .screen-page {
          height: 100vh;
          background: #0d1b2a;
          color: #e0e6ed;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .screen-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 24px;
          background: rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .screen-header h1 {
          font-size: 22px;
          background: linear-gradient(90deg, #00d2ff, #928dff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .screen-time { font-size: 13px; color: #8892a4; }
        .back-btn {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: #e0e6ed;
          padding: 6px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 13px;
        }
        .back-btn:hover { background: rgba(255,255,255,0.2); }
        .screen-body {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          padding: 20px 24px;
          overflow-y: auto;
        }
        .panel {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px;
          padding: 20px;
        }
        .panel h3 { font-size: 14px; color: #8892a4; margin-bottom: 12px; }
        .panel.wide { grid-column: span 2; }
        .panel-value {
          font-size: 32px;
          font-weight: 700;
          background: linear-gradient(90deg, #00d2ff, #928dff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 8px;
        }
        .panel-desc { font-size: 13px; color: #67c23a; }
        .chart-placeholder {
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px dashed rgba(255,255,255,0.15);
          border-radius: 6px;
          color: #8892a4;
          font-size: 14px;
        }
      `}</style>
    </div>
  )
}

