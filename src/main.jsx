import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App'
import Studio from './Studio'
import { initializeTracking, trackEvent } from './analytics.mjs'
import './styles.css'

initializeTracking()
if (window.localStorage.getItem('catty-cookie-consent') === 'accepted') {
  trackEvent('PageView', { page_path: window.location.pathname + window.location.search })
}

const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
const isStudioPage = pathname === '/studio'
hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    {isStudioPage ? <Studio /> : <App />}
  </React.StrictMode>
)
