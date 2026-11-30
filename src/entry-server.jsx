import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import Studio from './Studio'

export function renderPage(pathname) {
  const page = pathname === '/studio'
    ? <Studio />
    : <App initialTab={pathname === '/fulfillment-services' ? 'Fulfillment Services' : 'Catalogue'} />
  return renderToString(page)
}
