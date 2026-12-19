import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './i18n/index.js';
import App from './App.jsx'
import ThemeProvider from './context/ThemeProvider.jsx'
import WindowProvider from './context/WindowProvider.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <WindowProvider>
        <App />
      </WindowProvider>
    </ThemeProvider>
  </StrictMode>,
)
