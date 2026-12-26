import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './TulyaJain.jsx'

async function startPortfolio() {
  if (document.fonts) {
    // Warm the hero during the intro. Only the signature holds up the reveal.
    for (const face of ['400 1em "DM Mono"', '300 1em "Cormorant Garamond"', 'italic 300 1em "Cormorant Garamond"', '400 1em Syne']) {
      document.fonts.load(face).catch(() => {})
    }

    let timer
    const faces = await Promise.race([
      document.fonts.load('700 1em "Dancing Script"', 'Tulya Jain').catch(() => []),
      new Promise(resolve => { timer = setTimeout(() => resolve([]), 1200) }),
    ])
    clearTimeout(timer)
    // Never change typefaces halfway through a wipe, even after a timeout.
    if (faces.length) document.documentElement.style.setProperty('--signature', '"Dancing Script"')
  }

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}

startPortfolio()
