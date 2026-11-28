import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { StoreProvider } from './store/StoreContext'
import StoreApp from './store/StoreApp'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <StoreApp />
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
