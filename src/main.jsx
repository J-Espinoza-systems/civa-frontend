
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { BusApp } from './components/civa/BusApp.jsx' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {}
    <BusApp />
  </StrictMode>,
)