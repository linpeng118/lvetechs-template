import { useRoutes } from 'react-router-dom'
import { routes } from './router'
import { ToastProvider } from '@/components/Toast'

function App() {
  const element = useRoutes(routes)
  return (
    <>
      {element}
      <ToastProvider />
    </>
  )
}

export default App

