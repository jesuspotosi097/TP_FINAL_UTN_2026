import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import ContactContextProvider from './Context/ContactContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ContactContextProvider>
        <App />
      </ContactContextProvider>
    </BrowserRouter>
  </StrictMode>,
)
