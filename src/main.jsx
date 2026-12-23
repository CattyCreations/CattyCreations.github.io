import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App'
import Studio from './Studio'
import './styles.css'

const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
const isStudioPage = pathname === '/studio'
hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    {isStudioPage ? <Studio /> : <App />}
  </React.StrictMode>
)
