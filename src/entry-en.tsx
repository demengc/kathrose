import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { initI18n } from './i18n'
import './styles/index.css'

await initI18n('en')

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App locale="en" />
  </StrictMode>
)

// The build prerenders this markup (scripts/prerender.js), so the usual path
// is hydration; createRoot is the fallback for an unprerendered dev container.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
