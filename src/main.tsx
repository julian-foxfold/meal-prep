import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.tsx'

/* dark mode follows the phone's setting through the tokens' own media query; data-mode="dark" on <html> would force it */
/* the service worker keeps the whole app on the phone; a new version takes over on the next open */
registerSW({ immediate: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
