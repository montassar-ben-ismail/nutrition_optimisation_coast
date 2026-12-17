import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { ColorModeProvider } from './context/ColorModeContext.jsx'
import App from './App.jsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ColorModeProvider>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </ColorModeProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
