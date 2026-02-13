import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

// TailwindCSS
import './styles/tailwind.css'

// 全局样式
import './styles/index.scss'

// @lvetechs/ui-lib 样式
import '@lvetechs/ui-lib/style.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

