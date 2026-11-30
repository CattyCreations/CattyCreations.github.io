import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App'
import Studio from './Studio'
import './styles.css'

hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    {window.location.pathname.replace(/\/+$/, '') === '/studio' ? <Studio /> : <App />}
  </React.StrictMode>
)
