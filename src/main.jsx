import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import Studio from './Studio'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {window.location.pathname.replace(/\/+$/, '') === '/studio' ? <Studio /> : <App />}
  </React.StrictMode>
)
