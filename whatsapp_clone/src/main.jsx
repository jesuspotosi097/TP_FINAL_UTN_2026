import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ContactContextProvider, { ContactContext } from './Context/ContactContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ContactContextProvider>
      <App />
    </ContactContextProvider>
  </StrictMode>,
)
