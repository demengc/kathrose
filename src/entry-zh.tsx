import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { initI18n } from './i18n'
import './styles/index.css'

await initI18n('zh')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App locale="zh" />
  </StrictMode>,
)
